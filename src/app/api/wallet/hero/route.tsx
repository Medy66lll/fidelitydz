import { ImageResponse } from 'next/og';
import { NextRequest, NextResponse } from 'next/server';
import { sanitizePostgrestFilterValue } from '@/lib/validation';

export const runtime = 'nodejs';

const cleanKey = (k?: string) => (k || '').replace(/^["'\s]+|["'\s]+$/g, '');

function getSupabaseServerCreds() {
  const url = cleanKey(process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL).replace(/\/+$/, '');
  const key = cleanKey(
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.SUPABASE_SERVICE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  return { url, key };
}

async function sbFetchOne(table: string, query: string): Promise<any | null> {
  const { url, key } = getSupabaseServerCreds();
  if (!url || !key) return null;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    apikey: key,
  };
  if (key.startsWith('eyJ')) {
    headers['Authorization'] = `Bearer ${key}`;
  }

  const res = await fetch(`${url}/rest/v1/${table}?${query}`, {
    method: 'GET',
    headers,
    cache: 'no-store',
    signal: AbortSignal.timeout(6000),
  });
  if (!res.ok) return null;
  const rows = await res.json();
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

function extractLogoUrl(rawLogo: string | undefined): string {
  const val = String(rawLogo || '').trim();
  if (val.startsWith('__AUTH__:')) {
    const parts = val.split(':::');
    return (parts[1] || '').trim();
  }
  return val;
}

function unpackProgram(p: any) {
  if (!p) return null;
  let reward_title_ar = p.reward_title_ar || '';
  if (typeof reward_title_ar === 'string' && reward_title_ar.startsWith('__TIERS__:')) {
    const [, ...realTitleParts] = reward_title_ar.split(':::');
    reward_title_ar = realTitleParts.join(':::') || '';
  }
  return { ...p, reward_title_ar };
}

function safeHex(color: unknown, fallback: string): string {
  const s = String(color || '').trim();
  return /^#[0-9A-Fa-f]{6}$/.test(s) ? s : fallback;
}

export async function GET(req: NextRequest) {
  const mode = req.nextUrl.searchParams.get('mode') || 'hero';
  const merchantId = sanitizePostgrestFilterValue(req.nextUrl.searchParams.get('merchantId') || '', 80);
  const cardId = sanitizePostgrestFilterValue(req.nextUrl.searchParams.get('cardId') || '', 80);

  if (mode === 'logo') {
    const merchant = merchantId
      ? await sbFetchOne('merchants', `id=eq.${encodeURIComponent(merchantId)}&limit=1`)
      : null;
    const program = merchantId
      ? await sbFetchOne('loyalty_programs', `merchant_id=eq.${encodeURIComponent(merchantId)}&limit=1`)
      : null;

    const rawLogo = extractLogoUrl(merchant?.logo_url);
    if (rawLogo.startsWith('data:image/')) {
      const match = rawLogo.match(/^data:(image\/(png|jpeg|jpg));base64,([A-Za-z0-9+/=\s]+)$/);
      if (match) {
        const mimeType = match[1] === 'image/jpg' ? 'image/jpeg' : match[1];
        const buffer = Buffer.from(match[3].replace(/\s+/g, ''), 'base64');
        if (buffer.length <= 4 * 1024 * 1024) {
          return new NextResponse(buffer, {
            status: 200,
            headers: {
              'Content-Type': mimeType,
              'Cache-Control': 'public, max-age=300',
            },
          });
        }
      }
    }

    const businessName = String(merchant?.business_name || 'FidelityDZ').trim();
    const initials =
      businessName
        .replace(/[^a-zA-Z0-9]/g, '')
        .slice(0, 2)
        .toUpperCase() || 'FD';
    const bg = safeHex(program?.background_color, '#0F172A');
    const primary = safeHex(program?.primary_color, '#10B981');

    return new ImageResponse(
      (
        <div
          style={{
            width: '512px',
            height: '512px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: bg,
            borderRadius: '110px',
            border: `20px solid ${primary}`,
            color: primary,
            fontSize: '190px',
            fontWeight: 900,
            letterSpacing: '-6px',
          }}
        >
          {initials}
        </div>
      ),
      { width: 512, height: 512 }
    );
  }

  // Hero banner 1032x336 matching the PWA card design
  const card = cardId
    ? await sbFetchOne('customer_cards', `id=eq.${encodeURIComponent(cardId)}&limit=1`)
    : null;
  const resolvedMerchantId = card?.merchant_id || merchantId;
  const [merchant, rawProgram] = await Promise.all([
    resolvedMerchantId
      ? sbFetchOne('merchants', `id=eq.${encodeURIComponent(resolvedMerchantId)}&limit=1`)
      : null,
    resolvedMerchantId
      ? sbFetchOne('loyalty_programs', `merchant_id=eq.${encodeURIComponent(resolvedMerchantId)}&limit=1`)
      : null,
  ]);
  const program = unpackProgram(rawProgram);

  const bg = safeHex(program?.background_color, '#0F172A');
  const primary = safeHex(program?.primary_color, '#10B981');
  const businessName = String(merchant?.business_name || 'FidelityDZ').slice(0, 32);
  const rewardTitle = String(program?.reward_title_fr || 'Récompense Fidélité').slice(0, 44);
  const isPoints = program?.program_type === 'POINTS';
  const stampsReq = Math.max(4, Math.min(20, Number(program?.stamps_required || 10)));
  const stamps = Math.max(0, Number(card?.stamps_balance || 0));
  const points = Math.max(0, Number(card?.points_balance || 0));
  const rewards = Math.max(0, Number(card?.rewards_available || 0));
  const progressPct = isPoints
    ? Math.min(100, Math.round(((points % 100) / 100) * 100))
    : Math.min(100, Math.round((Math.min(stamps, stampsReq) / stampsReq) * 100));

  const stampIndices = Array.from({ length: stampsReq }, (_, i) => i);

  return new ImageResponse(
    (
      <div
        style={{
          width: '1032px',
          height: '336px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: bg,
          padding: '28px 36px',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Top row: Brand & Rewards badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '15px', fontWeight: 800, color: primary, letterSpacing: '2px' }}>
              CARTE DE FIDÉLITÉ • {businessName.toUpperCase()}
            </span>
            <span style={{ fontSize: '26px', fontWeight: 900, marginTop: '4px', color: '#FFFFFF' }}>
              🎁 {rewardTitle}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: rewards > 0 ? primary : 'rgba(255,255,255,0.12)',
              color: rewards > 0 ? '#0F172A' : '#FFFFFF',
              padding: '10px 20px',
              borderRadius: '999px',
              fontSize: '18px',
              fontWeight: 900,
            }}
          >
            {rewards > 0
              ? `${rewards} Cadeau${rewards > 1 ? 'x' : ''} prêt${rewards > 1 ? 's' : ''} !`
              : isPoints
              ? `${points} pts`
              : `${stamps}/${stampsReq} Tampons`}
          </div>
        </div>

        {/* Middle: PWA Stamp Grid or Points Bar */}
        {isPoints ? (
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', gap: '10px' }}>
            <div
              style={{
                width: '100%',
                height: '28px',
                backgroundColor: 'rgba(255,255,255,0.15)',
                borderRadius: '999px',
                overflow: 'hidden',
                display: 'flex',
              }}
            >
              <div
                style={{
                  width: `${Math.max(6, progressPct)}%`,
                  height: '100%',
                  backgroundColor: primary,
                  borderRadius: '999px',
                }}
              />
            </div>
            <span style={{ fontSize: '16px', color: 'rgba(255,255,255,0.8)', fontWeight: 700 }}>
              Solde actuel : {points} points fidélité
            </span>
          </div>
        ) : (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', width: '100%' }}>
            {stampIndices.map((idx) => {
              const filled = idx < stamps;
              const isFinal = idx === stampsReq - 1;
              return (
                <div
                  key={idx}
                  style={{
                    width: stampsReq > 12 ? '42px' : '54px',
                    height: stampsReq > 12 ? '42px' : '54px',
                    borderRadius: '999px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: filled ? primary : 'rgba(255,255,255,0.10)',
                    border: filled
                      ? `2px solid ${primary}`
                      : isFinal
                      ? `2px dashed ${primary}`
                      : '2px solid rgba(255,255,255,0.25)',
                    color: filled ? '#0F172A' : isFinal ? primary : 'rgba(255,255,255,0.55)',
                    fontSize: stampsReq > 12 ? '18px' : '22px',
                    fontWeight: 900,
                  }}
                >
                  {filled ? '✓' : isFinal ? '🎁' : String(idx + 1)}
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <span style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', fontWeight: 600 }}>
            {card?.customer_name || card?.customer_phone || 'Client Fidèle'}
          </span>
          <span style={{ fontSize: '14px', color: primary, fontWeight: 800 }}>
            FidelityDZ Pass
          </span>
        </div>
      </div>
    ),
    { width: 1032, height: 336 }
  );
}
