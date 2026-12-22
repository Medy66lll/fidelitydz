'use client';

import { soundFX } from '@/lib/sound';
import { getPublicOrigin } from '@/lib/url';
import { getContrastTextColor } from '@/lib/pricingConfig';

import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { db } from '@/lib/db';
import { CustomerCard, Merchant, LoyaltyProgram, PersonalizedOffer, RewardTier } from '@/lib/types';
import { useLanguage } from '@/context/LanguageContext';
import LanguageToggle from '@/components/LanguageToggle';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import confetti from 'canvas-confetti';
import {
  QrCode,
  Gift,
  Check,
  Trophy,
  Wallet,
  Download,
  Clock,
  X,
  RefreshCw,
  Maximize2,
  MapPin,
  ExternalLink,
  Star,
  Bell,
  BellRing,
  Sparkles,
  Facebook,
  Instagram,
  Music,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';

export default function CustomerCardPage() {
  const params = useParams();
  const { t, language } = useLanguage();
  const isAr = language === 'ar';

  const rawToken = params?.qrToken;
  const qrToken = decodeURIComponent(Array.isArray(rawToken) ? rawToken[0] : rawToken || '').trim();

  const [card, setCard] = useState<CustomerCard | null>(null);
  const [merchant, setMerchant] = useState<Merchant | null>(null);
  const [program, setProgram] = useState<LoyaltyProgram | null>(null);
  const [offers, setOffers] = useState<PersonalizedOffer[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Apple / Google Wallet Pass & Kiosk Mode
  const [walletModalOpen, setWalletModalOpen] = useState(false);
  const [appleWalletFullscreen, setAppleWalletFullscreen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalledPwa, setIsInstalledPwa] = useState(false);
  const [isIosDevice, setIsIosDevice] = useState(false);
  const [installGuideOpen, setInstallGuideOpen] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [downloadingPass, setDownloadingPass] = useState(false);
  const [googleReviewClaimed, setGoogleReviewClaimed] = useState(false);
  const [notifPermission, setNotifPermission] = useState<string>('default');
  const [livePushOffer, setLivePushOffer] = useState<PersonalizedOffer | null>(null);
  const [selectedTierThreshold, setSelectedTierThreshold] = useState<number | null>(null);

  // QR Code Dynamique Anti-Capture (renouvelé chaque minute)
  const [currentMinuteEpoch, setCurrentMinuteEpoch] = useState<number>(() => Math.floor(Date.now() / 60000));
  const [secondsUntilRotate, setSecondsUntilRotate] = useState<number>(() => 60 - (Math.floor(Date.now() / 1000) % 60));

  useEffect(() => {
    const timer = setInterval(() => {
      const nowSec = Math.floor(Date.now() / 1000);
      const nowMin = Math.floor(nowSec / 60);
      setCurrentMinuteEpoch(nowMin);
      setSecondsUntilRotate(60 - (nowSec % 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dynamicQrValue = card ? `${card.qr_token}#t=${currentMinuteEpoch}` : '';

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setNotifPermission(Notification.permission);
    }
    if (typeof window !== 'undefined') {
      const standalone =
        window.matchMedia?.('(display-mode: standalone)').matches ||
        (window.navigator as any)?.standalone === true;
      setIsInstalledPwa(Boolean(standalone));
      setIsIosDevice(/iphone|ipad|ipod/i.test(window.navigator.userAgent || ''));
    }
  }, []);

  const handleInstallHomeScreen = async () => {
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice?.outcome === 'accepted') {
          setIsInstalledPwa(true);
          setDeferredPrompt(null);
          return;
        }
      } catch {}
    }
    setInstallGuideOpen(true);
  };

  const handleCopyCardLink = async () => {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    } catch {}
  };

  // Calcul exhaustif de tous les paliers de récompense (intermédiaires + final) - Toujours au niveau racine des hooks
  const allRewardTiers: RewardTier[] = React.useMemo(() => {
    if (!program) return [];
    const tiers: RewardTier[] = Array.isArray(program.reward_tiers) ? [...program.reward_tiers] : [];
    if (program.program_type === 'STAMPS') {
      const stampsReq = Math.max(1, Number(program.stamps_required || 10));
      const hasFinal = tiers.some((t) => Number(t.threshold) === stampsReq);
      if (!hasFinal && stampsReq > 0) {
        tiers.push({
          threshold: stampsReq,
          title_fr: program.reward_title_fr || 'Récompense Finale',
          title_ar: program.reward_title_ar || 'الهدية الكبرى',
        });
      }
    } else {
      if (tiers.length === 0) {
        tiers.push(
          { threshold: 50, title_fr: 'Boisson ou Remise Offerte', title_ar: 'مشروب أو تخفيض هدية' },
          { threshold: 100, title_fr: program.reward_title_fr || 'Cadeau Fidélité', title_ar: program.reward_title_ar || 'هدية الولاء' }
        );
      }
    }
    return tiers.sort((a, b) => Number(a.threshold) - Number(b.threshold));
  }, [program]);

  const tierMap = React.useMemo(() => {
    const map = new Map<number, RewardTier>();
    allRewardTiers.forEach((t) => map.set(Number(t.threshold), t));
    return map;
  }, [allRewardTiers]);

  const nextUpcomingReward = React.useMemo(() => {
    if (!card || !program) return null;
    const currentVal = program.program_type === 'STAMPS' ? Number(card.stamps_balance || 0) : Number(card.points_balance || 0);
    return allRewardTiers.find((t) => currentVal < Number(t.threshold)) || null;
  }, [allRewardTiers, card, program]);

  const maxPointsScale = React.useMemo(() => {
    if (!program) return 100;
    const thresholds = allRewardTiers.map((t) => Number(t.threshold));
    return Math.max(100, ...thresholds);
  }, [allRewardTiers, program]);

  const triggerPhoneNotification = (title: string, body: string, tag: string) => {
    const iconUrl = `/api/icon?token=${encodeURIComponent(qrToken)}`;
    soundFX.playReward();
    if (typeof window === 'undefined' || !('Notification' in window) || Notification.permission !== 'granted') return;
    const options: any = {
      body,
      icon: iconUrl,
      badge: iconUrl,
      vibrate: [200, 100, 200, 100, 200],
      tag,
    };
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready
        .then((reg) => reg.showNotification(title, options))
        .catch(() => {
          try {
            new Notification(title, options);
          } catch {}
        });
    } else {
      try {
        new Notification(title, options);
      } catch {}
    }
  };

  const handleRequestNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      alert(
        isAr
          ? 'المتصفح لا يدعم الإشعارات'
          : 'Sur iPhone, ajoutez d’abord la carte « Sur l’écran d’accueil » puis activez les alertes.'
      );
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setNotifPermission(perm);
      if (perm === 'granted') {
        localStorage.setItem('fidelitydz_notifications_enabled', 'true');
        triggerPhoneNotification(
          `🔔 ${merchant?.business_name || 'Club Fidélité'}`,
          isAr ? 'تم تفعيل إشعارات العروض بنجاح!' : 'Alertes activées ! Vous recevrez nos offres en direct.',
          'welcome-' + Date.now()
        );
      }
    } catch {}
  };

  const hiddenQrRef = useRef<HTMLDivElement>(null);

  const loadCardLive = async (showSpinner = false) => {
    if (!qrToken) {
      setLoading(false);
      setNotFound(true);
      return;
    }
    if (showSpinner) setLoading(true);

    const res = await db.fetchCardByTokenAsync(qrToken);
    if (res.card && res.merchant && res.program) {
      setCard(res.card);
      setMerchant(res.merchant);
      setProgram(res.program);
      setOffers(res.offers || []);
      setNotFound(false);
      setLoading(false);

      if (typeof window !== 'undefined') {
        localStorage.setItem('fidelitydz_recent_pass_id', res.card.id);
        const claimed =
          Boolean(res.card.google_review_claimed) ||
          localStorage.getItem(`fidelitydz_gr_claimed_${res.card.id}`) === 'true';
        setGoogleReviewClaimed(claimed);

        if (Array.isArray(res.offers) && res.offers.length > 0) {
          res.offers.forEach((off: PersonalizedOffer) => {
            if (!off.is_active) return;
            const stamp = off.updated_at || off.created_at || off.id;
            const storageKey = `fidelitydz_offer_seen_${off.id}`;
            const prevStamp = localStorage.getItem(storageKey);
            if (prevStamp !== stamp) {
              localStorage.setItem(storageKey, stamp);
              setLivePushOffer(off);
              triggerPhoneNotification(
                `📢 ${res.merchant?.business_name} : Nouvelle Offre !`,
                isAr && off.title_ar ? off.title_ar : off.title_fr,
                `offer-${off.id}-${stamp}`
              );
            }
          });
        }
      }

      if (
        showSpinner &&
        !res.card.is_pending_merchant_subscription &&
        (res.card.rewards_available > 0 || res.card.stamps_balance >= res.program.stamps_required)
      ) {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.6 },
        });
      }
    } else {
      setLoading(false);
      setNotFound(true);
    }
  };

  useEffect(() => {
    loadCardLive(true);
    const interval = setInterval(() => {
      loadCardLive(false);
    }, 5000);
    const handleResume = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        loadCardLive(false);
      }
    };
    window.addEventListener('focus', handleResume);
    document.addEventListener('visibilitychange', handleResume);
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleResume);
      document.removeEventListener('visibilitychange', handleResume);
    };
  }, [qrToken]);

  useEffect(() => {
    if (typeof document === 'undefined' || !card || !merchant) return;
    let link: HTMLLinkElement | null = document.querySelector("link[rel='manifest']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'manifest';
      document.head.appendChild(link);
    }
    const brandVer = encodeURIComponent(
      `${merchant.business_name}|${program?.primary_color || ''}|${program?.background_color || ''}|${(merchant.logo_url || '').length}`
    );
    const iconUrl = `/api/icon?token=${encodeURIComponent(card.qr_token)}&v=${brandVer}`;
    link.href = `/api/manifest?token=${encodeURIComponent(card.qr_token)}&name=${encodeURIComponent(merchant.business_name)}&v=${brandVer}`;
    document.title = merchant.business_name;
    document.querySelectorAll("link[rel='apple-touch-icon'], link[rel='icon']").forEach((el) => el.remove());
    const appleLink = document.createElement('link');
    appleLink.rel = 'apple-touch-icon';
    appleLink.href = iconUrl;
    document.head.appendChild(appleLink);

    const setMeta = (name: string, content: string) => {
      let m = document.querySelector(`meta[name='${name}']`) as HTMLMetaElement | null;
      if (!m) {
        m = document.createElement('meta');
        m.name = name;
        document.head.appendChild(m);
      }
      m.content = content;
    };
    setMeta('apple-mobile-web-app-capable', 'yes');
    setMeta('apple-mobile-web-app-status-bar-style', 'black-translucent');
    setMeta('apple-mobile-web-app-title', merchant.business_name);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const handleAppInstalled = () => {
      setIsInstalledPwa(true);
      setDeferredPrompt(null);
      setInstallGuideOpen(false);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, [card, merchant]);

  const handleClaimGoogleReview = () => {
    if (!card || !merchant || googleReviewClaimed) return;
    const mapsLink =
      merchant.social_maps ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(merchant.business_name + ' ' + merchant.wilaya)}`;
    window.open(mapsLink, '_blank');

    const bonus = Number(merchant.google_review_reward_bonus || 1);
    const updatedCard = { ...card };
    if (program?.program_type === 'STAMPS') {
      updatedCard.stamps_balance += bonus;
      const req = program.stamps_required || 10;
      if (updatedCard.stamps_balance >= req) {
        updatedCard.rewards_available =
          (updatedCard.rewards_available || 0) + Math.floor(updatedCard.stamps_balance / req);
        updatedCard.stamps_balance = updatedCard.stamps_balance % req;
      }
    } else {
      updatedCard.points_balance += bonus * 10;
    }
    updatedCard.last_visit_at = new Date().toISOString();
    updatedCard.google_review_claimed = true;
    db.saveCard(updatedCard, {
      id: `tx-gr-${card.id}`,
      card_id: card.id,
      merchant_id: merchant.id,
      performed_by: 'Client (Google Maps)',
      action_type: 'GOOGLE_REVIEW_BONUS',
      delta_value: program?.program_type === 'STAMPS' ? bonus : bonus * 10,
      purchase_amount_dzd: 0,
      created_at: new Date().toISOString(),
    });
    setCard(updatedCard);
    setGoogleReviewClaimed(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`fidelitydz_gr_claimed_${card.id}`, 'true');
    }
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const handleSaveAppleWalletPass = async () => {
    if (!card || !merchant || !program) return;
    setDownloadingPass(true);

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 750;
      canvas.height = 1180;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = program.background_color || '#0F172A';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = program.primary_color || '#10B981';
      ctx.fillRect(0, 0, canvas.width, 32);

      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('CARTE DE FIDÉLITÉ DIGITALE • FIDELITYDZ', 50, 90);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 44px sans-serif';
      ctx.fillText(merchant.business_name, 50, 148);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '24px sans-serif';
      ctx.fillText(`${merchant.wilaya} • ${merchant.category}`, 50, 188);

      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(50, 222);
      ctx.lineTo(700, 222);
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText('MEMBRE FIDÉLITÉ', 50, 270);
      ctx.fillText('SOLDE', 480, 270);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 34px sans-serif';
      ctx.fillText(card.customer_name, 50, 315);

      ctx.fillStyle = '#10B981';
      ctx.font = 'bold 36px sans-serif';
      ctx.fillText(
        program.program_type === 'STAMPS'
          ? `${card.stamps_balance} / ${program.stamps_required} Tampons`
          : `${card.points_balance} Points`,
        480,
        315
      );

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '24px monospace';
      ctx.fillText(`N° : ${card.customer_phone}`, 50, 355);

      ctx.fillStyle = '#1E293B';
      ctx.fillRect(50, 395, 650, 95);
      ctx.fillStyle = '#F59E0B';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText('🎁 RÉCOMPENSE :', 75, 435);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText(program.reward_title_fr, 75, 472);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(155, 530, 440, 470);

      const qrCanvas = hiddenQrRef.current?.querySelector('canvas');
      if (qrCanvas) {
        ctx.drawImage(qrCanvas, 195, 555, 360, 360);
      }

      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(card.customer_phone, 375, 955);
      ctx.fillStyle = '#059669';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('Présentez ce QR Code en caisse', 375, 985);

      const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (blob && typeof navigator !== 'undefined' && (navigator as any).canShare) {
        const file = new File([blob], `Pass_Fidelite_${merchant.slug}.png`, { type: 'image/png' });
        if ((navigator as any).canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `Pass Fidélité ${merchant.business_name}`,
            text: `Ma carte de fidélité ${merchant.business_name}`,
          });
          setDownloadingPass(false);
          return;
        }
      }

      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `Carte_Fidelite_${merchant.slug}_${card.customer_phone}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (e) {
      console.warn('Wallet pass generation warning:', e);
    }
    setDownloadingPass(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto"></div>
          <p className="text-sm text-slate-400">Chargement de votre carte de fidélité...</p>
        </div>
      </div>
    );
  }

  if (notFound || !card || !merchant || !program) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
            <QrCode className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-extrabold">Retrouver votre Carte de Fidélité</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Scannez le QR code du commerce ou cliquez sur Réessayer pour charger vos tampons avec votre numéro{' '}
            <strong>05 / 06 / 07</strong>.
          </p>
          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={() => loadCardLive(true)}
              className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Réessayer le chargement</span>
            </button>
            <Link
              href="/"
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs block"
            >
              Retour à l&apos;accueil FidelityDZ
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const isMerchantExpired =
    Boolean(card.is_pending_merchant_subscription) ||
    merchant.subscription_status === 'EXPIRED' ||
    (merchant.subscription_ends_at ? new Date(merchant.subscription_ends_at).getTime() < Date.now() : false);

  const isRewardReady =
    !isMerchantExpired && (card.rewards_available > 0 || card.stamps_balance >= program.stamps_required);

  if (card.is_blocked_by_quota) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-4">
        <div className="max-w-md w-full bg-slate-900 border-2 border-amber-500/60 rounded-3xl p-6 text-center space-y-4 shadow-2xl">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto">
            <Clock className="w-8 h-8 animate-pulse" />
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black uppercase">
            Carte Enregistrée en File d&apos;Attente
          </span>
          <h2 className="text-xl font-extrabold">
            Bienvenue chez {merchant.business_name}, {card.customer_name} !
          </h2>
          <p className="text-xs text-slate-300 leading-relaxed">
            Votre numéro <strong className="font-mono text-white">{card.customer_phone}</strong> et votre 1er tampon de
            bienvenue sont bien réservés ! Le commerce a temporairement atteint son quota de cartes actives : votre
            carte se débloquera <strong>automatiquement</strong> dès que le gérant aura étendu sa capacité.
          </p>
          <button
            type="button"
            onClick={() => loadCardLive(true)}
            className="w-full py-3 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Vérifier si ma carte est débloquée</span>
          </button>
        </div>
      </div>
    );
  }

  // MODE PLEIN ÉCRAN STYLE APPLE WALLET
  if (appleWalletFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-black text-white flex flex-col justify-between p-4 overflow-y-auto">
        <div className="max-w-sm mx-auto w-full flex items-center justify-between py-2">
          <span className="text-xs font-black uppercase tracking-widest text-emerald-400 flex items-center gap-1.5">
            <Maximize2 className="w-4 h-4" />
            <span>Mode Carte Plein Écran (Caisse)</span>
          </span>
          <button
            type="button"
            onClick={() => setAppleWalletFullscreen(false)}
            className="px-3 py-1.5 rounded-full bg-white/15 text-xs font-bold"
          >
            Fermer ✕
          </button>
        </div>
        <div
          className="max-w-sm mx-auto w-full rounded-[2rem] p-6 shadow-2xl border-2 border-emerald-500/50 space-y-5 my-auto"
          style={{
            backgroundColor: program.background_color || '#0F172A',
            color: getContrastTextColor(program.background_color || '#0F172A'),
          }}
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div className="flex items-center gap-3">
              {merchant.logo_url && (
                <img src={merchant.logo_url} alt="Logo" className="w-10 h-10 rounded-xl object-cover bg-white" />
              )}
              <div>
                <p className="text-[10px] font-black uppercase text-emerald-400">FidelityDZ Pass</p>
                <h2 className="text-xl font-black">{merchant.business_name}</h2>
                <p className="text-xs text-slate-300">
                  {card.customer_name} • <span dir="ltr">{card.customer_phone}</span>
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-emerald-400">
                {card.stamps_balance}/{program.stamps_required}
              </div>
              <span className="text-[10px] text-slate-400 uppercase">Tampons</span>
            </div>
          </div>
          <div dir="ltr" className="bg-white rounded-3xl p-6 text-slate-950 flex flex-col items-center shadow-2xl">
            <QRCodeSVG value={dynamicQrValue || card.qr_token} size={200} level="H" includeMargin={false} />
            <p dir="ltr" className="mt-3 font-mono font-black text-base tracking-wider">{card.customer_phone}</p>
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isAr ? `رمز ديناميكي مباشر (${secondsUntilRotate}ث)` : `QR Dynamique Anti-Capture (${secondsUntilRotate}s)`}</span>
            </div>
          </div>
          <div className="text-center text-xs text-amber-300 font-bold">
            🎁 Récompense : {isAr ? program.reward_title_ar : program.reward_title_fr}
          </div>
        </div>
        <div className="max-w-sm mx-auto w-full pb-4">
          <button
            type="button"
            onClick={handleSaveAppleWalletPass}
            className="w-full py-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Enregistrer la Carte (Image)</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-10 font-sans selection:bg-emerald-500/30">
      <div ref={hiddenQrRef} className="hidden" aria-hidden="true">
        <QRCodeCanvas value={card.qr_token} size={360} level="H" includeMargin={false} />
      </div>

      {walletModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <h3 className="font-extrabold">Carte Mobile</h3>
              <button
                type="button"
                aria-label={isAr ? 'إغلاق النافذة' : 'Fermer la fenêtre'}
                onClick={() => setWalletModalOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <button
                onClick={() => {
                  setWalletModalOpen(false);
                  setAppleWalletFullscreen(true);
                }}
                className="w-full p-4 rounded-2xl bg-emerald-500 text-slate-950 font-bold text-left flex items-center gap-3"
              >
                <Maximize2 className="w-6 h-6" />
                <div>
                  <div className="text-sm">Plein Écran (Caisse)</div>
                  <div className="text-[11px] opacity-80">Affiche le Pass pour le scan</div>
                </div>
              </button>
              <button
                onClick={handleSaveAppleWalletPass}
                className="w-full p-4 rounded-2xl bg-slate-800 text-white font-bold text-left flex items-center gap-3"
              >
                <Download className="w-6 h-6 text-emerald-400" />
                <div>
                  <div className="text-sm">Enregistrer l&apos;image</div>
                  <div className="text-[11px] text-slate-400">Sauvegarde dans vos Photos</div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {livePushOffer && (
        <div className="fixed top-3 inset-x-3 z-50 max-w-md mx-auto bg-slate-900/95 backdrop-blur-md border border-emerald-500/50 rounded-2xl p-4 shadow-2xl flex gap-3 animate-bounce-in">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
            <BellRing className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-black text-white">
              {isAr && livePushOffer.title_ar ? livePushOffer.title_ar : livePushOffer.title_fr}
            </h3>
            <p className="text-[11px] text-slate-300 line-clamp-1">
              {isAr && livePushOffer.description_ar ? livePushOffer.description_ar : livePushOffer.description_fr}
            </p>
          </div>
          <button
            type="button"
            aria-label={isAr ? 'إغلاق الإشعار' : 'Fermer la notification'}
            onClick={() => setLivePushOffer(null)}
            className="text-slate-400 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* HEADER COMPACT */}
      <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-xl border-b border-white/5 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            {merchant.logo_url ? (
              <img
                src={merchant.logo_url}
                alt="Logo"
                className="w-10 h-10 rounded-full border border-slate-800 object-cover bg-white"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-black">
                {merchant.business_name[0]}
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-bold text-sm text-white truncate max-w-[140px]">{merchant.business_name}</span>
              <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> VIP CLUB
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={
                notifPermission === 'granted'
                  ? isAr
                    ? 'الإشعارات مفعّلة'
                    : 'Notifications activées'
                  : isAr
                  ? 'تفعيل الإشعارات'
                  : 'Activer les notifications'
              }
              onClick={notifPermission !== 'granted' ? handleRequestNotifications : undefined}
              className={`p-2 rounded-full ${
                notifPermission === 'granted' ? 'text-emerald-400' : 'bg-amber-500/20 text-amber-400 animate-pulse'
              }`}
            >
              {notifPermission === 'granted' ? <BellRing className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
            </button>
            <button onClick={() => loadCardLive(false)} className="p-2 text-slate-300">
              <RefreshCw className="w-4 h-4" />
            </button>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto w-full px-4 pt-6 space-y-6">
        {/* BANNIÈRE SI LES NOUVEAUX PASSAGES SONT EN ATTENTE DE VALIDATION COMMERÇANT */}
        {isMerchantExpired && (
          <div className="bg-amber-500/15 border border-amber-500/40 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-200">
            <Clock className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-extrabold text-amber-300">
                {isAr
                  ? '⏳ نقاطك مسجلة في قائمة الانتظار'
                  : '⏳ Carte & Tampons enregistrés en file d’attente'}
              </p>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                {isAr
                  ? 'تم حفظ بطاقتك وأختامك بنجاح! سيتم تفعيلها تلقائياً فور تحديث المتجر لاشتراكه.'
                  : 'Votre carte et vos passages sont bien sauvegardés ! Ils seront validés automatiquement dès la mise à jour du programme par le commerce.'}
              </p>
            </div>
          </div>
        )}

        {/* LA CARTE DIGITALE (HERO) */}
        <div
          className="relative rounded-[2rem] p-6 shadow-2xl overflow-hidden fdz-card-elevated border border-white/10"
          style={{
            backgroundColor: program.background_color || '#0B0F17',
            color: getContrastTextColor(program.background_color || '#0B0F17'),
          }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-amber-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none"></div>

          <div className="flex justify-between items-start mb-6 relative z-10">
            <div>
              <h2 className="text-xl font-black text-white">{card.customer_name}</h2>
              <p dir="ltr" className="text-xs font-mono text-slate-300 opacity-80">{card.customer_phone}</p>
            </div>
            {isMerchantExpired ? (
              <div className="bg-amber-500/20 border border-amber-400/50 text-amber-300 px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1">
                <Clock className="w-3 h-3" /> {isAr ? 'قيد التفعيل' : 'En attente'}
              </div>
            ) : (
              isRewardReady && (
                <div className="bg-amber-500 text-slate-900 px-3 py-1 rounded-full text-[10px] font-black uppercase flex items-center gap-1 animate-pulse shadow-[0_0_15px_rgba(245,158,11,0.5)]">
                  <Gift className="w-3 h-3" /> {isAr ? 'هدية جاهزة' : 'Cadeau Prêt'}
                </div>
              )
            )}
          </div>

          {/* BANNIÈRE DYNAMIQUE : PROCHAIN CADEAU À GAGNER */}
          {nextUpcomingReward ? (
            <div className="relative z-10 mb-4 bg-gradient-to-r from-amber-500/25 via-emerald-500/20 to-amber-500/25 border border-amber-400/50 rounded-2xl p-3.5 shadow-lg flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center flex-shrink-0 font-black shadow-md shadow-amber-400/30">
                  <Gift className="w-4 h-4 animate-bounce" />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-wider text-amber-300 truncate">
                    {program.program_type === 'STAMPS'
                      ? isAr
                        ? `🎁 الهدية القادمة (الختم ${nextUpcomingReward.threshold}) :`
                        : `🎁 Prochain Cadeau (Tampon ${nextUpcomingReward.threshold}) :`
                      : isAr
                      ? `🎁 الهدية القادمة (${nextUpcomingReward.threshold} نقطة) :`
                      : `🎁 Prochain Cadeau (${nextUpcomingReward.threshold} pts) :`}
                  </p>
                  <p className="text-xs font-black text-white truncate">
                    {isAr && nextUpcomingReward.title_ar ? nextUpcomingReward.title_ar : nextUpcomingReward.title_fr}
                  </p>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="inline-block px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 font-black text-[10px] shadow-sm tracking-tight">
                  {program.program_type === 'STAMPS'
                    ? isAr
                      ? `باقي ${nextUpcomingReward.threshold - card.stamps_balance} !`
                      : `Plus que ${nextUpcomingReward.threshold - card.stamps_balance} !`
                    : isAr
                    ? `باقي ${nextUpcomingReward.threshold - card.points_balance} pt !`
                    : `Plus que ${nextUpcomingReward.threshold - card.points_balance} pts !`}
                </span>
              </div>
            </div>
          ) : (
            <div className="relative z-10 mb-4 bg-emerald-500/25 border border-emerald-400/50 rounded-2xl p-3.5 shadow-lg flex items-center gap-2.5 text-xs text-emerald-200">
              <Trophy className="w-5 h-5 text-amber-300 flex-shrink-0 animate-pulse" />
              <span className="font-extrabold leading-snug">
                {isAr
                  ? '🎉 مبروك ! لقد فتحت جميع الهدايا. قدّم بطاقتك في الصندوق لاستلامها !'
                  : '🎉 Félicitations ! Vous avez débloqué tous les cadeaux. Réclamez-les en caisse !'}
              </span>
            </div>
          )}

          {/* SECTION PROGRESSION (TAMPONS/POINTS) */}
          <div className="relative z-10 bg-black/35 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-inner mb-4">
            <div className="flex justify-between items-center text-[11px] font-bold text-slate-200 mb-3">
              <span>{program.program_type === 'STAMPS' ? t('stamps_progress') : t('points_balance')}</span>
              <span className="text-emerald-400 font-extrabold font-mono text-sm">
                {program.program_type === 'STAMPS'
                  ? `${card.stamps_balance} / ${program.stamps_required}`
                  : `${card.points_balance} pts`}
              </span>
            </div>

            {program.program_type === 'STAMPS' ? (
              <div className="grid grid-cols-5 gap-2.5">
                {Array.from({ length: Math.max(1, Math.min(30, Number(program.stamps_required || 10))) }).map((_, i) => {
                  const safeReq = Math.max(1, Math.min(30, Number(program.stamps_required || 10)));
                  const stepNum = i + 1;
                  const isFilled = i < Number(card.stamps_balance || 0);
                  const isLast = stepNum === safeReq;
                  const tier = tierMap.get(stepNum);
                  const isGiftSlot = Boolean(tier);
                  const isSelected = selectedTierThreshold === stepNum;

                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        if (isGiftSlot) {
                          setSelectedTierThreshold(isSelected ? null : stepNum);
                        }
                      }}
                      className={`relative h-12 rounded-xl flex flex-col items-center justify-center transition-all duration-300 text-left outline-none ${
                        isFilled
                          ? isLast || isGiftSlot
                            ? 'bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.5)] scale-[1.02]'
                            : 'bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.4)] scale-[1.02]'
                          : isGiftSlot
                          ? isSelected
                            ? 'bg-amber-500/40 border-2 border-amber-300 ring-2 ring-amber-400/50 shadow-lg scale-[1.06]'
                            : 'bg-black/40 border-2 border-dashed border-amber-400/90 shadow-[0_0_12px_rgba(245,158,11,0.3)] hover:scale-[1.03]'
                          : 'bg-black/30 border-2 border-white/35 shadow-inner'
                      }`}
                    >
                      {isFilled ? (
                        isLast ? (
                          <Trophy className="w-5 h-5 text-white drop-shadow-md animate-bounce" />
                        ) : isGiftSlot ? (
                          <div className="flex flex-col items-center">
                            <Trophy className="w-4 h-4 text-white drop-shadow-md" />
                            <span className="text-[7px] font-black uppercase tracking-tighter text-white leading-none mt-0.5">
                              Gagné
                            </span>
                          </div>
                        ) : (
                          <Check className="w-5 h-5 text-white stroke-[3.5] drop-shadow-md" />
                        )
                      ) : isGiftSlot ? (
                        <div className="flex flex-col items-center justify-center">
                          <Gift className="w-5 h-5 text-amber-300 drop-shadow animate-pulse" />
                          <span className="text-[7.5px] font-black text-amber-300 uppercase tracking-tighter leading-none mt-0.5">
                            {isLast ? (isAr ? 'كبير' : 'Cadeau') : (isAr ? `ختم ${stepNum}` : `T.${stepNum}`)}
                          </span>
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-white/40 flex items-center justify-center">
                          <span className="text-[10px] font-black text-white/80 font-mono leading-none">
                            {stepNum}
                          </span>
                        </div>
                      )}

                      {/* Étoile indicatrice de cadeau sur le coin */}
                      {isGiftSlot && !isFilled && (
                        <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              /* PROGRESSION EN POINTS AVEC JALONS MULTI-CADEAUX */
              <div className="space-y-3">
                <div className="relative w-full h-4 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-white/20">
                  <div
                    className="h-full rounded-full transition-all duration-500 bg-gradient-to-r from-emerald-500 via-emerald-400 to-amber-400 shadow-sm"
                    style={{
                      width: `${Math.min(100, (card.points_balance / maxPointsScale) * 100)}%`,
                    }}
                  ></div>
                </div>

                {/* Jalons de cadeaux sur l'échelle des points */}
                <div className="flex justify-between items-center text-[10px] text-slate-300 font-mono font-bold">
                  <span>0 pt</span>
                  <span className="text-amber-300">{maxPointsScale} pts (Max)</span>
                </div>
              </div>
            )}

            {/* DÉTAIL DU CADEAU QUAND ON CLIQUE SUR UNE CASE CADEAU */}
            {selectedTierThreshold && tierMap.has(selectedTierThreshold) && (
              <div className="mt-3 p-3 rounded-xl bg-amber-500/20 border border-amber-400/60 flex items-center justify-between text-xs animate-fade-in">
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-amber-300 flex-shrink-0" />
                  <div>
                    <p className="font-extrabold text-amber-200">
                      {isAr ? `هدية الختم ${selectedTierThreshold}` : `Cadeau du Tampon N°${selectedTierThreshold}`} :
                    </p>
                    <p className="font-black text-white">
                      {isAr && tierMap.get(selectedTierThreshold)?.title_ar
                        ? tierMap.get(selectedTierThreshold)!.title_ar
                        : tierMap.get(selectedTierThreshold)!.title_fr}
                    </p>
                    <p className="text-[10px] text-slate-300 mt-0.5">
                      {card.stamps_balance >= selectedTierThreshold
                        ? '✅ Ce cadeau est déjà débloqué ! Présentez votre carte en caisse.'
                        : `🔒 Encore ${selectedTierThreshold - card.stamps_balance} tampon(s) pour débloquer ce cadeau.`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTierThreshold(null)}
                  className="p-1 rounded-lg text-amber-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* LISTE DÉTAILLÉE DE TOUS LES PALIERS DE CADEAUX (CE QUE VOUS GAGNEZ) */}
          {allRewardTiers.length > 0 && (
            <div className="relative z-10 mb-6 bg-black/35 backdrop-blur-xl rounded-2xl p-4 border border-white/20 shadow-inner space-y-2.5">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {isAr
                      ? `🎁 قائمة الهدايا التي تربحها (${allRewardTiers.length}) :`
                      : `🎁 Ce que vous gagnez à chaque palier (${allRewardTiers.length}) :`}
                  </span>
                </p>
                <span className="text-[10px] text-slate-300 font-semibold">
                  {program.program_type === 'STAMPS' ? 'Par Tampon' : 'Par Points'}
                </span>
              </div>

              <div className="space-y-2">
                {allRewardTiers.map((tier, idx) => {
                  const threshold = Number(tier.threshold);
                  const reached =
                    program.program_type === 'STAMPS'
                      ? card.stamps_balance >= threshold
                      : card.points_balance >= threshold;
                  const isNext = nextUpcomingReward && Number(nextUpcomingReward.threshold) === threshold;
                  const diff =
                    program.program_type === 'STAMPS'
                      ? threshold - card.stamps_balance
                      : threshold - card.points_balance;

                  return (
                    <div
                      key={idx}
                      onClick={() => {
                        if (program.program_type === 'STAMPS') {
                          setSelectedTierThreshold(selectedTierThreshold === threshold ? null : threshold);
                        }
                      }}
                      className={`p-2.5 rounded-xl border transition-all flex items-center justify-between gap-2.5 cursor-pointer ${
                        reached
                          ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                          : isNext
                          ? 'bg-amber-500/20 border-amber-400/60 text-amber-200 ring-1 ring-amber-400/40'
                          : 'bg-white/5 border-white/10 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div
                          className={`w-7 h-7 rounded-lg flex items-center justify-center font-black text-xs flex-shrink-0 ${
                            reached
                              ? 'bg-emerald-500 text-slate-950'
                              : isNext
                              ? 'bg-amber-400 text-slate-950 animate-pulse'
                              : 'bg-white/10 text-white'
                          }`}
                        >
                          {reached ? '✓' : idx + 1}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[10px] font-mono font-bold text-amber-300 uppercase">
                              {program.program_type === 'STAMPS' ? `Tampon ${threshold}` : `${threshold} pts`} :
                            </span>
                            <span className="font-extrabold text-xs text-white truncate">
                              {isAr && tier.title_ar ? tier.title_ar : tier.title_fr}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex-shrink-0">
                        {reached ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-black">
                            {isAr ? 'تم الفتح ✓' : 'Débloqué ✓'}
                          </span>
                        ) : isNext ? (
                          <span className="px-2.5 py-1 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black shadow-xs">
                            {program.program_type === 'STAMPS'
                              ? isAr
                                ? `باقي ${diff} فقط !`
                                : `Encore ${diff} !`
                              : isAr
                              ? `باقي ${diff} pt !`
                              : `Encore ${diff} pts !`}
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-white/10 text-slate-400 text-[10px] font-bold">
                            {program.program_type === 'STAMPS'
                              ? `À ${threshold} T.`
                              : `À ${threshold} pts`}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* QR CODE CAISSE INTÉGRÉ DANS LA CARTE (Cliquable pour plein écran) */}
          <button
            type="button"
            aria-label={isAr ? 'عرض رمز QR بملء الشاشة' : 'Afficher le QR code en plein écran'}
            onClick={() => setAppleWalletFullscreen(true)}
            className="w-full relative z-10 bg-white rounded-2xl p-4 flex items-center gap-4 shadow-xl hover:bg-slate-50 transition-colors group text-start"
          >
            <div dir="ltr" className="bg-white p-1 rounded-xl shadow-sm border border-slate-100 flex-shrink-0 relative">
              <QRCodeSVG value={dynamicQrValue || card.qr_token} size={80} level="M" includeMargin={false} fgColor="#0F172A" />
              <div className="absolute inset-0 bg-slate-900/5 backdrop-blur-[1px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-xl">
                <Maximize2 className="w-6 h-6 text-slate-900 drop-shadow-md" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-1.5 text-[10px] font-black uppercase text-emerald-600 mb-1 leading-tight">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                </span>
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{isAr ? `رمز مباشر (${secondsUntilRotate}ث)` : `Anti-Capture Direct (${secondsUntilRotate}s)`}</span>
              </div>
              <p className="text-xs font-bold text-slate-800">
                {isAr ? program.reward_title_ar : program.reward_title_fr}
              </p>
              <p className="text-[10px] text-slate-400 font-medium pt-0.5">
                {isAr ? 'اضغط لتكبير الرمز' : 'Cliquez pour agrandir'}
              </p>
            </div>
          </button>
        </div>

        {/* BOUTON DIRECT : AJOUTER À L'ÉCRAN D'ACCUEIL (iOS & ANDROID) */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/50 border border-emerald-500/40 rounded-[1.5rem] p-4 shadow-lg space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
              <Smartphone className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="text-xs font-black uppercase text-white tracking-wide">
                {isAr ? 'احفظ بطاقتك على شاشة هاتفك' : 'Garder ma carte sur mon écran d’accueil'}
              </h3>
              <p className="text-[11px] text-slate-400">
                {isAr
                  ? 'وصول فوري بنقرة واحدة بدون تحميل أي تطبيق.'
                  : 'Accès en 1 clic sans application, sur iPhone et Android.'}
              </p>
            </div>
          </div>

          {isInstalledPwa ? (
            <div className="w-full py-2.5 px-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-center gap-2">
              <Check className="w-4 h-4" />
              <span>
                {isAr
                  ? 'بطاقتك مثبتة بالفعل على الشاشة الرئيسية'
                  : 'Carte déjà ajoutée à votre écran d’accueil'}
              </span>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleInstallHomeScreen}
              className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.98] text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>
                {isAr
                  ? 'إضافة إلى الشاشة الرئيسية'
                  : deferredPrompt
                  ? 'Installer ma carte (1 clic)'
                  : 'Ajouter à mon écran d’accueil'}
              </span>
            </button>
          )}
        </div>

        {/* MODALE GUIDE INSTALLATION ÉCRAN D'ACCUEIL (iOS Safari / Android Chrome) */}
        {installGuideOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
            onClick={() => setInstallGuideOpen(false)}
          >
            <div
              className="w-full max-w-sm bg-slate-900 border border-slate-700 rounded-3xl p-5 space-y-4 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-emerald-400" />
                  <h3 className="text-sm font-black text-white">
                    {isAr ? 'إضافة البطاقة للشاشة الرئيسية' : 'Ajouter à l’écran d’accueil'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setInstallGuideOpen(false)}
                  className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
                  aria-label="Fermer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {isIosDevice ? (
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center flex-shrink-0">
                      1
                    </span>
                    <p>
                      {isAr ? (
                        <>اضغط على زر المشاركة <strong className="text-white">⎋</strong> في أسفل شاشة Safari.</>
                      ) : (
                        <>Appuyez sur le bouton <strong className="text-white">Partager ⎋</strong> en bas de Safari.</>
                      )}
                    </p>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center flex-shrink-0">
                      2
                    </span>
                    <p>
                      {isAr ? (
                        <>اختر <strong className="text-emerald-400">« إضافة إلى الشاشة الرئيسية »</strong> ثم اضغط <strong className="text-white">إضافة</strong>.</>
                      ) : (
                        <>Appuyez sur <strong className="text-emerald-400">« Sur l’écran d’accueil »</strong> puis <strong className="text-white">Ajouter</strong>.</>
                      )}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center flex-shrink-0">
                      1
                    </span>
                    <p>
                      {isAr ? (
                        <>اضغط على النقاط الثلاث <strong className="text-white">⋮</strong> في أعلى Chrome.</>
                      ) : (
                        <>Appuyez sur les <strong className="text-white">3 points ⋮</strong> en haut à droite de Chrome.</>
                      )}
                    </p>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800">
                    <span className="w-6 h-6 rounded-full bg-emerald-500 text-slate-950 font-black flex items-center justify-center flex-shrink-0">
                      2
                    </span>
                    <p>
                      {isAr ? (
                        <>اختر <strong className="text-emerald-400">« إضافة إلى الشاشة الرئيسية »</strong> أو <strong className="text-emerald-400">« تثبيت التطبيق »</strong>.</>
                      ) : (
                        <>Sélectionnez <strong className="text-emerald-400">« Ajouter à l’écran d’accueil »</strong> ou <strong className="text-emerald-400">« Installer l’application »</strong>.</>
                      )}
                    </p>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleCopyCardLink}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition"
                >
                  {linkCopied
                    ? isAr
                      ? '✓ تم نسخ الرابط'
                      : '✓ Lien copié'
                    : isAr
                    ? 'نسخ رابط البطاقة'
                    : 'Copier le lien'}
                </button>
                <button
                  type="button"
                  onClick={() => setInstallGuideOpen(false)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition"
                >
                  {isAr ? 'فهمت' : 'Compris'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MISSION GOOGLE MAPS (Si non réclamée) */}
        {merchant.google_review_reward_enabled &&
          (merchant.social_maps || merchant.address) &&
          !googleReviewClaimed &&
          !isMerchantExpired && (
            <div className="bg-gradient-to-r from-amber-500/10 to-amber-900/10 border border-amber-500/30 rounded-[1.5rem] p-5 shadow-lg relative overflow-hidden">
              <div className="flex items-center gap-4 relative z-10">
                <div className="w-12 h-12 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.4)]">
                  <Star className="w-6 h-6 fill-slate-950" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xs font-black uppercase text-amber-400">
                    {isAr ? 'مكافأة التقييم' : 'Mission Google Maps'}
                  </h3>
                  <p className="text-[11px] text-slate-300 mt-1">
                    {isAr
                      ? `قيّمنا واكسب +${merchant.google_review_reward_bonus || 1} رصيد`
                      : `Laissez un avis et gagnez +${merchant.google_review_reward_bonus || 1} bonus`}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClaimGoogleReview}
                className="w-full mt-4 py-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-400 text-xs font-black uppercase flex items-center justify-center gap-2 transition"
              >
                <span>{isAr ? 'تقييم الآن' : 'Noter & Débloquer'}</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          )}

        {/* OFFRES EXCLUSIVES */}
        {offers.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 pl-1">
              {t('exclusive_offers')}
            </h3>
            <div className="space-y-3">
              {offers.map((offer) => (
                <div
                  key={offer.id}
                  className="bg-slate-900 border border-slate-800 rounded-[1.5rem] overflow-hidden shadow-lg"
                >
                  {offer.image_url && (
                    <div className="h-40 w-full overflow-hidden">
                      <img src={offer.image_url} alt="Offre" className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  )}
                  <div className="p-5 space-y-2">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-white text-sm">
                        {isAr && offer.title_ar ? offer.title_ar : offer.title_fr}
                      </h3>
                      {offer.target_segment === 'VIP' && (
                        <span className="bg-amber-500/20 text-amber-400 text-[9px] px-2 py-0.5 rounded-full font-bold">
                          VIP
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {isAr && offer.description_ar ? offer.description_ar : offer.description_fr}
                    </p>
                    {offer.valid_until && (
                      <div className="text-[10px] text-emerald-500 font-medium pt-2 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Expire le{' '}
                        {new Date(offer.valid_until).toLocaleDateString('fr-DZ')}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LIENS SOCIAUX */}
        {(merchant.social_instagram || merchant.social_facebook || merchant.social_tiktok || merchant.social_maps) && (
          <div className="flex justify-center gap-4 pt-4 border-t border-slate-800/50">
            {merchant.social_instagram && (
              <a
                href={
                  merchant.social_instagram.startsWith('http')
                    ? merchant.social_instagram
                    : `https://instagram.com/${merchant.social_instagram.replace('@', '')}`
                }
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-pink-500 hover:bg-slate-800 hover:scale-110 transition shadow-sm"
              >
                <Instagram className="w-4 h-4" />
              </a>
            )}
            {merchant.social_facebook && (
              <a
                href={
                  merchant.social_facebook.startsWith('http')
                    ? merchant.social_facebook
                    : `https://facebook.com/${merchant.social_facebook}`
                }
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-500 hover:bg-slate-800 hover:scale-110 transition shadow-sm"
              >
                <Facebook className="w-4 h-4 fill-current" />
              </a>
            )}
            {merchant.social_tiktok && (
              <a
                href={
                  merchant.social_tiktok.startsWith('http')
                    ? merchant.social_tiktok
                    : `https://tiktok.com/@${merchant.social_tiktok.replace('@', '')}`
                }
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-white hover:bg-slate-800 hover:scale-110 transition shadow-sm"
              >
                <Music className="w-4 h-4" />
              </a>
            )}
            {merchant.social_maps && (
              <a
                href={
                  merchant.social_maps.startsWith('http')
                    ? merchant.social_maps
                    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(merchant.business_name)}`
                }
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-500 hover:bg-slate-800 hover:scale-110 transition shadow-sm"
              >
                <MapPin className="w-4 h-4" />
              </a>
            )}
          </div>
        )}

        {/* BANNIÈRE DE PROSPECTION FIDELITYDZ */}
        <div className="mt-8 pt-6 border-t border-slate-800/30">
          <a
            href="/"
            target="_blank"
            className="block bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700/50 rounded-2xl p-4 shadow-lg hover:shadow-emerald-500/10 hover:border-emerald-500/30 transition-all group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-[11px] font-black uppercase tracking-wider text-emerald-400 group-hover:text-emerald-300 transition-colors">
                  {isAr ? 'هل أنت تاجر؟' : 'Vous êtes commerçant ?'}
                </h3>
                <p className="text-[10px] text-slate-400 mt-1">
                  {isAr
                    ? 'احصل على نظام ولاء مشابه لمحلك'
                    : 'Créez un programme de fidélité pour votre boutique'}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-950 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-slate-950 text-slate-500 transition-colors">
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
            </div>
          </a>
        </div>
      </main>

      <footer className="text-center py-6 text-xs text-slate-500 font-medium flex flex-col items-center justify-center gap-1.5">
        <p>FidelityDZ • {merchant.business_name}</p>
        <div className="flex items-center gap-2 text-[11px]">
          <span>Plateforme SaaS de Fidélité 🇩🇿</span>
          <span>•</span>
          <a
            href="https://www.instagram.com/fidelity.dz"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-pink-400 hover:text-pink-300 font-bold transition"
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>@fidelity.dz</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
