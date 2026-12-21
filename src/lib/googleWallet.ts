import crypto from 'crypto';
import type { RewardTier } from '@/lib/types';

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
  total_visits?: number;
}

export interface WalletOfferInput {
  id: string;
  title_fr?: string;
  description_fr?: string;
  is_active?: boolean;
  deleted_at?: string | null;
}

export interface WalletMerchantInput {
  id: string;
  business_name?: string;
  category?: string;
  wilaya?: string;
  address?: string;
  logo_url?: string;
  latitude?: number;
  longitude?: number;
  proximity_notification_message?: string;
  social_maps?: string;
  social_instagram?: string;
  social_facebook?: string;
  social_tiktok?: string;
}

export interface WalletProgramInput {
  program_type?: string;
  stamps_required?: number;
  points_per_100dzd?: number;
  welcome_bonus?: number;
  reward_title_fr?: string;
  reward_title_ar?: string;
  primary_color?: string;
  background_color?: string;
  reward_tiers?: RewardTier[];
}

function stripOuterQuotes(val?: string): string {
  return (val || '').trim().replace(/^["']+|["']+$/g, '');
}

// Master feature flag: désactivé temporairement en attendant l'activation finale Google Wallet pour tous les utilisateurs DZ
export const GOOGLE_WALLET_FEATURE_ENABLED = false;

export function getGoogleWalletConfig(): GoogleWalletConfig | null {
  if (!GOOGLE_WALLET_FEATURE_ENABLED) {
    return null;
  }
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

function resolvePublicOrigin(origin?: string): string {
  const candidate = (origin || process.env.NEXT_PUBLIC_APP_URL || 'https://www.fidelitydz.com').trim();
  return /^https:\/\//i.test(candidate) ? candidate.replace(/\/+$/, '') : 'https://www.fidelitydz.com';
}

function computeBrandingVersion(
  merchant: WalletMerchantInput,
  program?: WalletProgramInput | null,
  offers?: WalletOfferInput[] | null
): string {
  const seed = JSON.stringify({
    n: merchant.business_name || '',
    l: (merchant.logo_url || '').slice(0, 96),
    ll: (merchant.logo_url || '').length,
    bg: program?.background_color || '',
    pc: program?.primary_color || '',
    rt: program?.reward_title_fr || '',
    rta: program?.reward_title_ar || '',
    sr: program?.stamps_required || 10,
    pt: program?.program_type || 'STAMPS',
    pp: program?.points_per_100dzd || 1,
    tiers: Array.isArray(program?.reward_tiers) ? program?.reward_tiers : [],
    ig: merchant.social_instagram || '',
    fb: merchant.social_facebook || '',
    tk: merchant.social_tiktok || '',
    gm: merchant.social_maps || '',
    lat: merchant.latitude ?? null,
    lng: merchant.longitude ?? null,
    pmsg: merchant.proximity_notification_message || '',
    offers: Array.isArray(offers)
      ? offers.filter((o) => o && o.is_active !== false && !o.deleted_at).map((o) => `${o.id}:${o.title_fr || ''}`)
      : [],
  });
  return crypto.createHash('sha1').update(seed).digest('hex').slice(0, 8);
}

function resolveHttpsLogoUrl(merchant: WalletMerchantInput, origin: string, version: string): string {
  const trimmed = (merchant.logo_url || '').trim();
  if (/^https:\/\/[^\s]+$/i.test(trimmed)) {
    return trimmed;
  }
  return `${origin}/api/wallet/hero?mode=logo&merchantId=${encodeURIComponent(merchant.id)}&v=${version}`;
}

function buildHeroImageUrl(card: WalletCardInput, origin: string, version: string): string {
  const s = Math.max(0, Number(card.stamps_balance || 0));
  const p = Math.max(0, Number(card.points_balance || 0));
  const r = Math.max(0, Number(card.rewards_available || 0));
  return `${origin}/api/wallet/hero?cardId=${encodeURIComponent(card.id)}&s=${s}&p=${p}&r=${r}&v=${version}`;
}

function getSortedRewardTiers(program?: WalletProgramInput | null): RewardTier[] {
  if (!program) return [];
  const tiers: RewardTier[] = Array.isArray(program.reward_tiers) ? [...program.reward_tiers] : [];
  const stampsReq = Math.max(1, Number(program.stamps_required || 10));

  if (program.program_type !== 'POINTS') {
    if (!tiers.some((t) => Number(t.threshold) === stampsReq)) {
      tiers.push({
        threshold: stampsReq,
        title_fr: program.reward_title_fr || 'Récompense Finale',
        title_ar: program.reward_title_ar,
      });
    }
  } else if (tiers.length === 0) {
    tiers.push({
      threshold: 100,
      title_fr: program.reward_title_fr || 'Cadeau Fidélité',
      title_ar: program.reward_title_ar,
    });
  }

  return tiers
    .filter((t) => Number(t.threshold) > 0)
    .sort((a, b) => Number(a.threshold) - Number(b.threshold));
}

function computeNextRewardText(card: WalletCardInput, program?: WalletProgramInput | null): string {
  const rewards = Math.max(0, Number(card.rewards_available || 0));
  if (rewards > 0) {
    const title = (program?.reward_title_fr || 'Cadeau fidélité').trim();
    return `${rewards} récompense${rewards > 1 ? 's' : ''} prête${rewards > 1 ? 's' : ''} (${title})`;
  }

  const isPoints = program?.program_type === 'POINTS';
  const currentVal = isPoints ? Math.max(0, Number(card.points_balance || 0)) : Math.max(0, Number(card.stamps_balance || 0));
  const tiers = getSortedRewardTiers(program);
  const nextTier = tiers.find((t) => currentVal < Number(t.threshold));

  if (nextTier) {
    const diff = Number(nextTier.threshold) - currentVal;
    const unit = isPoints ? 'pts' : diff > 1 ? 'tampons' : 'tampon';
    return `Encore ${diff} ${unit} → ${nextTier.title_fr}`;
  }

  return (program?.reward_title_fr || 'Récompense fidélité').trim();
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

function buildSecondaryLoyaltyPoints(card: WalletCardInput) {
  const rewards = Math.max(0, Number(card.rewards_available || 0));
  return {
    label: 'Cadeaux prêts',
    balance: {
      string: rewards > 0 ? `${rewards} 🎁` : '0',
    },
  };
}

function buildClassTextModules(
  merchant: WalletMerchantInput,
  program?: WalletProgramInput | null,
  offers?: WalletOfferInput[] | null
) {
  const modules: Array<{ header: string; body: string; id: string }> = [];

  const mainReward = (program?.reward_title_fr || 'Cadeau fidélité offert').trim();
  modules.push({
    id: 'reward_main',
    header: 'Récompense principale',
    body: mainReward,
  });

  const activeOffers = Array.isArray(offers)
    ? offers.filter((o) => o && o.is_active !== false && !o.deleted_at && o.title_fr)
    : [];
  if (activeOffers.length > 0) {
    modules.push({
      id: 'active_offers',
      header: 'Offres du moment',
      body: activeOffers
        .slice(0, 5)
        .map((o) => `• ${String(o.title_fr).trim()}${o.description_fr ? ` — ${String(o.description_fr).trim()}` : ''}`)
        .join('\n'),
    });
  }

  const tiers = getSortedRewardTiers(program);
  if (tiers.length > 0) {
    const unit = program?.program_type === 'POINTS' ? 'pts' : 'tampons';
    modules.push({
      id: 'milestones',
      header: 'Paliers & Récompenses',
      body: tiers.map((t) => `• À ${t.threshold} ${unit} : ${t.title_fr}`).join('\n'),
    });
  }

  const isPoints = program?.program_type === 'POINTS';
  const ruleText = isPoints
    ? `${Math.max(1, Number(program?.points_per_100dzd || 1))} point(s) par 100 DZD dépensés`
    : `${Math.max(1, Number(program?.stamps_required || 10))} tampons requis pour la récompense`;
  modules.push({
    id: 'program_rules',
    header: 'Fonctionnement',
    body: ruleText,
  });

  const locParts = [merchant.category, merchant.wilaya, merchant.address].filter(Boolean);
  if (locParts.length > 0) {
    modules.push({
      id: 'merchant_info',
      header: 'Établissement',
      body: locParts.join(' • '),
    });
  }

  return modules;
}

function buildObjectTextModules(card: WalletCardInput, program?: WalletProgramInput | null) {
  return [
    {
      id: 'next_reward',
      header: 'Prochain objectif',
      body: computeNextRewardText(card, program),
    },
    {
      id: 'member_stats',
      header: 'Membre & Visites',
      body: `${card.customer_name || 'Client Fidèle'} • ${Math.max(0, Number(card.total_visits || 0))} visite(s)`,
    },
  ];
}

function buildLinksModule(card: WalletCardInput, merchant: WalletMerchantInput, origin: string) {
  const uris: Array<{ uri: string; description: string; id: string }> = [
    {
      uri: `${origin}/card/${encodeURIComponent(card.qr_token)}`,
      description: 'Ouvrir ma carte interactive (QR dynamique & offres)',
      id: 'pwa_card',
    },
  ];

  const addIfHttp = (rawUrl: string | undefined, description: string, id: string) => {
    const val = (rawUrl || '').trim();
    if (/^https?:\/\/[^\s]+$/i.test(val)) {
      uris.push({ uri: val, description, id });
    }
  };

  addIfHttp(merchant.social_maps, 'Itinéraire Google Maps', 'maps');
  addIfHttp(merchant.social_instagram, 'Instagram', 'instagram');
  addIfHttp(merchant.social_facebook, 'Facebook', 'facebook');
  addIfHttp(merchant.social_tiktok, 'TikTok', 'tiktok');

  return { uris };
}

export function buildLoyaltyClassPayload(params: {
  issuerId: string;
  merchant: WalletMerchantInput;
  program?: WalletProgramInput | null;
  offers?: WalletOfferInput[] | null;
  origin?: string;
}): Record<string, unknown> {
  const { issuerId, merchant, program, offers } = params;
  const origin = resolvePublicOrigin(params.origin);
  const version = computeBrandingVersion(merchant, program, offers);

  const classId = buildLoyaltyClassId(issuerId, merchant.id);
  const businessName = (merchant.business_name || 'Commerce Partenaire').trim().slice(0, 60);
  const bgColor =
    program?.background_color && /^#[0-9A-Fa-f]{6}$/.test(program.background_color)
      ? program.background_color
      : '#0F172A';

  const hasGeo =
    typeof merchant.latitude === 'number' &&
    typeof merchant.longitude === 'number' &&
    Number.isFinite(merchant.latitude) &&
    Number.isFinite(merchant.longitude) &&
    merchant.latitude >= -90 &&
    merchant.latitude <= 90 &&
    merchant.longitude >= -180 &&
    merchant.longitude <= 180;

  const customProximityMsg = (merchant.proximity_notification_message || '')
    .trim()
    .replace(/\{commerce\}/gi, businessName);

  const classMessages =
    hasGeo && customProximityMsg
      ? [
          {
            id: 'proximity_alert',
            header: `À proximité de ${businessName}`,
            body: customProximityMsg,
            messageType: 'TEXT',
          },
        ]
      : [];

  const activeOffers = Array.isArray(offers)
    ? offers.filter((o) => o && o.is_active !== false && !o.deleted_at && o.title_fr)
    : [];
  const detailsItemInfos = [
    { item: { firstValue: { fields: [{ fieldPath: "object.textModulesData['next_reward']" }] } } },
    ...(activeOffers.length > 0
      ? [{ item: { firstValue: { fields: [{ fieldPath: "class.textModulesData['active_offers']" }] } } }]
      : []),
    { item: { firstValue: { fields: [{ fieldPath: "class.textModulesData['milestones']" }] } } },
    { item: { firstValue: { fields: [{ fieldPath: "class.textModulesData['program_rules']" }] } } },
    { item: { firstValue: { fields: [{ fieldPath: "object.textModulesData['member_stats']" }] } } },
    { item: { firstValue: { fields: [{ fieldPath: "class.textModulesData['merchant_info']" }] } } },
  ];

  return {
    id: classId,
    issuerName: businessName,
    programName: `${businessName} • ${program?.program_type === 'POINTS' ? 'Points' : 'Fidélité'}`,
    programLogo: {
      sourceUri: {
        uri: resolveHttpsLogoUrl(merchant, origin, version),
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
    textModulesData: buildClassTextModules(merchant, program, offers),
    messages: classMessages,
    classTemplateInfo: {
      cardTemplateOverride: {
        cardRowTemplateInfos: [
          {
            twoItems: {
              startItem: {
                firstValue: {
                  fields: [{ fieldPath: 'object.loyaltyPoints' }],
                },
              },
              endItem: {
                firstValue: {
                  fields: [{ fieldPath: 'object.secondaryLoyaltyPoints' }],
                },
              },
            },
          },
          {
            oneItem: {
              item: {
                firstValue: {
                  fields: [{ fieldPath: "object.textModulesData['next_reward']" }],
                },
              },
            },
          },
        ],
      },
      detailsTemplateOverride: {
        detailsItemInfos,
      },
      listTemplateOverride: {
        firstRowOption: {
          fieldOption: {
            fields: [{ fieldPath: 'object.loyaltyPoints' }],
          },
        },
        secondRowOption: {
          fieldOption: {
            fields: [{ fieldPath: "object.textModulesData['next_reward']" }],
          },
        },
      },
      cardBarcodeSectionDetails: {
        firstBottomDetail: {
          fieldOption: {
            fields: [{ fieldPath: 'object.accountName' }],
          },
        },
      },
    },
    locations: hasGeo
      ? [
          {
            latitude: merchant.latitude,
            longitude: merchant.longitude,
          },
        ]
      : [],
  };
}

export async function upsertGoogleWalletClassAndObject(params: {
  card: WalletCardInput;
  merchant: WalletMerchantInput;
  program?: WalletProgramInput | null;
  offers?: WalletOfferInput[] | null;
  origin?: string;
}): Promise<boolean> {
  const config = getGoogleWalletConfig();
  if (!config) return false;

  try {
    const accessToken = await getGoogleWalletAccessToken(config);
    if (!accessToken) return false;

    const origin = resolvePublicOrigin(params.origin);
    const version = computeBrandingVersion(params.merchant, params.program, params.offers);
    const classId = buildLoyaltyClassId(config.issuerId, params.merchant.id);
    const objectId = buildLoyaltyObjectId(config.issuerId, params.card.id);
    const businessName = (params.merchant.business_name || 'Commerce Partenaire').trim().slice(0, 60);

    const classPayload = buildLoyaltyClassPayload({
      issuerId: config.issuerId,
      merchant: params.merchant,
      program: params.program,
      offers: params.offers,
      origin,
    });

    const patchCls = await fetch(
      `https://walletobjects.googleapis.com/walletobjects/v1/loyaltyClass/${encodeURIComponent(classId)}`,
      {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(classPayload),
        signal: AbortSignal.timeout(12000),
      }
    );
    if (patchCls.status === 404) {
      await fetch('https://walletobjects.googleapis.com/walletobjects/v1/loyaltyClass', {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(classPayload),
        signal: AbortSignal.timeout(12000),
      });
    }

    const heroImage = {
      sourceUri: {
        uri: buildHeroImageUrl(params.card, origin, version),
      },
      contentDescription: {
        defaultValue: {
          language: 'fr',
          value: `Progression fidélité ${businessName}`,
        },
      },
    };

    const objectPayload: Record<string, unknown> = {
      id: objectId,
      classId,
      state: 'ACTIVE',
      accountId: params.card.customer_phone || params.card.id,
      accountName: params.card.customer_name || params.card.customer_phone || 'Client Fidèle',
      loyaltyPoints: buildLoyaltyPoints(params.card, params.program),
      secondaryLoyaltyPoints: buildSecondaryLoyaltyPoints(params.card),
      heroImage,
      textModulesData: buildObjectTextModules(params.card, params.program),
      linksModuleData: buildLinksModule(params.card, params.merchant, origin),
      barcode: {
        type: 'QR_CODE',
        value: params.card.qr_token,
        alternateText: params.card.customer_phone || params.card.qr_token,
      },
    };

    const patchObj = await fetch(
      `https://walletobjects.googleapis.com/walletobjects/v1/loyaltyObject/${encodeURIComponent(objectId)}`,
      {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(objectPayload),
        signal: AbortSignal.timeout(12000),
      }
    );
    if (patchObj.status === 404) {
      const postObj = await fetch('https://walletobjects.googleapis.com/walletobjects/v1/loyaltyObject', {
        method: 'POST',
        headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(objectPayload),
        signal: AbortSignal.timeout(12000),
      });
      return postObj.ok;
    }

    return patchObj.ok;
  } catch {
    return false;
  }
}

export function buildGoogleWalletSaveUrl(params: {
  card: WalletCardInput;
  merchant: WalletMerchantInput;
  program?: WalletProgramInput | null;
  offers?: WalletOfferInput[] | null;
  origin?: string;
  slim?: boolean;
}): string | null {
  const config = getGoogleWalletConfig();
  if (!config) return null;

  const { card, merchant, program, offers, slim } = params;
  const origin = resolvePublicOrigin(params.origin);
  const classId = buildLoyaltyClassId(config.issuerId, merchant.id);
  const objectId = buildLoyaltyObjectId(config.issuerId, card.id);

  const allowedOrigins = Array.from(
    new Set([origin, 'https://www.fidelitydz.com', 'https://fidelitydz.com', 'https://fidelitydz.vercel.app'])
  );

  if (slim) {
    const slimClaims = {
      iss: config.clientEmail,
      aud: 'google',
      origins: allowedOrigins,
      typ: 'savetowallet',
      iat: Math.floor(Date.now() / 1000) - 60,
      payload: {
        loyaltyObjects: [{ id: objectId }],
      },
    };
    return `https://pay.google.com/gp/v/save/${signRs256Jwt(slimClaims, config.privateKey)}`;
  }

  const version = computeBrandingVersion(merchant, program, offers);

  const loyaltyClass = buildLoyaltyClassPayload({
    issuerId: config.issuerId,
    merchant,
    program,
    offers,
    origin,
  });

  const classId2 = buildLoyaltyClassId(config.issuerId, merchant.id);
  const objectId2 = buildLoyaltyObjectId(config.issuerId, card.id);
  const businessName = (merchant.business_name || 'Commerce Partenaire').trim().slice(0, 60);

  const heroImage = {
    sourceUri: {
      uri: buildHeroImageUrl(card, origin, version),
    },
    contentDescription: {
      defaultValue: {
        language: 'fr',
        value: `Progression fidélité ${businessName}`,
      },
    },
  };

  const loyaltyObject: Record<string, unknown> = {
    id: objectId2,
    classId: classId2,
    state: 'ACTIVE',
    accountId: card.customer_phone || card.id,
    accountName: card.customer_name || card.customer_phone || 'Client Fidèle',
    loyaltyPoints: buildLoyaltyPoints(card, program),
    secondaryLoyaltyPoints: buildSecondaryLoyaltyPoints(card),
    heroImage,
    textModulesData: buildObjectTextModules(card, program),
    linksModuleData: buildLinksModule(card, merchant, origin),
    barcode: {
      type: 'QR_CODE',
      value: card.qr_token,
      alternateText: card.customer_phone || card.qr_token,
    },
  };

  const claims = {
    iss: config.clientEmail,
    aud: 'google',
    origins: allowedOrigins,
    typ: 'savetowallet',
    iat: Math.floor(Date.now() / 1000) - 60,
    payload: {
      loyaltyClasses: [loyaltyClass],
      loyaltyObjects: [loyaltyObject],
    },
  };

  const jwt = signRs256Jwt(claims, config.privateKey);
  return `https://pay.google.com/gp/v/save/${jwt}`;
}

async function getGoogleWalletAccessToken(config: GoogleWalletConfig): Promise<string | null> {
  const now = Math.floor(Date.now() / 1000) - 30;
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
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) return null;
  const data = await res.json();
  return typeof data?.access_token === 'string' ? data.access_token : null;
}

export async function syncGoogleWalletCardBalance(params: {
  card: WalletCardInput;
  merchant?: WalletMerchantInput | null;
  program?: WalletProgramInput | null;
  origin?: string;
}): Promise<void> {
  const config = getGoogleWalletConfig();
  if (!config || !params.card?.id) return;

  try {
    const accessToken = await getGoogleWalletAccessToken(config);
    if (!accessToken) return;

    const origin = resolvePublicOrigin(params.origin);
    const version = params.merchant ? computeBrandingVersion(params.merchant, params.program) : '1';
    const objectId = buildLoyaltyObjectId(config.issuerId, params.card.id);

    const patchBody = {
      loyaltyPoints: buildLoyaltyPoints(params.card, params.program),
      secondaryLoyaltyPoints: buildSecondaryLoyaltyPoints(params.card),
      textModulesData: buildObjectTextModules(params.card, params.program),
      heroImage: {
        sourceUri: {
          uri: buildHeroImageUrl(params.card, origin, version),
        },
        contentDescription: {
          defaultValue: {
            language: 'fr',
            value: 'Progression fidélité',
          },
        },
      },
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
        signal: AbortSignal.timeout(10000),
      }
    );
  } catch {
    // Non-bloquant : ne jamais interrompre la caisse en cas d'erreur réseau Google Wallet
  }
}

export async function syncGoogleWalletLoyaltyClass(params: {
  merchant: WalletMerchantInput;
  program?: WalletProgramInput | null;
  offers?: WalletOfferInput[] | null;
  origin?: string;
}): Promise<void> {
  const config = getGoogleWalletConfig();
  if (!config || !params.merchant?.id) return;

  try {
    const accessToken = await getGoogleWalletAccessToken(config);
    if (!accessToken) return;

    const classPayload = buildLoyaltyClassPayload({
      issuerId: config.issuerId,
      merchant: params.merchant,
      program: params.program,
      offers: params.offers,
      origin: params.origin,
    });
    const classId = buildLoyaltyClassId(config.issuerId, params.merchant.id);

    await fetch(
      `https://walletobjects.googleapis.com/walletobjects/v1/loyaltyClass/${encodeURIComponent(classId)}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(classPayload),
        signal: AbortSignal.timeout(3500),
      }
    );
  } catch {
    // Non-bloquant : la classe sera créée/mise à jour au prochain ajout si elle n'existait pas encore
  }
}

export async function syncGoogleWalletAllMerchantCards(params: {
  merchant: WalletMerchantInput;
  program?: WalletProgramInput | null;
  cards: WalletCardInput[];
  offers?: WalletOfferInput[] | null;
  origin?: string;
}): Promise<{ classUpdated: boolean; objectsUpdated: number }> {
  const config = getGoogleWalletConfig();
  if (!config || !params.merchant?.id) return { classUpdated: false, objectsUpdated: 0 };

  try {
    const accessToken = await getGoogleWalletAccessToken(config);
    if (!accessToken) return { classUpdated: false, objectsUpdated: 0 };

    const origin = resolvePublicOrigin(params.origin);
    const version = computeBrandingVersion(params.merchant, params.program, params.offers);
    const classId = buildLoyaltyClassId(config.issuerId, params.merchant.id);
    const classPayload = buildLoyaltyClassPayload({
      issuerId: config.issuerId,
      merchant: params.merchant,
      program: params.program,
      offers: params.offers,
      origin,
    });

    const patchCls = await fetch(
      `https://walletobjects.googleapis.com/walletobjects/v1/loyaltyClass/${encodeURIComponent(classId)}`,
      {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(classPayload),
        signal: AbortSignal.timeout(10000),
      }
    );
    let classUpdated = patchCls.ok;
    if (patchCls.status === 404) {
      const postCls = await fetch('https://walletobjects.googleapis.com/walletobjects/v1/loyaltyClass', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(classPayload),
        signal: AbortSignal.timeout(10000),
      });
      classUpdated = postCls.ok;
    }

    const cards = Array.isArray(params.cards) ? params.cards : [];
    let objectsUpdated = 0;
    const BATCH_SIZE = 10;
    for (let i = 0; i < cards.length; i += BATCH_SIZE) {
      const slice = cards.slice(i, i + BATCH_SIZE);
      const results = await Promise.all(
        slice.map(async (card) => {
          if (!card?.id) return false;
          const objectId = buildLoyaltyObjectId(config.issuerId, card.id);
          const patchBody = {
            loyaltyPoints: buildLoyaltyPoints(card, params.program),
            secondaryLoyaltyPoints: buildSecondaryLoyaltyPoints(card),
            textModulesData: buildObjectTextModules(card, params.program),
            linksModuleData: buildLinksModule(card, params.merchant, origin),
            heroImage: {
              sourceUri: {
                uri: buildHeroImageUrl(card, origin, version),
              },
              contentDescription: {
                defaultValue: {
                  language: 'fr',
                  value: `Progression fidélité ${(params.merchant.business_name || 'Commerce').slice(0, 60)}`,
                },
              },
            },
          };
          try {
            const res = await fetch(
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
            return res.ok;
          } catch {
            return false;
          }
        })
      );
      objectsUpdated += results.filter(Boolean).length;
    }

    return { classUpdated, objectsUpdated };
  } catch {
    return { classUpdated: false, objectsUpdated: 0 };
  }
}
