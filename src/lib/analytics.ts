// ============================================================================
// FidelityDZ — Mesure de la conversion respectueuse de la vie privée (CRO)
// Aucune donnée personnelle (téléphone, e-mail, mot de passe, nom, token, PIN)
// n'est jamais collectée ni transmise.
// ============================================================================

import { ALLOWED_CONVERSION_EVENTS, type ConversionEventName } from '@/lib/pricingConfig';

const FORBIDDEN_KEY_PATTERN = /(phone|tel|email|mail|password|pass|mdp|name|nom|prenom|token|pin|secret|address|adresse)/i;
const STORAGE_KEY = 'fidelitydz_cro_counters';

const ALLOWED_SET = new Set<string>(ALLOWED_CONVERSION_EVENTS);

export interface SafeEventProps {
  sector?: string;
  step?: number;
  scenario?: string;
  role?: string;
  source?: string;
  [key: string]: string | number | boolean | undefined;
}

export function sanitizeAnalyticsProps(props?: SafeEventProps): Record<string, string | number | boolean> {
  if (!props || typeof props !== 'object') return {};
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(props)) {
    if (FORBIDDEN_KEY_PATTERN.test(key)) continue;
    if (typeof value === 'string') {
      clean[key] = value.replace(/[^\w\-./: ]/g, '').slice(0, 60);
    } else if (typeof value === 'number' && Number.isFinite(value)) {
      clean[key] = Math.round(value * 100) / 100;
    } else if (typeof value === 'boolean') {
      clean[key] = value;
    }
  }
  return clean;
}

export function getLocalConversionCounters(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function trackEvent(event: ConversionEventName, props?: SafeEventProps): void {
  if (!ALLOWED_SET.has(event)) return;
  const safeProps = sanitizeAnalyticsProps(props);

  if (typeof window === 'undefined') return;

  try {
    const counters = getLocalConversionCounters();
    counters[event] = (Number(counters[event]) || 0) + 1;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(counters));
  } catch {}

  try {
    const payload = JSON.stringify({
      action: 'track_conversion_event',
      event,
      props: safeProps,
    });
    if (navigator.sendBeacon) {
      const blob = new Blob([payload], { type: 'application/json' });
      navigator.sendBeacon('/api/db', blob);
    } else {
      void fetch('/api/db', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-requested-with': 'FidelityDZ',
        },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {}
}
