<#
.SYNOPSIS
  FidelityDZ — Staging Restore Drill & Verification Script
.DESCRIPTION
  Decrypts an encrypted .dump.gpg backup, restores it into the ISOLATED STAGING database
  (refuses to run against a production URL), and verifies core table row counts.
.EXAMPLE
  .\scripts\test-restore.ps1 -EncryptedDump .\fidelitydz_prod_20261214.dump.gpg -StagingDbUrl $env:STAGING_DB_URL -Passphrase $env:BACKUP_ENCRYPTION_KEY
#>
param(
  [Parameter(Mandatory = $true)][string]$EncryptedDump,
  [Parameter(Mandatory = $true)][string]$StagingDbUrl,
  [Parameter(Mandatory = $true)][string]$Passphrase
)

$ErrorActionPreference = 'Stop'

# Safety guard: NEVER allow restore against production URL
if ($StagingDbUrl -match 'prod|production' -or ($env:PROD_DB_URL -and $StagingDbUrl -eq $env:PROD_DB_URL)) {
  Write-Error "ABORTED: Target DB URL matches production. Restore drills must ONLY run on Staging!"
  exit 1
}

if (-not (Test-Path $EncryptedDump)) {
  Write-Error "Encrypted dump file not found: $EncryptedDump"
  exit 1
}

$tempDump = [System.IO.Path]::Combine([System.IO.Path]::GetTempPath(), "fidelitydz_restore_test_$(Get-Date -Format 'yyyyMMddHHmmss').dump")

try {
  Write-Host "[1/3] Decrypting backup..." -ForegroundColor Cyan
  gpg --batch --yes --decrypt --passphrase $Passphrase --output $tempDump $EncryptedDump
  if ($LASTEXITCODE -ne 0) { throw "GPG decryption failed." }

  Write-Host "[2/3] Restoring into STAGING database..." -ForegroundColor Cyan
  pg_restore --clean --if-exists --no-owner --no-acl --dbname="$StagingDbUrl" $tempDump
  if ($LASTEXITCODE -ne 0) { Write-Warning "pg_restore returned non-zero (check warnings above)." }

  Write-Host "[3/3] Verifying restored row counts..." -ForegroundColor Cyan
  $verifySql = @"
SELECT 'merchants' AS tbl, COUNT(*) FROM merchants
UNION ALL SELECT 'customer_cards', COUNT(*) FROM customer_cards
UNION ALL SELECT 'loyalty_transactions', COUNT(*) FROM loyalty_transactions
UNION ALL SELECT 'personalized_offers', COUNT(*) FROM personalized_offers
UNION ALL SELECT 'subscription_payments', COUNT(*) FROM subscription_payments;
"@
  psql "$StagingDbUrl" -c $verifySql
  Write-Host "Restore drill complete. Point your local/staging app to STAGING_DB_URL to verify UI." -ForegroundColor Green
}
finally {
  if (Test-Path $tempDump) {
    Remove-Item -Force $tempDump
  }
}
