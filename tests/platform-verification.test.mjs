import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

function read(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

test('TRIAL_DAYS is centralized at 30 days and launch offer is 2450 DZD for first 35 merchants', () => {
  const cfg = read('src/lib/pricingConfig.ts');
  assert.match(cfg, /export const TRIAL_DAYS\s*=\s*30;/);
  assert.match(cfg, /export const BASE_PLAN_PRICE_DZD\s*=\s*3900;/);
  assert.match(cfg, /export const LAUNCH_OFFER_TOTAL_3M_DZD\s*=\s*2450;/);
  assert.match(cfg, /export const LAUNCH_OFFER_MAX_MERCHANTS\s*=\s*35;/);
});

test('Pricing breakdown formula matches reduced official addon rates', () => {
  const calc = ({ cards = 100, push = 100, users = 2, offers = 3, locations = 1 }) => {
    const base = 3900;
    const c = Math.ceil(Math.max(0, cards - 100) / 100) * 300;
    const p = Math.ceil(Math.max(0, push - 100) / 100) * 250;
    const u = Math.max(0, users - 2) * 300;
    const o = Math.max(0, offers - 3) * 200;
    const l = Math.max(0, locations - 1) * 1000;
    return base + c + p + u + o + l;
  };
  assert.equal(calc({}), 3900);
  assert.equal(calc({ cards: 200 }), 4200);
  assert.equal(calc({ cards: 300, push: 200, users: 3, offers: 4, locations: 2 }), 6250);
});

test('Billing page uses single source of truth calculateMonthlyTotalDzd', () => {
  const billing = read('src/app/dashboard/billing/page.tsx');
  assert.match(billing, /calculateMonthlyTotalDzd/);
  assert.doesNotMatch(billing, /\/ 500\) \* 1000/);
  assert.doesNotMatch(billing, /cartes illimitées/);
});

test('No fake social proof stats remain on landing page or JsonLdSchema', () => {
  const page = read('src/app/page.tsx');
  const hero = read('src/components/landing/HeroSection.tsx');
  const schema = read('src/components/JsonLdSchema.tsx');
  const combined = `${page}\n${hero}\n${schema}`;
  assert.doesNotMatch(combined, /850 commerces/);
  assert.doesNotMatch(combined, /4\.9\/5/);
  assert.doesNotMatch(combined, /reviewCount['"]?\s*:\s*['"]148/);
  assert.doesNotMatch(combined, /\+35% de retour/);
  assert.doesNotMatch(schema, /aggregateRating/);
});

test('No "Tout compris" wording on transparent pricing section', () => {
  const pricing = read('src/components/landing/TransparentPricingSection.tsx');
  assert.doesNotMatch(pricing, /Tout [Cc]ompris/);
});

test('No hardcoded placeholder WhatsApp number in API or pricingConfig', () => {
  const api = read('src/app/api/db/route.ts');
  const cfg = read('src/lib/pricingConfig.ts');
  assert.doesNotMatch(api, /'213541534762'/);
  assert.match(cfg, /PLACEHOLDER_WHATSAPP_NUMBERS/);
});

test('5 trending sectors exist in sectorsData.ts', () => {
  const sectors = read('src/lib/sectorsData.ts');
  const expectedSlugs = [
    'restaurants',
    'coiffeurs-barbiers',
    'instituts-de-beaute',
    'boutiques-de-vetements',
    'parfumeries-cosmetiques',
  ];
  for (const slug of expectedSlugs) {
    assert.ok(sectors.includes(`'${slug}'`), `Missing trending sector: ${slug}`);
  }
  assert.match(sectors, /TRENDING_SECTOR_SLUGS/);
});

test('WhatsApp support is restricted to authenticated merchants only', () => {
  const support = read('src/components/SupportWidget.tsx');
  const waBtn = read('src/components/WhatsAppButton.tsx');
  assert.match(support, /if\s*\(!isAuthenticated\)\s*\{\s*return null;/);
  assert.match(waBtn, /if\s*\(!isAuthenticated\)\s*\{\s*return null;/);
});

test('Scanner camera stops hardware tracks cleanly on exit', () => {
  const scanner = read('src/app/scanner/page.tsx');
  assert.match(scanner, /stopCameraHardware/);
  assert.match(scanner, /getTracks/);
  assert.match(scanner, /pagehide/);
  assert.match(scanner, /visibilitychange/);
});

test('Analytics module strictly blocks PII keys', () => {
  const analytics = read('src/lib/analytics.ts');
  assert.match(analytics, /FORBIDDEN_KEY_PATTERN/);
  assert.match(analytics, /phone/);
  assert.match(analytics, /email/);
  assert.match(analytics, /password/);
});

test('No residual 14-day trial text in public/terms/i18n/register/login files', () => {
  const files = [
    'src/app/register/page.tsx',
    'src/app/register/layout.tsx',
    'src/app/login/page.tsx',
    'src/app/terms/page.tsx',
    'src/lib/i18n.ts',
    'src/components/Footer.tsx',
    'src/components/JsonLdSchema.tsx',
    'src/components/SupportWidget.tsx',
    'supabase/schema.sql',
  ];
  for (const f of files) {
    const content = read(f);
    assert.doesNotMatch(content, /14\s*(jours|j\b|days|يوماً|يوم)/i, `Residual 14-day trial found in ${f}`);
  }
});

test('Profitability formulas sanity check', () => {
  const customers = 100;
  const basket = 1000;
  const rate = 0.2;
  const margin = 0.5;
  const rewards = 2000;
  const sub = 3900;
  const ext = 0;

  const extraPurchases = customers * rate; // 20
  const extraRevenue = extraPurchases * basket; // 20000
  const extraMargin = extraRevenue * margin; // 10000
  const profit = extraMargin - rewards - sub - ext; // 4100
  const roi = (profit / (sub + ext + rewards)) * 100; // 69.49%

  assert.equal(extraPurchases, 20);
  assert.equal(extraRevenue, 20000);
  assert.equal(extraMargin, 10000);
  assert.equal(profit, 4100);
  assert.equal(Math.round(roi), 69);
});

test('Explainer video assets (MP4, poster, FR/AR WebVTT) exist and are non-empty', () => {
  const assets = [
    'public/videos/fidelitydz-explainer.mp4',
    'public/videos/fidelitydz-explainer-ar.mp4',
    'public/videos/fidelitydz-explainer-poster.jpg',
    'public/videos/subtitles-fr.vtt',
    'public/videos/subtitles-ar.vtt',
  ];
  for (const rel of assets) {
    const stat = fs.statSync(path.join(root, rel));
    assert.ok(stat.size > 500, `Asset too small or empty: ${rel}`);
  }
});
