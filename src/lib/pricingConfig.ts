// ============================================================================
// FidelityDZ — Configuration Métier Unique (Source de vérité Frontend & Backend)
// Tarifs, quotas inclus, durée d'essai gratuit, WhatsApp et utilitaires contraste
// ============================================================================

export const TRIAL_DAYS = 30;
export const BASE_PLAN_PRICE_DZD = 3900;
export const LAUNCH_OFFER_TOTAL_3M_DZD = 2450; // Prix total à payer pour les 3 premiers mois (35 premiers commerçants)
export const LAUNCH_OFFER_MONTHS = 3;
export const LAUNCH_OFFER_MAX_MERCHANTS = 35;

export const INCLUDED_QUOTAS = {
  max_cards: 100,
  max_push_per_week: 100,
  max_users: 2,
  max_active_offers: 3,
  max_locations: 1,
} as const;

export const ADDON_PRICING_DZD = {
  cardsPer100: 300, // +300 DZD / mois par tranche de +100 cartes actives
  pushPer100PerWeek: 250, // +250 DZD / mois par tranche de +100 notifications / semaine
  extraOffer: 200, // +200 DZD / mois par +1 offre active
  extraUser: 300, // +300 DZD / mois par +1 appareil simultané
  extraLocation: 1000, // +1 000 DZD / mois par +1 établissement
} as const;

export interface QuotaSelection {
  max_cards?: number;
  max_push_per_week?: number;
  max_users?: number;
  max_active_offers?: number;
  max_locations?: number;
}

export interface MonthlyPricingBreakdown {
  basePrice: number;
  extraCards: number;
  cardsAddon: number;
  extraPush: number;
  pushAddon: number;
  extraOffers: number;
  offersAddon: number;
  extraUsers: number;
  usersAddon: number;
  extraLocations: number;
  locationsAddon: number;
  totalDzd: number;
}

export function calculateMonthlyTotalDzd(quotas?: QuotaSelection | null): MonthlyPricingBreakdown {
  const maxCards = Math.max(INCLUDED_QUOTAS.max_cards, Number(quotas?.max_cards ?? INCLUDED_QUOTAS.max_cards));
  const maxPush = Math.max(
    INCLUDED_QUOTAS.max_push_per_week,
    Number(quotas?.max_push_per_week ?? INCLUDED_QUOTAS.max_push_per_week)
  );
  const maxUsers = Math.max(INCLUDED_QUOTAS.max_users, Number(quotas?.max_users ?? INCLUDED_QUOTAS.max_users));
  const maxOffers = Math.max(
    INCLUDED_QUOTAS.max_active_offers,
    Number(quotas?.max_active_offers ?? INCLUDED_QUOTAS.max_active_offers)
  );
  const maxLocations = Math.max(
    INCLUDED_QUOTAS.max_locations,
    Number(quotas?.max_locations ?? INCLUDED_QUOTAS.max_locations)
  );

  const extraCards = Math.max(0, maxCards - INCLUDED_QUOTAS.max_cards);
  const cardsPacks = Math.ceil(extraCards / 100);
  const cardsAddon = cardsPacks * ADDON_PRICING_DZD.cardsPer100;

  const extraPush = Math.max(0, maxPush - INCLUDED_QUOTAS.max_push_per_week);
  const pushPacks = Math.ceil(extraPush / 100);
  const pushAddon = pushPacks * ADDON_PRICING_DZD.pushPer100PerWeek;

  const extraOffers = Math.max(0, maxOffers - INCLUDED_QUOTAS.max_active_offers);
  const offersAddon = extraOffers * ADDON_PRICING_DZD.extraOffer;

  const extraUsers = Math.max(0, maxUsers - INCLUDED_QUOTAS.max_users);
  const usersAddon = extraUsers * ADDON_PRICING_DZD.extraUser;

  const extraLocations = Math.max(0, maxLocations - INCLUDED_QUOTAS.max_locations);
  const locationsAddon = extraLocations * ADDON_PRICING_DZD.extraLocation;

  const totalDzd = BASE_PLAN_PRICE_DZD + cardsAddon + pushAddon + offersAddon + usersAddon + locationsAddon;

  return {
    basePrice: BASE_PLAN_PRICE_DZD,
    extraCards,
    cardsAddon,
    extraPush,
    pushAddon,
    extraOffers,
    offersAddon,
    extraUsers,
    usersAddon,
    extraLocations,
    locationsAddon,
    totalDzd,
  };
}

export function formatDzd(amount: number, isAr = false): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  const formatted = safe.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return isAr ? `${formatted} دج` : `${formatted} DZD`;
}

// ============================================================================
// Formules du simulateur de rentabilité (source unique testable)
// ============================================================================
export interface RoiInputs {
  registeredCustomers: number;
  averageBasketDzd: number;
  extraPurchaseRatePct: number; // % de clients effectuant 1 achat supplémentaire / mois
  grossMarginPct: number; // % marge commerciale moyenne
  rewardsCostDzd: number; // coût mensuel estimé des récompenses offertes
  extraPushPacks?: number;
  extraUsers?: number;
  extraOffers?: number;
  extraLocations?: number;
}

export interface RoiOutputs {
  extraPurchasesCount: number;
  extraRevenueDzd: number;
  extraMarginDzd: number;
  cardsQuotaNeeded: number;
  subscriptionCostDzd: number;
  extensionsCostDzd: number;
  totalProgramCostDzd: number;
  estimatedNetProfitDzd: number;
  roiPct: number;
  breakEvenPurchases: number;
}

export function calculateProfitabilityRoi(input: RoiInputs): RoiOutputs {
  const customers = Math.max(0, Number(input.registeredCustomers) || 0);
  const basket = Math.max(0, Number(input.averageBasketDzd) || 0);
  const rate = Math.max(0, Math.min(100, Number(input.extraPurchaseRatePct) || 0)) / 100;
  const marginRate = Math.max(0, Math.min(100, Number(input.grossMarginPct) || 0)) / 100;
  const rewardsCost = Math.max(0, Number(input.rewardsCostDzd) || 0);

  const cardsQuotaNeeded = Math.max(INCLUDED_QUOTAS.max_cards, Math.ceil(customers / 100) * 100);
  const breakdown = calculateMonthlyTotalDzd({
    max_cards: cardsQuotaNeeded,
    max_push_per_week: INCLUDED_QUOTAS.max_push_per_week + Math.max(0, input.extraPushPacks || 0) * 100,
    max_users: INCLUDED_QUOTAS.max_users + Math.max(0, input.extraUsers || 0),
    max_active_offers: INCLUDED_QUOTAS.max_active_offers + Math.max(0, input.extraOffers || 0),
    max_locations: INCLUDED_QUOTAS.max_locations + Math.max(0, input.extraLocations || 0),
  });

  const extraPurchasesCount = customers * rate;
  const extraRevenueDzd = extraPurchasesCount * basket;
  const extraMarginDzd = extraRevenueDzd * marginRate;

  const subscriptionCostDzd = breakdown.basePrice;
  const extensionsCostDzd = breakdown.totalDzd - breakdown.basePrice;
  const totalProgramCostDzd = subscriptionCostDzd + extensionsCostDzd + rewardsCost;

  const estimatedNetProfitDzd = extraMarginDzd - rewardsCost - subscriptionCostDzd - extensionsCostDzd;
  const roiPct = totalProgramCostDzd > 0 ? (estimatedNetProfitDzd / totalProgramCostDzd) * 100 : 0;

  const marginPerPurchase = basket * marginRate;
  const breakEvenPurchases =
    marginPerPurchase > 0 ? Math.ceil((subscriptionCostDzd + extensionsCostDzd) / marginPerPurchase) : 0;

  return {
    extraPurchasesCount: Math.round(extraPurchasesCount * 10) / 10,
    extraRevenueDzd: Math.round(extraRevenueDzd),
    extraMarginDzd: Math.round(extraMarginDzd),
    cardsQuotaNeeded,
    subscriptionCostDzd,
    extensionsCostDzd,
    totalProgramCostDzd: Math.round(totalProgramCostDzd),
    estimatedNetProfitDzd: Math.round(estimatedNetProfitDzd),
    roiPct: Math.round(roiPct),
    breakEvenPurchases,
  };
}

// ============================================================================
// WhatsApp Professionnel Centralisé (Zéro numéro fictif codé en dur)
// ============================================================================
const PLACEHOLDER_WHATSAPP_NUMBERS = new Set([
  '213550000000',
  '0550000000',
  '213500000000',
  '213000000000',
  '213123456789',
  '0000000000',
  '1234567890',
]);

export const WHATSAPP_DEFAULT_MESSAGE_FR =
  'Bonjour, je suis commerçant et je souhaite obtenir plus d’informations concernant FidelityDZ et son fonctionnement.';

export const WHATSAPP_DEMO_MESSAGE_FR =
  'Bonjour, je suis commerçant et je souhaite demander une démonstration personnalisée de FidelityDZ pour mon commerce.';

export const WHATSAPP_DEFAULT_MESSAGE_AR =
  'مرحباً، أنا صاحب محل وأرغب في الحصول على المزيد من المعلومات حول FidelityDZ وطريقة عمله.';

export const WHATSAPP_DEMO_MESSAGE_AR =
  'مرحباً، أنا صاحب محل وأرغب في طلب عرض توضيحي مخصص لمنصة FidelityDZ لمحلي.';

export function sanitizeWhatsappNumber(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const digits = raw.replace(/\D/g, '');
  if (!digits || digits.length < 9 || digits.length > 15) return null;

  let normalized = digits;
  if (digits.startsWith('00213') && digits.length >= 14) {
    normalized = digits.slice(2);
  } else if (digits.startsWith('0') && digits.length === 10) {
    normalized = `213${digits.slice(1)}`;
  } else if (digits.length === 9 && /^[567]/.test(digits)) {
    normalized = `213${digits}`;
  }

  if (normalized.length < 11) return null;
  if (PLACEHOLDER_WHATSAPP_NUMBERS.has(digits) || PLACEHOLDER_WHATSAPP_NUMBERS.has(normalized)) return null;
  if (/^213(\d)\1{7,}$/.test(normalized)) return null;

  return normalized;
}

export function buildWhatsappUrl(number: string | null | undefined, message: string): string | null {
  const safe = sanitizeWhatsappNumber(number);
  if (!safe) return null;
  return `https://wa.me/${safe}?text=${encodeURIComponent(message)}`;
}

// ============================================================================
// Contrôle automatique de lisibilité (Contraste WCAG 2.2 AA)
// ============================================================================
function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = (hex || '').trim().replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return Number.isNaN(r + g + b) ? null : { r, g, b };
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return Number.isNaN(r + g + b) ? null : { r, g, b };
  }
  return null;
}

function relativeLuminance({ r, g, b }: { r: number; g: number; b: number }): number {
  const toLinear = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);
  if (!rgbA || !rgbB) return 1;
  const lumA = relativeLuminance(rgbA);
  const lumB = relativeLuminance(rgbB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
}

export function getContrastTextColor(hexBg: string): '#FFFFFF' | '#0F172A' {
  const whiteRatio = getContrastRatio(hexBg, '#FFFFFF');
  const navyRatio = getContrastRatio(hexBg, '#0F172A');
  return whiteRatio >= navyRatio ? '#FFFFFF' : '#0F172A';
}

// ============================================================================
// Rappels d'expiration d'essai gratuit (J-7, J-3, J-1, Jour J)
// ============================================================================
export type TrialReminderMilestone = 7 | 3 | 1 | 0 | null;

export function getTrialReminderMilestone(daysLeft: number, isTrial: boolean): TrialReminderMilestone {
  if (!isTrial) return null;
  if (daysLeft <= 0) return 0;
  if (daysLeft === 1) return 1;
  if (daysLeft <= 3) return 3;
  if (daysLeft <= 7) return 7;
  return null;
}

// Liste des événements analytiques autorisés (aucune donnée personnelle)
export const ALLOWED_CONVERSION_EVENTS = [
  'trial_cta_click',
  'whatsapp_click',
  'demo_start',
  'demo_complete',
  'simulator_use',
  'pricing_view',
  'signup_start',
  'signup_step_complete',
  'signup_abandon',
  'signup_complete',
  'program_activated',
  'billing_payment_submit',
] as const;

export type ConversionEventName = (typeof ALLOWED_CONVERSION_EVENTS)[number];
