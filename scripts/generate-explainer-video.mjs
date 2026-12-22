// ============================================================================
// FidelityDZ — Générateur Vidéo Explicative HD 60s (11 séquences réelles)
// Utilise Chrome DevTools Protocol (CDP) avec un compte commerçant temporaire
// et des clients temporaires en mémoire (zéro pollution en base de production).
// Capture les vraies interfaces : Accueil, Inscription, Dashboard, Studio Carte,
// Affiche QR Comptoir, Parcours Client Mobile (/join & /card), Scanner Caissier
// (/scanner), Liste Clients & Relances (/dashboard/customers) et Offres.
// ============================================================================

import { execSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:3000';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const CDP_PORT = 9229;
const OUT_DIR = path.join(process.cwd(), 'public', 'videos');
const TMP_DIR = path.join(process.cwd(), 'scratch', 'explainer_v2');

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

// ============================================================================
// Données temporaires réalistes (uniquement interceptées dans ce Chrome isolé)
// ============================================================================
const now = Date.now();
const DAY = 86400000;
const MERCHANT_ID = '11111111-1111-4111-8111-111111111111';
const PROGRAM_ID = '22222222-2222-4222-8222-222222222222';

const TEMP_MERCHANT = {
  id: MERCHANT_ID,
  business_name: 'Café El Atlas',
  slug: 'cafe-el-atlas',
  category: 'Cafés et salons de thé',
  wilaya: '16 - Alger (الجزائر العاصمة)',
  address: '18 Rue Didouche Mourad, Alger Centre',
  phone: '0550123456',
  email: 'contact@cafe-el-atlas.dz',
  cashier_pin: '••••',
  scan_cooldown_minutes: 15,
  plan_tier: 'STARTER',
  max_cards: 100,
  max_locations: 1,
  max_users: 2,
  max_active_offers: 3,
  max_push_per_week: 100,
  push_sent_this_week: 18,
  active_device_ids: 'dev_demo:1700000000000',
  subscription_status: 'TRIAL',
  subscription_ends_at: new Date(now + 28 * DAY).toISOString(),
  created_at: new Date(now - 2 * DAY).toISOString(),
};

const TEMP_PROGRAM = {
  id: PROGRAM_ID,
  merchant_id: MERCHANT_ID,
  program_type: 'STAMPS',
  stamps_required: 9,
  points_per_100dzd: 1,
  reward_title_fr: '10e café ou viennoiserie offert',
  reward_title_ar: 'القهوة العاشرة مجاناً',
  welcome_bonus: 1,
  primary_color: '#059669',
  background_color: '#0F172A',
  reward_tiers: [
    { threshold: 5, title_fr: 'Croissant offert', title_ar: 'كرواسون مجاناً' },
    { threshold: 9, title_fr: '10e café ou viennoiserie offert', title_ar: 'القهوة العاشرة مجاناً' },
  ],
};

const TEMP_CARDS = [
  {
    id: '33333333-3333-4333-8333-333333333301',
    merchant_id: MERCHANT_ID,
    program_id: PROGRAM_ID,
    customer_phone: '0551234567',
    customer_name: 'Amine Benali',
    qr_token: '44444444-4444-4444-8444-444444444401',
    stamps_balance: 8,
    points_balance: 0,
    rewards_available: 0,
    total_visits: 8,
    last_visit_at: new Date(now - 2 * 3600000).toISOString(),
    created_at: new Date(now - 18 * DAY).toISOString(),
  },
  {
    id: '33333333-3333-4333-8333-333333333302',
    merchant_id: MERCHANT_ID,
    program_id: PROGRAM_ID,
    customer_phone: '0662345678',
    customer_name: 'Sarah Khelifi',
    qr_token: '44444444-4444-4444-8444-444444444402',
    stamps_balance: 9,
    points_balance: 0,
    rewards_available: 1,
    total_visits: 12,
    last_visit_at: new Date(now - 1 * DAY).toISOString(),
    created_at: new Date(now - 26 * DAY).toISOString(),
  },
  {
    id: '33333333-3333-4333-8333-333333333303',
    merchant_id: MERCHANT_ID,
    program_id: PROGRAM_ID,
    customer_phone: '0773456789',
    customer_name: 'Karim Mansouri',
    qr_token: '44444444-4444-4444-8444-444444444403',
    stamps_balance: 3,
    points_balance: 0,
    rewards_available: 0,
    total_visits: 3,
    last_visit_at: new Date(now - 38 * DAY).toISOString(),
    created_at: new Date(now - 55 * DAY).toISOString(),
  },
  {
    id: '33333333-3333-4333-8333-333333333304',
    merchant_id: MERCHANT_ID,
    program_id: PROGRAM_ID,
    customer_phone: '0554567890',
    customer_name: 'Lina Haddad',
    qr_token: '44444444-4444-4444-8444-444444444404',
    stamps_balance: 6,
    points_balance: 0,
    rewards_available: 0,
    total_visits: 6,
    last_visit_at: new Date(now - 2 * DAY).toISOString(),
    created_at: new Date(now - 21 * DAY).toISOString(),
  },
  {
    id: '33333333-3333-4333-8333-333333333305',
    merchant_id: MERCHANT_ID,
    program_id: PROGRAM_ID,
    customer_phone: '0665678901',
    customer_name: 'Yacine Boudiaf',
    qr_token: '44444444-4444-4444-8444-444444444405',
    stamps_balance: 4,
    points_balance: 0,
    rewards_available: 0,
    total_visits: 4,
    last_visit_at: new Date(now - 4 * DAY).toISOString(),
    created_at: new Date(now - 14 * DAY).toISOString(),
  },
  {
    id: '33333333-3333-4333-8333-333333333306',
    merchant_id: MERCHANT_ID,
    program_id: PROGRAM_ID,
    customer_phone: '0776789012',
    customer_name: 'Nadia Saidi',
    qr_token: '44444444-4444-4444-8444-444444444406',
    stamps_balance: 2,
    points_balance: 0,
    rewards_available: 0,
    total_visits: 2,
    last_visit_at: new Date(now - 34 * DAY).toISOString(),
    created_at: new Date(now - 45 * DAY).toISOString(),
  },
];

// Transactions réparties sur les 7 derniers jours pour animer le graphique Dashboard
const dayOffsets = [0, 0, 0, 0, 1, 1, 1, 2, 2, 3, 3, 3, 4, 4, 5, 5, 5, 6];
const TEMP_TRANSACTIONS = dayOffsets.map((daysAgo, i) => ({
  id: `55555555-5555-4555-8555-5555555555${String(i + 1).padStart(2, '0')}`,
  card_id: TEMP_CARDS[i % TEMP_CARDS.length].id,
  merchant_id: MERCHANT_ID,
  performed_by: 'Caissier',
  action_type: i === 2 || i === 9 ? 'REDEEM_REWARD' : 'ADD_STAMP',
  delta_value: 1,
  purchase_amount_dzd: i === 2 || i === 9 ? 0 : 350,
  created_at: new Date(now - daysAgo * DAY - i * 1800000).toISOString(),
}));

const TEMP_OFFERS = [
  {
    id: '66666666-6666-4666-8666-666666666601',
    merchant_id: MERCHANT_ID,
    title_fr: 'Pause matin : +1 tampon bonus avant 10h',
    title_ar: 'عرض الصباح: ختم إضافي قبل العاشرة',
    description_fr: 'Valable toute la semaine sur votre café du matin.',
    description_ar: 'صالح طوال الأسبوع على قهوة الصباح.',
    target_segment: 'ALL',
    valid_until: new Date(now + 10 * DAY).toISOString(),
    is_active: true,
    created_at: new Date(now - 2 * DAY).toISOString(),
  },
  {
    id: '66666666-6666-4666-8666-666666666602',
    merchant_id: MERCHANT_ID,
    title_fr: 'On vous revoit bientôt ? Viennoiserie offerte',
    title_ar: 'اشتقنا لزيارتك! كرواسون هدية',
    description_fr: 'Offre dédiée aux clients absents depuis 30 jours.',
    description_ar: 'عرض خاص بالزبائن الغائبين منذ 30 يوماً.',
    target_segment: 'INACTIVE_30D',
    valid_until: new Date(now + 14 * DAY).toISOString(),
    is_active: true,
    created_at: new Date(now - 1 * DAY).toISOString(),
  },
];

// Timeline exacte 60.0 secondes (11 scènes calées sur le script ElevenLabs)
const SCENES = [
  {
    id: '01',
    duration: 5.0,
    mode: 'desktop',
    url: `${BASE_URL}/`,
    badge: '01 • OBJECTIF',
    title: 'Faites revenir vos clients plus souvent',
    sub: 'Carte de fidélité digitale pour commerces algériens — sans application à télécharger',
  },
  {
    id: '02',
    duration: 5.0,
    mode: 'desktop',
    url: `${BASE_URL}/register`,
    badge: '02 • OUVERTURE DE COMPTE',
    title: 'Créez votre compte en quelques minutes',
    sub: 'Parcours guidé en 5 étapes — 30 jours d’essai gratuit sans engagement',
  },
  {
    id: '03',
    duration: 6.0,
    mode: 'desktop',
    url: `${BASE_URL}/dashboard`,
    badge: '03 • TABLEAU DE BORD',
    title: 'Pilotez votre fidélité en un coup d’œil',
    sub: 'Clients inscrits, actifs, revenus, achats sur 7 jours et jauge de quota',
  },
  {
    id: '04',
    duration: 6.0,
    mode: 'desktop',
    url: `${BASE_URL}/dashboard/program`,
    badge: '04 • PERSONNALISATION',
    title: 'Personnalisez votre carte et vos récompenses',
    sub: 'Tampons ou points, logo, couleurs et aperçu en temps réel',
  },
  {
    id: '05',
    duration: 5.0,
    mode: 'desktop',
    url: `${BASE_URL}/dashboard/poster`,
    badge: '05 • AFFICHE QR COMPTOIR',
    title: 'Téléchargez votre affiche QR prête à poser',
    sub: 'Format A4 / comptoir imprimable en 1 clic pour inscrire vos clients',
  },
  {
    id: '06',
    duration: 5.0,
    mode: 'mobile_showcase',
    url: `${BASE_URL}/join/cafe-el-atlas`,
    badge: '06 • CÔTÉ CLIENT : SCAN QR',
    title: 'Le client scanne le QR code au comptoir',
    sub: 'Il saisit uniquement son prénom et son numéro 05/06/07. Aucune application ni mot de passe.',
    bullets: [
      'Appareil photo du téléphone uniquement',
      'Inscription en 5 secondes chrono',
      '1er tampon de bienvenue offert automatiquement',
    ],
  },
  {
    id: '07',
    duration: 5.0,
    mode: 'mobile_showcase',
    url: `${BASE_URL}/card/44444444-4444-4444-8444-444444444401`,
    badge: '07 • CÔTÉ CLIENT : SA CARTE',
    title: 'Sa carte digitale reste toujours dans son téléphone',
    sub: 'Progression claire des tampons, prochaine récompense visible et QR code sécurisé.',
    bullets: [
      'Enregistrable sur l’écran d’accueil en 1 geste',
      'QR code dynamique renouvelé chaque minute',
      'Zéro carte papier perdue ou oubliée',
    ],
  },
  {
    id: '08',
    duration: 6.0,
    mode: 'mobile_showcase',
    url: `${BASE_URL}/scanner`,
    afterLoadJs: `
      const input = document.querySelector('input[type="text"], input[placeholder*="0555"], input[placeholder*="05"]');
      if (input) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
        setter.call(input, '0551234567');
        input.dispatchEvent(new Event('input', { bubbles: true }));
        const form = input.closest('form');
        if (form) form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
      }
    `,
    badge: '08 • CÔTÉ CAISSIER : SCAN & TAMPON',
    title: 'En caisse : scannez et validez en 3 secondes',
    sub: 'Le caissier scanne le QR code ou tape le numéro pour ajouter un tampon ou des points.',
    bullets: [
      'Accès caissier protégé par code PIN séparé',
      'Protection contre les doubles validations',
      'Synchronisation automatique si le réseau coupe',
    ],
  },
  {
    id: '09',
    duration: 5.0,
    mode: 'mobile_showcase',
    url: `${BASE_URL}/card/44444444-4444-4444-8444-444444444402`,
    badge: '09 • RÉCOMPENSE DÉBLOQUÉE',
    title: 'Le client débloque et utilise son cadeau',
    sub: 'Dès le seuil atteint, la récompense s’affiche sur sa carte et le caissier la valide en 1 clic.',
    bullets: [
      'Notification claire « Cadeau prêt »',
      'Validation instantanée en caisse',
      'Le compteur repart pour fidéliser à nouveau',
    ],
  },
  {
    id: '10',
    duration: 6.0,
    mode: 'desktop',
    url: `${BASE_URL}/dashboard/customers`,
    badge: '10 • CLIENTS, VISITES & RELANCES',
    title: 'Suivez chaque client et relancez les absents',
    sub: 'Filtrez vos clients VIP ou inactifs (+30 jours) et téléchargez votre liste à tout moment',
  },
  {
    id: '11',
    duration: 6.0,
    mode: 'desktop',
    url: `${BASE_URL}/dashboard/offers`,
    badge: '11 • OFFRES CIBLÉES • ESSAI 30 JOURS',
    title: 'Lancez FidelityDZ gratuitement pendant 30 jours',
    sub: 'Créez des offres ciblées, faites revenir vos clients • fidelitydz.com',
  },
];

function wrapAtWord(str, maxLen) {
  if (str.length <= maxLen) return [str, ''];
  const idx = str.lastIndexOf(' ', maxLen);
  if (idx <= 0) return [str.slice(0, maxLen), str.slice(maxLen).trim()];
  return [str.slice(0, idx), str.slice(idx + 1).trim()];
}
function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildMockApiResponse(reqUrl) {
  const u = new URL(reqUrl);
  const type = u.searchParams.get('type') || 'init';
  if (type === 'merchant_by_slug') {
    return { found: true, merchant: TEMP_MERCHANT, program: TEMP_PROGRAM };
  }
  if (type === 'card_by_token') {
    const token = (u.searchParams.get('token') || '').split('#t=')[0];
    const card = TEMP_CARDS.find((c) => c.qr_token === token || c.id === token) || TEMP_CARDS[0];
    return { found: true, card, merchant: TEMP_MERCHANT, program: TEMP_PROGRAM, offers: TEMP_OFFERS };
  }
  if (type === 'public_config') {
    return {
      plan_price_dzd: 3900,
      trial_days: 30,
      owner_whatsapp: null,
      owner_instagram: 'https://www.instagram.com/fidelity.dz',
      social_proof: [],
    };
  }
  return {
    connected: true,
    error_details: null,
    keys_configured: true,
    owner_whatsapp: '',
    owner_instagram: 'https://www.instagram.com/fidelity.dz',
    merchants: [TEMP_MERCHANT],
    deleted_merchants: [],
    programs: [TEMP_PROGRAM],
    cards: TEMP_CARDS,
    offers: TEMP_OFFERS,
    deleted_offers: [],
    payments: [],
    transactions: TEMP_TRANSACTIONS,
  };
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.listeners = new Map();
  }
  ready() {
    return new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve, { once: true });
      this.ws.addEventListener('error', reject, { once: true });
      this.ws.addEventListener('message', (ev) => {
        const msg = JSON.parse(String(ev.data));
        if (msg.id && this.pending.has(msg.id)) {
          const { resolve: res, reject: rej } = this.pending.get(msg.id);
          this.pending.delete(msg.id);
          if (msg.error) rej(new Error(msg.error.message));
          else res(msg.result);
        } else if (msg.method && this.listeners.has(msg.method)) {
          for (const fn of this.listeners.get(msg.method)) fn(msg.params);
        }
      });
    });
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  on(method, fn) {
    if (!this.listeners.has(method)) this.listeners.set(method, []);
    this.listeners.get(method).push(fn);
  }
  close() {
    try { this.ws.close(); } catch {}
  }
}

async function waitForCdp(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const targets = await res.json();
        const pageTarget = targets.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (pageTarget) return pageTarget.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('CDP endpoint did not start in time');
}

async function composeDesktopFrame(rawPngPath, scene, outPngPath) {
  const overlaySvg = `
    <svg width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="botGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0F172A" stop-opacity="0"/>
          <stop offset="30%" stop-color="#0F172A" stop-opacity="0.90"/>
          <stop offset="100%" stop-color="#0F172A" stop-opacity="0.97"/>
        </linearGradient>
      </defs>
      <rect x="0" y="512" width="1280" height="208" fill="url(#botGrad)"/>
      <rect x="44" y="544" width="290" height="30" rx="15" fill="#047857"/>
      <text x="60" y="564" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF">${escapeXml(scene.badge)}</text>
      <text x="44" y="622" font-family="Arial, sans-serif" font-size="36" font-weight="bold" fill="#FFFFFF">${escapeXml(scene.title)}</text>
      <text x="44" y="664" font-family="Arial, sans-serif" font-size="21" fill="#CBD5E1">${escapeXml(scene.sub)}</text>
    </svg>`;

  await sharp(rawPngPath)
    .resize(1280, 720, { fit: 'cover', position: 'top' })
    .composite([{ input: Buffer.from(overlaySvg), top: 0, left: 0 }])
    .png({ compressionLevel: 8 })
    .toFile(outPngPath);
}

async function composeMobileShowcaseFrame(rawMobilePngPath, scene, outPngPath) {
  const phoneW = 330;
  const phoneH = 650;
  const resizedPhone = await sharp(rawMobilePngPath)
    .resize(phoneW, phoneH, { fit: 'cover', position: 'top' })
    .png()
    .toBuffer();

  const roundedMask = Buffer.from(
    `<svg width="${phoneW}" height="${phoneH}" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="${phoneW}" height="${phoneH}" rx="28" ry="28" fill="#ffffff"/></svg>`
  );
  const maskedPhone = await sharp(resizedPhone)
    .composite([{ input: roundedMask, blend: 'dest-in' }])
    .png()
    .toBuffer();

  const bulletsSvg = (scene.bullets || [])
    .map(
      (b, idx) => `
      <circle cx="76" cy="${420 + idx * 48}" r="10" fill="#047857"/>
      <text x="76" y="${425 + idx * 48}" font-family="Arial, sans-serif" font-size="13" font-weight="bold" fill="#FFFFFF" text-anchor="middle">✓</text>
      <text x="102" y="${426 + idx * 48}" font-family="Arial, sans-serif" font-size="20" fill="#E2E8F0">${escapeXml(b)}</text>`
    )
    .join('');

  const [titleL1, titleL2] = wrapAtWord(scene.title, 30);
  const [subL1, subL2] = wrapAtWord(scene.sub, 58);

  const bgSvg = `
    <svg width="1280" height="720" xmlns="http://www.w3.org/2000/svg">
      <rect width="1280" height="720" fill="#0F172A"/>
      <rect x="64" y="96" width="320" height="34" rx="17" fill="#047857"/>
      <text x="82" y="118" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#FFFFFF">${escapeXml(scene.badge)}</text>
      <text x="64" y="196" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#FFFFFF">${escapeXml(titleL1)}</text>
      ${
        titleL2
          ? `<text x="64" y="246" font-family="Arial, sans-serif" font-size="40" font-weight="bold" fill="#34D399">${escapeXml(titleL2)}</text>`
          : ''
      }
      <text x="64" y="310" font-family="Arial, sans-serif" font-size="20" fill="#CBD5E1">${escapeXml(subL1)}</text>
      ${
        subL2
          ? `<text x="64" y="340" font-family="Arial, sans-serif" font-size="20" fill="#CBD5E1">${escapeXml(subL2)}</text>`
          : ''
      }
      ${bulletsSvg}
      <text x="64" y="660" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="#34D399">FidelityDZ • fidelitydz.com</text>
      <!-- Cadre smartphone sobre -->
      <rect x="838" y="23" width="${phoneW + 24}" height="${phoneH + 24}" rx="38" fill="#1E293B" stroke="#334155" stroke-width="3"/>
    </svg>`;

  await sharp(Buffer.from(bgSvg))
    .composite([{ input: maskedPhone, left: 850, top: 35 }])
    .png({ compressionLevel: 8 })
    .toFile(outPngPath);
}

async function main() {
  // Mode --recompose : réutilise les raw_*.png déjà capturés sans relancer Chrome
  if (process.argv.includes('--recompose')) {
    for (const scene of SCENES) {
      const rawPath = path.join(TMP_DIR, `raw_${scene.id}.png`);
      const framePath = path.join(TMP_DIR, `frame_${scene.id}.png`);
      if (scene.mode === 'mobile_showcase') {
        await composeMobileShowcaseFrame(rawPath, scene, framePath);
      } else {
        await composeDesktopFrame(rawPath, scene, framePath);
      }
    }
    await sharp(path.join(TMP_DIR, 'frame_03.png'))
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(path.join(OUT_DIR, 'fidelitydz-explainer-poster.jpg'));
    const concatLines = SCENES.map(
      (s) => `file '${path.join(TMP_DIR, `frame_${s.id}.png`).replace(/\\/g, '/')}'\nduration ${s.duration.toFixed(1)}`
    );
    concatLines.push(`file '${path.join(TMP_DIR, 'frame_11.png').replace(/\\/g, '/')}'`);
    const concatPath = path.join(TMP_DIR, 'concat.txt');
    fs.writeFileSync(concatPath, concatLines.join('\n'), 'utf8');
    const outMp4 = path.join(OUT_DIR, 'fidelitydz-explainer.mp4');
    execSync(
      `ffmpeg -y -loglevel error -f concat -safe 0 -i "${concatPath}" -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=44100 -vf "fps=24,format=yuv420p" -t 60.0 -c:v libx264 -preset medium -crf 27 -c:a aac -b:a 48k -movflags +faststart "${outMp4}"`,
      { stdio: 'inherit' }
    );
    console.log(`RECOMPOSED: ${outMp4} (${Math.round(fs.statSync(outMp4).size / 1024)} KB)`);
    return;
  }

  const profileDir = path.join(TMP_DIR, 'chrome_profile');
  fs.rmSync(profileDir, { recursive: true, force: true });
  fs.mkdirSync(profileDir, { recursive: true });

  const chromeProc = spawn(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${profileDir}`,
      '--window-size=1280,720',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    const wsUrl = await waitForCdp(CDP_PORT);
    const cdp = new CdpClient(wsUrl);
    await cdp.ready();

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Fetch.enable', {
      patterns: [{ urlPattern: `${BASE_URL}/api/db*`, requestStage: 'Request' }],
    });

    cdp.on('Fetch.requestPaused', async (params) => {
      try {
        const mockData = buildMockApiResponse(params.request.url);
        const bodyBase64 = Buffer.from(JSON.stringify(mockData), 'utf8').toString('base64');
        await cdp.send('Fetch.fulfillRequest', {
          requestId: params.requestId,
          responseCode: 200,
          responseHeaders: [
            { name: 'Content-Type', value: 'application/json; charset=utf-8' },
            { name: 'Cache-Control', value: 'no-store' },
          ],
          body: bodyBase64,
        });
      } catch {
        try {
          await cdp.send('Fetch.continueRequest', { requestId: params.requestId });
        } catch {}
      }
    });

    // 1. Ouvrir l'origine pour initialiser le session localStorage du commerçant temporaire
    await cdp.send('Page.navigate', { url: `${BASE_URL}/` });
    await new Promise((r) => setTimeout(r, 1500));
    await cdp.send('Runtime.evaluate', {
      expression: `
        localStorage.setItem('fidelitydz_lang', 'fr');
        localStorage.setItem('fidelitydz_cookie_consent', 'accepted');
        localStorage.setItem('fidelitydz_current_store_id', '${MERCHANT_ID}');
        localStorage.setItem('fidelitydz_store_ttl', '${Date.now() + 6 * 3600000}');
        localStorage.setItem('fidelitydz_session_role', 'MANAGER');
        localStorage.setItem('fidelitydz_device_id', 'dev_demo');
      `,
    });

    for (const scene of SCENES) {
      const isMobile = scene.mode === 'mobile_showcase';
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: isMobile ? 390 : 1280,
        height: isMobile ? 768 : 720,
        deviceScaleFactor: 1,
        mobile: isMobile,
      });

      console.log(`Capturing ${scene.id} (${scene.mode}): ${scene.url}`);
      await cdp.send('Page.navigate', { url: scene.url });
      await new Promise((r) => setTimeout(r, 2400));

      if (scene.afterLoadJs) {
        await cdp.send('Runtime.evaluate', { expression: scene.afterLoadJs });
        await new Promise((r) => setTimeout(r, 1200));
      }

      const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
      const rawPath = path.join(TMP_DIR, `raw_${scene.id}.png`);
      fs.writeFileSync(rawPath, Buffer.from(shot.data, 'base64'));

      const framePath = path.join(TMP_DIR, `frame_${scene.id}.png`);
      if (isMobile) {
        await composeMobileShowcaseFrame(rawPath, scene, framePath);
      } else {
        await composeDesktopFrame(rawPath, scene, framePath);
      }
    }

    cdp.close();

const AUDIO_FR = process.env.AUDIO_FR || '';
const AUDIO_AR = process.env.AUDIO_AR || '';
const DURATIONS_FR = [11.0, 4.5, 7.0, 10.5, 5.0, 6.0, 7.0, 6.5, 6.0, 7.0, 6.1];
const DURATIONS_AR = [11.0, 4.5, 7.0, 10.0, 4.5, 5.5, 6.5, 6.0, 6.5, 7.0, 6.5];

function renderVideoVariant(durations, audioPath, outFile) {
  const totalDur = durations.reduce((acc, d) => acc + d, 0);
  const concatLines = SCENES.map(
    (s, idx) =>
      `file '${path.join(TMP_DIR, `frame_${s.id}.png`).replace(/\\/g, '/')}'\nduration ${durations[idx].toFixed(2)}`
  );
  concatLines.push(`file '${path.join(TMP_DIR, 'frame_11.png').replace(/\\/g, '/')}'`);
  const concatPath = path.join(TMP_DIR, `concat_${path.basename(outFile, '.mp4')}.txt`);
  fs.writeFileSync(concatPath, concatLines.join('\n'), 'utf8');

  const cmd = audioPath
    ? `ffmpeg -y -loglevel error -f concat -safe 0 -i "${concatPath}" -i "${audioPath}" -vf "fps=24,format=yuv420p" -af "loudnorm=I=-16:TP=-1.5:LRA=11" -t ${totalDur.toFixed(2)} -c:v libx264 -preset medium -crf 27 -c:a aac -b:a 96k -movflags +faststart "${outFile}"`
    : `ffmpeg -y -loglevel error -f concat -safe 0 -i "${concatPath}" -f lavfi -i anullsrc=channel_layout=stereo:sample_rate=44100 -vf "fps=24,format=yuv420p" -t ${totalDur.toFixed(2)} -c:v libx264 -preset medium -crf 27 -c:a aac -b:a 48k -movflags +faststart "${outFile}"`;

  execSync(cmd, { stdio: 'inherit' });
  const stat = fs.statSync(outFile);
  console.log(`SUCCESS: ${outFile} (${Math.round(stat.size / 1024)} KB, ${totalDur.toFixed(1)}s)`);
}

    // Image de couverture personnalisée (tableau de bord réel)
    await sharp(path.join(TMP_DIR, 'frame_03.png'))
      .jpeg({ quality: 84, mozjpeg: true })
      .toFile(path.join(OUT_DIR, 'fidelitydz-explainer-poster.jpg'));

    // Rendu FR (et AR/Darja si AUDIO_AR fourni)
    renderVideoVariant(DURATIONS_FR, AUDIO_FR, path.join(OUT_DIR, 'fidelitydz-explainer.mp4'));
    if (AUDIO_AR) {
      renderVideoVariant(DURATIONS_AR, AUDIO_AR, path.join(OUT_DIR, 'fidelitydz-explainer-ar.mp4'));
    }
  } finally {
    try { chromeProc.kill(); } catch {}
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
