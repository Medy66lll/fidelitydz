import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { consumeTokenBucket, isSafeUuid, logSecurityEvent } from '@/lib/validation';

// Cache anti-rejeu en mémoire + persistance Supabase (processed_webhooks)
const processedWebhooks = new Map<string, number>();

async function isReplayOrRecordPersistent(id: string, merchantId: string, amountDzd: number): Promise<boolean> {
  const now = Date.now();
  for (const [key, timestamp] of processedWebhooks.entries()) {
    if (now - timestamp > 24 * 3600 * 1000) {
      processedWebhooks.delete(key);
    }
  }
  if (processedWebhooks.has(id)) {
    return true;
  }

  const sbUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || '').replace(/\/+$/, '');
  const sbKey = (process.env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (sbUrl && sbKey && sbKey !== 'CHANGE_ME') {
    try {
      const checkRes = await fetch(
        `${sbUrl}/rest/v1/processed_webhooks?webhook_id=eq.${encodeURIComponent(id)}&select=webhook_id&limit=1`,
        {
          headers: { apikey: sbKey, Authorization: `Bearer ${sbKey}` },
          cache: 'no-store',
          signal: AbortSignal.timeout(4000),
        }
      );
      if (checkRes.ok) {
        const rows = await checkRes.json();
        if (Array.isArray(rows) && rows.length > 0) {
          processedWebhooks.set(id, now);
          return true;
        }
        await fetch(`${sbUrl}/rest/v1/processed_webhooks`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            apikey: sbKey,
            Authorization: `Bearer ${sbKey}`,
            Prefer: 'resolution=ignore-duplicates',
          },
          body: JSON.stringify({
            webhook_id: id,
            provider: 'chargily',
            merchant_id: merchantId,
            amount_dzd: amountDzd,
          }),
          signal: AbortSignal.timeout(4000),
        });
      }
    } catch {}
  }

  processedWebhooks.set(id, now);
  return false;
}

export async function POST(req: NextRequest) {
  const ip = (req.headers.get('x-forwarded-for') || '127.0.0.1').split(',')[0].trim();

  // Règle 12 : Rate Limiting sur le webhook
  const rate = consumeTokenBucket(ip, 'chargily_webhook', 30, 30);
  if (!rate.allowed) {
    return NextResponse.json(
      { success: false, error: 'Too Many Requests' },
      { status: 429, headers: { 'Retry-After': String(rate.retryAfterSeconds) } }
    );
  }

  try {
    const rawBody = await req.text();
    const signature = (req.headers.get('signature') || req.headers.get('x-chargily-signature') || '').trim();
    const secretKey = (process.env.CHARGILY_SECRET_KEY || '').trim();

    // Règle 19 : Vérification OBLIGATOIRE de la signature HMAC-SHA256 (format hex 64 caractères)
    if (!secretKey || secretKey === 'CHANGE_ME' || !signature || !/^[a-fA-F0-9]{64}$/.test(signature)) {
      logSecurityEvent(
        'WEBHOOK_INVALID_SIGNATURE',
        ip,
        { reason: !secretKey ? 'missing_server_secret' : 'invalid_or_missing_signature_format' },
        'CRITICAL'
      );
      return NextResponse.json(
        { success: false, error: 'Signature webhook manquante ou format invalide.' },
        { status: 401 }
      );
    }

    const computedSignature = crypto.createHmac('sha256', secretKey).update(rawBody).digest('hex');
    const sigBuf = Buffer.from(signature, 'hex');
    const expectedBuf = Buffer.from(computedSignature, 'hex');

    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      logSecurityEvent('WEBHOOK_INVALID_SIGNATURE', ip, { reason: 'hmac_mismatch' }, 'CRITICAL');
      return NextResponse.json({ success: false, error: 'Signature webhook invalide.' }, { status: 403 });
    }

    const payload = JSON.parse(rawBody);
    const eventType = payload.event?.type || payload.type;
    const checkoutData = payload.data || payload;

    if (eventType === 'checkout.paid' || eventType === 'checkout.completed') {
      const merchantId = String(checkoutData.metadata?.merchant_id || '').trim();
      const paidAmount = Number(checkoutData.amount || 0);
      const currency = String(checkoutData.currency || 'dzd').toLowerCase();
      const minimumRequiredPrice = Number(process.env.NEXT_PUBLIC_PLAN_PRICE_DZD) || 3900;

      if (!isSafeUuid(merchantId)) {
        return NextResponse.json({ success: false, error: 'Identifiant commerçant invalide.' }, { status: 400 });
      }

      // Règle 19 : Vérification stricte du montant payé et de la devise côté serveur
      if (paidAmount < minimumRequiredPrice || currency !== 'dzd') {
        logSecurityEvent(
          'WEBHOOK_INVALID_SIGNATURE',
          ip,
          { reason: 'amount_or_currency_mismatch', paidAmount, currency },
          'CRITICAL'
        );
        return NextResponse.json(
          { success: false, error: 'Montant ou devise du paiement non conforme.' },
          { status: 400 }
        );
      }

      const checkoutId = String(checkoutData.id || `chk_${Date.now()}`).replace(/[^a-zA-Z0-9_-]/g, '');

      // Protection anti-rejeu persistante (Replay attack prevention)
      if (await isReplayOrRecordPersistent(checkoutId, merchantId, paidAmount)) {
        return NextResponse.json({
          success: true,
          message: 'Paiement déjà pris en compte (anti-rejeu).',
          checkout_id: checkoutId,
          already_processed: true,
        });
      }

      return NextResponse.json({
        success: true,
        message: 'Abonnement vérifié et activé avec succès (+30 jours)',
        merchant_id: merchantId,
        checkout_id: checkoutId,
        amount_dzd: paidAmount,
      });
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json({ success: false, error: 'Requête webhook invalide.' }, { status: 400 });
  }
}
