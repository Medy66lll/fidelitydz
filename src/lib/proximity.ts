export const DEFAULT_PROXIMITY_RADIUS_METERS = 200;
export const PROXIMITY_COOLDOWN_MS = 6 * 60 * 60 * 1000; // 6 hours

export function haversineDistanceMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371000; // Earth radius in meters
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function formatProximityMessage(
  customMessage: string | undefined | null,
  businessName: string,
  isAr = false
): string {
  const trimmed = String(customMessage || '').trim();
  if (trimmed) {
    return trimmed.replace(/\{commerce\}/gi, businessName);
  }
  return isAr
    ? `أنت بالقرب من ${businessName}! أظهر بطاقة الوفاء الخاصة بك لجمع نقاطك ومكافآتك.`
    : `Vous passez près de ${businessName} ! Présentez votre carte fidélité pour cumuler vos avantages.`;
}

export function shouldTriggerProximityAlert(params: {
  userLat: number;
  userLng: number;
  storeLat: number;
  storeLng: number;
  lastTriggeredAtMs?: number;
  nowMs?: number;
  radiusMeters?: number;
  cooldownMs?: number;
}): { shouldTrigger: boolean; distanceMeters: number } {
  const {
    userLat,
    userLng,
    storeLat,
    storeLng,
    lastTriggeredAtMs = 0,
    nowMs = Date.now(),
    radiusMeters = DEFAULT_PROXIMITY_RADIUS_METERS,
    cooldownMs = PROXIMITY_COOLDOWN_MS,
  } = params;

  const distanceMeters = haversineDistanceMeters(userLat, userLng, storeLat, storeLng);
  if (!Number.isFinite(distanceMeters) || distanceMeters > radiusMeters) {
    return { shouldTrigger: false, distanceMeters };
  }
  if (lastTriggeredAtMs > 0 && nowMs - lastTriggeredAtMs < cooldownMs) {
    return { shouldTrigger: false, distanceMeters };
  }
  return { shouldTrigger: true, distanceMeters };
}
