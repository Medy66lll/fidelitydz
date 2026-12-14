// ============================================================================
// FidelityDZ — Server Environment Validator & Production Guard
// ============================================================================

const PLACEHOLDER_VALUES = new Set(['', 'CHANGE_ME', 'CHANGE_ME_STRONG_RANDOM_SECRET', 'your-secret-here']);

function cleanEnv(val?: string): string {
  return (val || '').replace(/^["'\s]+|["'\s]+$/g, '');
}

export function isProductionEnv(): boolean {
  const appEnv = cleanEnv(process.env.NEXT_PUBLIC_APP_ENV).toLowerCase();
  if (appEnv === 'production' || appEnv === 'prod') return true;
  if (appEnv === 'staging' || appEnv === 'development' || appEnv === 'test') return false;
  return process.env.NODE_ENV === 'production';
}

export function getAppEnvLabel(): 'production' | 'staging' | 'development' {
  const appEnv = cleanEnv(process.env.NEXT_PUBLIC_APP_ENV).toLowerCase();
  if (appEnv === 'production' || appEnv === 'prod') return 'production';
  if (appEnv === 'staging' || appEnv === 'preview') return 'staging';
  return process.env.NODE_ENV === 'production' ? 'production' : 'development';
}

export interface EnvAuditResult {
  ok: boolean;
  missing: string[];
  warnings: string[];
}

/**
 * Validates that all critical server-side secrets are present and non-placeholder.
 * In production, missing secrets cause fail-closed behavior on sensitive endpoints.
 */
export function validateServerEnv(): EnvAuditResult {
  const missing: string[] = [];
  const warnings: string[] = [];

  const requiredInProd: Array<{ key: string; minLen?: number }> = [
    { key: 'NEXT_PUBLIC_SUPABASE_URL', minLen: 15 },
    { key: 'SUPABASE_SERVICE_ROLE_KEY', minLen: 20 },
    { key: 'SESSION_HMAC_SECRET', minLen: 32 },
    { key: 'ADMIN_PASSWORD', minLen: 8 },
    { key: 'OWNER_PIN', minLen: 4 },
  ];

  for (const item of requiredInProd) {
    const val = cleanEnv(process.env[item.key]);
    if (!val || PLACEHOLDER_VALUES.has(val)) {
      missing.push(item.key);
    } else if (item.minLen && val.length < item.minLen) {
      warnings.push(`${item.key} is shorter than recommended (${item.minLen} chars)`);
    }
  }

  if (!cleanEnv(process.env.TELEGRAM_BOT_TOKEN) || !cleanEnv(process.env.TELEGRAM_CHAT_ID)) {
    warnings.push('TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID not configured (real-time security alerts disabled)');
  }

  return {
    ok: missing.length === 0,
    missing,
    warnings,
  };
}
