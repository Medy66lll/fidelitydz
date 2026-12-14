-- ============================================================================
-- FidelityDZ — Security Hardening & Data Protection Migration (2026-12-14)
-- Test on Staging Supabase project BEFORE applying to Production!
-- ============================================================================

-- 1. Remove insecure default password '123456' on merchants table
ALTER TABLE IF EXISTS merchants ALTER COLUMN password DROP DEFAULT;

-- 2. Soft-delete / Trash columns (allows 30-day restore before permanent purge)
ALTER TABLE IF EXISTS merchants ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ DEFAULT NULL;
ALTER TABLE IF EXISTS merchants ADD COLUMN IF NOT EXISTS deleted_by TEXT DEFAULT NULL;

ALTER TABLE IF EXISTS personalized_offers ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ DEFAULT NULL;
ALTER TABLE IF EXISTS personalized_offers ADD COLUMN IF NOT EXISTS deleted_by TEXT DEFAULT NULL;

ALTER TABLE IF EXISTS customer_cards ADD COLUMN IF NOT EXISTS deleted_at TIMESTAMPTZ DEFAULT NULL;
ALTER TABLE IF EXISTS customer_cards ADD COLUMN IF NOT EXISTS deleted_by TEXT DEFAULT NULL;

CREATE INDEX IF NOT EXISTS idx_merchants_deleted_at ON merchants (deleted_at) WHERE deleted_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_offers_deleted_at ON personalized_offers (deleted_at) WHERE deleted_at IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_cards_deleted_at ON customer_cards (deleted_at) WHERE deleted_at IS NOT NULL;

-- 3. Persistent Security Audit Logs (replaces volatile in-memory-only logs)
CREATE TABLE IF NOT EXISTS security_audit_logs (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL,
  severity TEXT NOT NULL DEFAULT 'INFO',
  ip TEXT DEFAULT '',
  actor_id TEXT DEFAULT '',
  details JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_security_audit_logs_created_at ON security_audit_logs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_security_audit_logs_severity ON security_audit_logs (severity, created_at DESC);

-- 4. Persistent Deletion Audit Logs (who deleted what, when, soft vs hard, snapshot)
CREATE TABLE IF NOT EXISTS deletion_audit_logs (
  id TEXT PRIMARY KEY,
  table_name TEXT NOT NULL,
  record_id TEXT NOT NULL,
  record_count INT NOT NULL DEFAULT 1,
  actor_role TEXT NOT NULL,
  actor_id TEXT NOT NULL,
  ip TEXT DEFAULT '',
  mode TEXT NOT NULL DEFAULT 'SOFT', -- 'SOFT' | 'HARD' | 'RESTORE'
  snapshot_json JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_deletion_audit_logs_created_at ON deletion_audit_logs (created_at DESC);

-- 5. Persistent Rate-Limit Buckets (survives serverless cold starts)
CREATE TABLE IF NOT EXISTS rate_limit_buckets (
  bucket_key TEXT PRIMARY KEY,
  attempts INT NOT NULL DEFAULT 0,
  window_start TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  locked_until TIMESTAMPTZ DEFAULT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Persistent Webhook Replay Protection (Chargily Pay)
CREATE TABLE IF NOT EXISTS processed_webhooks (
  webhook_id TEXT PRIMARY KEY,
  provider TEXT NOT NULL DEFAULT 'chargily',
  merchant_id TEXT DEFAULT NULL,
  amount_dzd INT DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. Strict RLS on all new security & audit tables (service_role ONLY)
ALTER TABLE security_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE deletion_audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE rate_limit_buckets ENABLE ROW LEVEL SECURITY;
ALTER TABLE processed_webhooks ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "security_audit_logs_service_only" ON security_audit_logs;
CREATE POLICY "security_audit_logs_service_only" ON security_audit_logs
  FOR ALL USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "deletion_audit_logs_service_only" ON deletion_audit_logs;
CREATE POLICY "deletion_audit_logs_service_only" ON deletion_audit_logs
  FOR ALL USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "rate_limit_buckets_service_only" ON rate_limit_buckets;
CREATE POLICY "rate_limit_buckets_service_only" ON rate_limit_buckets
  FOR ALL USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');

DROP POLICY IF EXISTS "processed_webhooks_service_only" ON processed_webhooks;
CREATE POLICY "processed_webhooks_service_only" ON processed_webhooks
  FOR ALL USING (auth.role() = 'service_role') WITH CHECK (auth.role() = 'service_role');
