-- ============================================================================
-- FidelityDZ — Migration non-destructive :
-- 1. Passage de l'essai gratuit de 14 jours à 30 jours
-- 2. Prolongation des essais ACTIFS en cours sans réactiver les expirés
-- 3. Table de preuves sociales vérifiables avec autorisation explicite
-- ============================================================================

-- 1. Valeurs par défaut à 30 jours
ALTER TABLE IF EXISTS platform_settings
  ALTER COLUMN trial_days SET DEFAULT 30;

UPDATE platform_settings
SET trial_days = 30
WHERE id = 1 AND (trial_days IS NULL OR trial_days < 30);

ALTER TABLE IF EXISTS merchants
  ALTER COLUMN subscription_ends_at SET DEFAULT (NOW() + INTERVAL '30 days');

-- 2. Prolonger les essais ACTUELLEMENT ACTIFS jusqu'à 30 jours à compter de leur activation initiale
--    (Ne raccourcit jamais les droits acquis et ne réactive jamais les essais déjà expirés)
UPDATE merchants
SET subscription_ends_at = GREATEST(subscription_ends_at, created_at + INTERVAL '30 days')
WHERE subscription_status = 'TRIAL'
  AND subscription_ends_at > NOW();

-- 3. Table des preuves sociales vérifiables (témoignages, logos, études de cas, statistiques)
CREATE TABLE IF NOT EXISTS social_proof_entries (
  id TEXT PRIMARY KEY,
  entry_type TEXT NOT NULL CHECK (entry_type IN ('TESTIMONIAL', 'PARTNER_LOGO', 'CASE_STUDY', 'VERIFIED_STAT')),
  merchant_person_name TEXT DEFAULT '',
  business_name TEXT NOT NULL,
  sector TEXT DEFAULT '',
  wilaya TEXT DEFAULT '',
  quote_fr TEXT DEFAULT '',
  quote_ar TEXT DEFAULT '',
  photo_or_logo_url TEXT DEFAULT '',
  video_url TEXT DEFAULT '',
  observed_results_fr TEXT DEFAULT '',
  observed_results_ar TEXT DEFAULT '',
  stat_value TEXT DEFAULT '',
  display_date TEXT DEFAULT '',
  publication_authorized BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE IF EXISTS social_proof_entries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "social_proof_public_select" ON social_proof_entries;
DROP POLICY IF EXISTS "social_proof_admin_write" ON social_proof_entries;

CREATE POLICY "social_proof_public_select"
  ON social_proof_entries
  FOR SELECT
  USING (auth.role() = 'service_role' OR (publication_authorized = TRUE AND is_published = TRUE));

CREATE POLICY "social_proof_admin_write"
  ON social_proof_entries
  FOR ALL
  USING (auth.role() = 'service_role')
  WITH CHECK (auth.role() = 'service_role');
