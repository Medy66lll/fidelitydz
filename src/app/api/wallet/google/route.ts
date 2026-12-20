import { NextRequest, NextResponse } from 'next/server';
import { buildGoogleWalletSaveUrl, isGoogleWalletConfigured, upsertGoogleWalletClassAndObject } from '@/lib/googleWallet';
import { sanitizePostgrestFilterValue } from '@/lib/validation';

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
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) return null;
  const rows = await res.json();
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

function unpackMerchantGeoAndLogo(row: any) {
  if (!row) return null;
  let logo_url = row.logo_url || '';
  let address = row.address || '';
  let social_instagram = row.social_instagram || '';
  let social_facebook = row.social_facebook || '';
  let social_tiktok = row.social_tiktok || '';
  let social_maps = row.social_maps || '';
  let latitude: number | undefined =
    row.latitude !== undefined && row.latitude !== null && Number.isFinite(Number(row.latitude))
      ? Number(row.latitude)
      : undefined;
  let longitude: number | undefined =
    row.longitude !== undefined && row.longitude !== null && Number.isFinite(Number(row.longitude))
      ? Number(row.longitude)
      : undefined;
  let proximity_notification_message = String(row.proximity_notification_message || '');

  if (typeof logo_url === 'string' && logo_url.startsWith('__AUTH__:')) {
    const [authPart, realLogo] = logo_url.split(':::');
    logo_url = realLogo || '';
    const content = authPart.slice(9);
    try {
      if (content.startsWith('%7B') || content.startsWith('{')) {
        const parsed = JSON.parse(decodeURIComponent(content));
        if (parsed.address) address = parsed.address;
        if (parsed.pmsg) proximity_notification_message = String(parsed.pmsg);
        if (parsed.socials) {
          social_instagram = parsed.socials.ig || social_instagram;
          social_facebook = parsed.socials.fb || social_facebook;
          social_tiktok = parsed.socials.tk || social_tiktok;
          social_maps = parsed.socials.gm || social_maps;
        }
        if (parsed.geo && Number.isFinite(Number(parsed.geo.lat)) && Number.isFinite(Number(parsed.geo.lng))) {
          latitude = Number(parsed.geo.lat);
          longitude = Number(parsed.geo.lng);
        }
      }
    } catch {}
  }

  return {
    id: row.id,
    business_name: row.business_name,
    category: row.category,
    wilaya: row.wilaya,
    address,
    logo_url,
    latitude,
    longitude,
    proximity_notification_message,
    social_instagram,
    social_facebook,
    social_tiktok,
    social_maps,
  };
}

function unpackProgramForWallet(p: any) {
  if (!p) return null;
  let reward_title_ar = p.reward_title_ar || '';
  let reward_tiers = Array.isArray(p.reward_tiers) ? p.reward_tiers : [];
  if (typeof reward_title_ar === 'string' && reward_title_ar.startsWith('__TIERS__:')) {
    const [tiersPart, ...realTitleParts] = reward_title_ar.split(':::');
    reward_title_ar = realTitleParts.join(':::') || '';
    try {
      const parsed = JSON.parse(decodeURIComponent(tiersPart.slice(10)));
      if (Array.isArray(parsed)) reward_tiers = parsed;
    } catch {}
  }
  return { ...p, reward_title_ar, reward_tiers };
}

async function handleWalletRequest(req: NextRequest, cardId?: string | null, qrToken?: string | null) {
  if (!isGoogleWalletConfigured()) {
    return NextResponse.json({ enabled: false });
  }

  const cleanCardId = sanitizePostgrestFilterValue(cardId || '', 80);
  const cleanQrToken = sanitizePostgrestFilterValue(qrToken || '', 120);

  if (!cleanCardId && !cleanQrToken) {
    return NextResponse.json({ enabled: true, error: 'Identifiant carte requis.' }, { status: 400 });
  }

  const cardQuery = cleanCardId
    ? `id=eq.${encodeURIComponent(cleanCardId)}&limit=1`
    : `qr_token=eq.${encodeURIComponent(cleanQrToken)}&limit=1`;

  const card = await sbFetchOne('customer_cards', cardQuery);
  if (!card) {
    return NextResponse.json({ enabled: true, error: 'Carte introuvable.' }, { status: 404 });
  }

  const [merchantRow, programRow, offersRows] = await Promise.all([
    sbFetchOne('merchants', `id=eq.${encodeURIComponent(card.merchant_id)}&limit=1`),
    sbFetchOne('loyalty_programs', `merchant_id=eq.${encodeURIComponent(card.merchant_id)}&limit=1`),
    (async () => {
      const { url, key } = getSupabaseServerCreds();
      if (!url || !key) return [];
      const headers: Record<string, string> = { 'Content-Type': 'application/json', apikey: key };
      if (key.startsWith('eyJ')) headers['Authorization'] = `Bearer ${key}`;
      try {
        const res = await fetch(
          `${url}/rest/v1/personalized_offers?merchant_id=eq.${encodeURIComponent(card.merchant_id)}&is_active=eq.true&order=created_at.desc`,
          { method: 'GET', headers, cache: 'no-store', signal: AbortSignal.timeout(5000) }
        );
        if (!res.ok) return [];
        const rows = await res.json();
        return Array.isArray(rows) ? rows.filter((o: any) => !o?.deleted_at) : [];
      } catch {
        return [];
      }
    })(),
  ]);

  const merchant = unpackMerchantGeoAndLogo(merchantRow);
  const program = unpackProgramForWallet(programRow);
  if (!merchant) {
    return NextResponse.json({ enabled: true, error: 'Commerce introuvable.' }, { status: 404 });
  }

  const origin = req.nextUrl.origin || process.env.NEXT_PUBLIC_APP_URL || 'https://www.fidelitydz.com';
  const synced = await upsertGoogleWalletClassAndObject({ card, merchant, program, offers: offersRows, origin });
  const saveUrl = buildGoogleWalletSaveUrl({ card, merchant, program, offers: offersRows, origin, slim: synced });

  if (!saveUrl) {
    return NextResponse.json({ enabled: false });
  }

  return NextResponse.json({ enabled: true, saveUrl });
}

export async function GET(req: NextRequest) {
  try {
    const cardId = req.nextUrl.searchParams.get('cardId');
    const qrToken = req.nextUrl.searchParams.get('qrToken');
    return await handleWalletRequest(req, cardId, qrToken);
  } catch {
    return NextResponse.json({ enabled: false, error: 'Erreur génération Google Wallet.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    return await handleWalletRequest(req, body?.cardId, body?.qrToken);
  } catch {
    return NextResponse.json({ enabled: false, error: 'Erreur génération Google Wallet.' }, { status: 500 });
  }
}
