import crypto from 'crypto';

export interface GoogleWalletConfig {
  issuerId: string;
  clientEmail: string;
  privateKey: string;
}

export interface WalletCardInput {
  id: string;
  merchant_id: string;
  customer_name?: string;
  customer_phone?: string;
  qr_token: string;
  stamps_balance?: number;
  points_balance?: number;
  rewards_available?: number;
}

export interface WalletMerchantInput {
  id: string;
  business_name?: string;
  logo_url?: string;
  latitude?: number;
  longitude?: number;
}

export interface WalletProgramInput {
  program_type?: string;
  stamps_required?: number;
  background_color?: string;
}

function stripOuterQuotes(val?: string): string {
  return (val || '').trim().replace(/^["']+|["']+$/g, '');
}

export function getGoogleWalletConfig(): GoogleWalletConfig | null {
  const issuerId = stripOuterQuotes(process.env.GOOGLE_WALLET_ISSUER_ID);
  const clientEmail = stripOuterQuotes(process.env.GOOGLE_WALLET_CLIENT_EMAIL);
  const rawKey = stripOuterQuotes(process.env.GOOGLE_WALLET_PRIVATE_KEY);
  const privateKey = rawKey.replace(/\\n/g, '\n').trim();

  if (!issuerId || !clientEmail || !privateKey) {
    return null;
  }
  return { issuerId, clientEmail, privateKey };
}

export function isGoogleWalletConfigured(): boolean {
  return getGoogleWalletConfig() !== null;
}

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

export function signRs256Jwt(payload: Record<string, unknown>, privateKey: string): string {
  const header = { alg: 'RS256', typ: 'JWT' };
  const encodedHeader = base64UrlEncode(JSON.stringify(header));
  const encodedPayload = base64UrlEncode(JSON.stringify(payload));
  const signingInput = `${encodedHeader}.${encodedPayload}`;

  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = signer.sign(privateKey);

  return `${signingInput}.${base64UrlEncode(signature)}`;
}

function sanitizeWalletIdSuffix(raw: string): string {
  return String(raw || '')
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .slice(0, 50);
}

export function buildLoyaltyClassId(issuerId: string, merchantId: string): string {
  return `${issuerId}.merchant_${sanitizeWalletIdSuffix(merchantId)}`;
}

export function buildLoyaltyObjectId(issuerId: string, cardId: string): string {
  return `${issuerId}.card_${sanitizeWalletIdSuffix(cardId)}`;
}

function buildLoyaltyPoints(card: WalletCardInput, program?: WalletProgramInput | null) {
  const isPoints = program?.program_type === 'POINTS';
  const points = Math.max(0, Number(card.points_balance || 0));
  const stamps = Math.max(0, Number(card.stamps_balance || 0));
  const stampsReq = Math.max(1, Number(program?.stamps_required || 10));

  return {
    label: isPoints ? 'Points' : 'Tampons',
    balance: {
      string: isPoints ? `${points} pts` : `${stamps}/${stampsReq}`,
    },
  };
}

function resolveHttpsLogoUrl(logoUrl: string | undefined, origin: string): string {
  const trimmed = (logoUrl || '').trim();
  if (/^https:\/\/[^\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  const safeOrigin = /^https:\/\//i.test(origin) ? origin.replace(/\/+$/, '') : 'https://www.fidelitydz.com';
  return `${safeOrigin}/api/icon?size=512`;
}

export function buildGoogleWalletSaveUrl(params: {
  card: WalletCardInput;
  merchant: WalletMerchantInput;
  program?: WalletProgramInput | null;
  origin?: string;
}): string | null {
  const config = getGoogleWalletConfig();
  if (!config) return null;

  const { card, merchant, program } = params;
  const origin = params.origin || process.env.NEXT_PUBLIC_APP_URL || 'https://www.fidelitydz.com';

  const classId = buildLoyaltyClassId(config.issuerId, merchant.id);
  const objectId = buildLoyaltyObjectId(config.issuerId, card.id);
  const businessName = (merchant.business_name || 'FidelityDZ').trim().slice(0, 60);

  const hasGeo =
    typeof merchant.latitude === 'number' &&
    typeof merchant.longitude === 'number' &&
    Number.isFinite(merchant.latitude) &&
    Number.isFinite(merchant.longitude) &&
    merchant.latitude >= -90 &&
    merchant.latitude <= 90 &&
    merchant.longitude >= -180 &&
    merchant.longitude <= 180;

  const bgColor =
    program?.background_color && /^#[0-9A-Fa-f]{6}$/.test(program.background_color)
      ? program.background_color
      : '#0F172A';

  const loyaltyClass: Record<string, unknown> = {
    id: classId,
    issuerName: businessName,
    programName: `${businessName} Fidélité`,
    programLogo: {
      sourceUri: {
        uri: resolveHttpsLogoUrl(merchant.logo_url, origin),
      },
      contentDescription: {
        defaultValue: {
          language: 'fr',
          value: businessName,
        },
      },
    },
    hexBackgroundColor: bgColor,
    reviewStatus: 'UNDER_REVIEW',
    ...(hasGeo
      ? {
          locations: [
            {
              latitude: merchant.latitude,
              longitude: merchant.longitude,
            },
          ],
        }
      : {}),
  };

  const loyaltyObject: Record<string, unknown> = {
    id: objectId,
    classId,
    state: 'ACTIVE',
    accountId: card.customer_phone || card.id,
    accountName: card.customer_name || card.customer_phone || 'Client Fidèle',
    loyaltyPoints: buildLoyaltyPoints(card, program),
    barcode: {
      type: 'QR_CODE',
      value: card.qr_token,
      alternateText: card.customer_phone || card.qr_token,
    },
  };

  const claims = {
    iss: config.clientEmail,
    aud: 'google',
    origins: [origin],
    typ: 'savetowallet',
    iat: Math.floor(Date.now() / 1000),
    payload: {
      loyaltyClasses: [loyaltyClass],
      loyaltyObjects: [loyaltyObject],
    },
  };

  const jwt = signRs256Jwt(claims, config.privateKey);
  return `https://pay.google.com/gp/v/save/${jwt}`;
}

async function getGoogleWalletAccessToken(config: GoogleWalletConfig): Promise<string | null> {
  const now = Math.floor(Date.now() / 1000);
  const assertion = signRs256Jwt(
    {
      iss: config.clientEmail,
      scope: 'https://www.googleapis.com/auth/wallet_object.issuer',
      aud: 'https://oauth2.googleapis.com/token',
      iat: now,
      exp: now + 3600,
    },
    config.privateKey
  );

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion,
    }).toString(),
    signal: AbortSignal.timeout(3500),
  });

  if (!res.ok) return null;
  const data = await res.json();
  return typeof data?.access_token === 'string' ? data.access_token : null;
}

export async function syncGoogleWalletCardBalance(params: {
  card: WalletCardInput;
  program?: WalletProgramInput | null;
}): Promise<void> {
  const config = getGoogleWalletConfig();
  if (!config || !params.card?.id) return;

  try {
    const accessToken = await getGoogleWalletAccessToken(config);
    if (!accessToken) return;

    const objectId = buildLoyaltyObjectId(config.issuerId, params.card.id);
    const patchBody = {
      loyaltyPoints: buildLoyaltyPoints(params.card, params.program),
    };

    await fetch(
      `https://walletobjects.googleapis.com/walletobjects/v1/loyaltyObject/${encodeURIComponent(objectId)}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patchBody),
        signal: AbortSignal.timeout(3500),
      }
    );
  } catch {
    // Non-bloquant : ne jamais interrompre la caisse en cas d'erreur réseau Google Wallet
  }
}
