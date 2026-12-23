'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { QRCodeSVG } from 'qrcode.react';
import { Badge, Button } from '@/components/ui';
import { trackEvent } from '@/lib/analytics';
import { TRIAL_DAYS } from '@/lib/pricingConfig';
import {
  Plus,
  Gift,
  MessageCircle,
  Tag,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Stamp,
  Coins,
  X,
} from 'lucide-react';

interface InteractiveSandboxDemoProps {
  compact?: boolean;
  initialRole?: 'manager' | 'cashier' | 'customer';
  defaultProgramType?: 'STAMPS' | 'POINTS';
  defaultBusinessNameFr?: string;
  defaultBusinessNameAr?: string;
  defaultRewardFr?: string;
  defaultRewardAr?: string;
  defaultStampsRequired?: number;
  defaultPrimaryColor?: string;
}

interface CardNotification {
  id: number;
  type: 'whatsapp' | 'offer' | 'stamp' | 'reward';
  title: string;
  body: string;
  time: string;
}

export default function InteractiveSandboxDemo({
  compact = false,
  defaultProgramType = 'STAMPS',
  defaultBusinessNameFr = 'Atelier El Bahia',
  defaultBusinessNameAr = 'Atelier El Bahia',
  defaultRewardFr,
  defaultRewardAr,
  defaultStampsRequired = 8,
}: InteractiveSandboxDemoProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [programType, setProgramType] = useState<'STAMPS' | 'POINTS'>(defaultProgramType);
  const stampsRequired = Math.max(4, Math.min(12, defaultStampsRequired));
  const [stamps, setStamps] = useState(Math.max(1, stampsRequired - 2));
  const [points, setPoints] = useState(650);
  const [rewardsAvailable, setRewardsAvailable] = useState(0);
  const [notification, setNotification] = useState<CardNotification | null>(null);
  const [justAdded, setJustAdded] = useState(false);

  const businessLabel = isAr ? defaultBusinessNameAr : defaultBusinessNameFr;
  const pointsThreshold = 1000;

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 5500);
    return () => clearTimeout(timer);
  }, [notification]);

  const showNotif = (type: CardNotification['type'], title: string, body: string) => {
    setNotification({
      id: Date.now(),
      type,
      title,
      body,
      time: isAr ? 'الآن' : 'À l’instant',
    });
  };

  const handleAddStampOrPoints = () => {
    trackEvent('demo_start', { action: 'add_progress' });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 450);

    if (programType === 'STAMPS') {
      const next = stamps + 1;
      if (next >= stampsRequired) {
        setStamps(0);
        setRewardsAvailable((r) => r + 1);
        showNotif(
          'reward',
          isAr ? 'مكافأة جاهزة للاستلام!' : 'Récompense débloquée !',
          isAr
            ? 'مبروك! ربحت الهدية المجانية عند Atelier El Bahia.'
            : 'Bravo ! Votre cadeau fidélité est prêt chez Atelier El Bahia.'
        );
      } else {
        setStamps(next);
        showNotif(
          'stamp',
          isAr ? '+1 ختم مضاف لبطاقتك' : '+1 tampon ajouté à votre carte',
          isAr
            ? `أصبح لديك ${next}/${stampsRequired} أختام. باقي ${stampsRequired - next} للهدية!`
            : `Vous avez ${next}/${stampsRequired} tampons. Plus que ${stampsRequired - next} avant votre cadeau !`
        );
      }
    } else {
      const next = points + 150;
      if (next >= pointsThreshold) {
        setPoints(next - pointsThreshold);
        setRewardsAvailable((r) => r + 1);
        showNotif(
          'reward',
          isAr ? 'مكافأة جاهزة للاستلام!' : 'Récompense débloquée !',
          isAr
            ? 'مبروك! وصلت إلى 1000 نقطة وحصلت على تخفيض 500 دج.'
            : 'Bravo ! Vous avez atteint 1 000 points : -500 DZD offerts.'
        );
      } else {
        setPoints(next);
        showNotif(
          'stamp',
          isAr ? '+150 نقطة مضافة' : '+150 points ajoutés',
          isAr
            ? `رصيدك الحالي ${next} نقطة (الهدف ${pointsThreshold} نقطة).`
            : `Votre solde est de ${next} pts (objectif : ${pointsThreshold} pts).`
        );
      }
    }
  };

  const handleRedeemReward = () => {
    if (rewardsAvailable <= 0) return;
    trackEvent('demo_complete', { action: 'redeem_reward' });
    setRewardsAvailable((r) => Math.max(0, r - 1));
    showNotif(
      'reward',
      isAr ? 'تم تسليم الهدية بنجاح' : 'Récompense validée en caisse',
      isAr
        ? 'شكراً لوفائك! تستمر بطاقتك في جمع النقاط للزيارة القادمة.'
        : 'Merci pour votre fidélité ! Votre carte continue d’accumuler dès le prochain achat.'
    );
  };

  const handleSimulateWhatsApp = () => {
    trackEvent('demo_start', { action: 'simulate_whatsapp' });
    showNotif(
      'whatsapp',
      'WhatsApp • Atelier El Bahia',
      isAr
        ? 'سلام أمين! اشتقنا لزيارتك 👋 باقي لك خطوات قليلة للهدية، مرحبا بك هذا الأسبوع!'
        : 'Salam Amine ! Ça fait un moment 👋 Il ne vous manque presque rien pour votre cadeau, passez cette semaine !'
    );
  };

  const handleSimulateOffer = () => {
    trackEvent('demo_start', { action: 'simulate_offer' });
    showNotif(
      'offer',
      isAr ? 'عرض خاص من Atelier El Bahia' : 'Offre exclusive • Atelier El Bahia',
      isAr
        ? '🔥 هذا الأسبوع فقط: -20% + ختم إضافي هدية لكل زبائن البطاقة الرقمية!'
        : '🔥 Cette semaine uniquement : -20 % + 1 tampon bonus offert aux membres fidèles !'
    );
  };

  const handleReset = () => {
    setStamps(6);
    setPoints(650);
    setRewardsAvailable(0);
    setNotification(null);
  };

  const progressPct =
    programType === 'STAMPS'
      ? Math.min(100, Math.round((stamps / stampsRequired) * 100))
      : Math.min(100, Math.round((points / pointsThreshold) * 100));

  return (
    <section id="demo" className={compact ? '' : 'fdz-section bg-white border-t border-slate-200'}>
      <div className={compact ? 'space-y-6' : 'fdz-container space-y-10'}>
        {!compact && (
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <p className="text-sm font-semibold text-[#047857]">
              {isAr ? 'جرّب بدون تسجيل' : 'Testez en 10 secondes sans créer de compte'}
            </p>
            <h2 className="fdz-h2 text-[#0F172A]">
              {isAr
                ? 'شاهد كيف تعمل بطاقة زبونك مباشرة'
                : 'Testez une carte client virtuelle en direct'}
            </h2>
            <p className="text-base text-slate-600">
              {isAr
                ? 'اضغط على الأزرار لتجربة إضافة الأختام أو النقاط وإرسال تذكير واتساب أو عرض خاص مباشرة إلى هاتف الزبون.'
                : 'Cliquez sur les actions pour ajouter un tampon, des points, ou envoyer une relance WhatsApp et une offre directement sur le téléphone du client.'}
            </p>
          </div>
        )}

        <div className="max-w-5xl mx-auto rounded-[24px] border border-slate-200 bg-[#F8FAFC] p-5 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Gauche : Carte virtuelle du client (Smartphone) */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-[340px] rounded-[32px] bg-[#0F172A] p-3 shadow-xl border-4 border-slate-800">
                {/* Encoche téléphone */}
                <div className="w-24 h-1.5 bg-slate-700 rounded-full mx-auto mb-2.5" aria-hidden="true" />

                {/* Écran téléphone */}
                <div className="relative rounded-[24px] bg-slate-900 overflow-hidden min-h-[460px] flex flex-col justify-between p-4 text-white">
                  {/* Notification push / WhatsApp / Offre en haut de l'écran de la carte virtuelle */}
                  {notification && (
                    <div
                      key={notification.id}
                      role="status"
                      aria-live="polite"
                      className={`absolute top-3 inset-x-3 z-20 rounded-[16px] p-3.5 shadow-2xl border animate-fade-in backdrop-blur-md ${
                        notification.type === 'whatsapp'
                          ? 'bg-[#064E3B]/95 border-[#34D399]/60 text-white'
                          : notification.type === 'offer'
                          ? 'bg-[#1E293B]/95 border-amber-400/70 text-white'
                          : 'bg-white/95 border-emerald-300 text-[#0F172A]'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            notification.type === 'whatsapp'
                              ? 'bg-[#25D366] text-white'
                              : notification.type === 'offer'
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-[#047857] text-white'
                          }`}
                        >
                          {notification.type === 'whatsapp' ? (
                            <MessageCircle className="w-4 h-4" aria-hidden="true" />
                          ) : notification.type === 'offer' ? (
                            <Tag className="w-4 h-4" aria-hidden="true" />
                          ) : notification.type === 'reward' ? (
                            <Gift className="w-4 h-4" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold truncate">{notification.title}</p>
                            <span className="text-[10px] opacity-75 shrink-0">{notification.time}</span>
                          </div>
                          <p className="text-[11px] leading-snug mt-0.5 opacity-95">{notification.body}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setNotification(null)}
                          aria-label={isAr ? 'إغلاق الإشعار' : 'Fermer la notification'}
                          className="p-0.5 opacity-70 hover:opacity-100"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* En-tête carte client */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-emerald-300 font-semibold">
                          {isAr ? 'بطاقة الوفاء الرقمية' : 'Carte de fidélité digitale'}
                        </p>
                        <h3 className="text-lg font-bold text-white">{businessLabel}</h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-semibold text-emerald-300">
                        {isAr ? 'أمين ب.' : 'Amine B.'}
                      </span>
                    </div>

                    {/* Zone Tampons ou Points */}
                    <div
                      className={`rounded-[18px] bg-white/10 border border-white/15 p-4 space-y-3 transition-transform duration-200 ${
                        justAdded ? 'scale-[1.02]' : 'scale-100'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">
                          {programType === 'STAMPS'
                            ? isAr
                              ? 'تقدّم الأختام'
                              : 'Progression des tampons'
                            : isAr
                            ? 'رصيد النقاط'
                            : 'Solde de points'}
                        </span>
                        <span className="font-bold text-emerald-300 tabular-nums" dir="ltr">
                          {programType === 'STAMPS'
                            ? `${stamps} / ${stampsRequired}`
                            : `${points} / ${pointsThreshold} pts`}
                        </span>
                      </div>

                      {programType === 'STAMPS' ? (
                        <div className="grid grid-cols-4 gap-2">
                          {Array.from({ length: stampsRequired }).map((_, i) => {
                            const filled = i < stamps;
                            return (
                              <div
                                key={i}
                                className={`h-10 rounded-[10px] flex items-center justify-center text-xs font-bold border transition-all ${
                                  filled
                                    ? 'bg-[#059669] border-emerald-300 text-white shadow-sm'
                                    : 'bg-slate-800/70 border-slate-700 text-slate-400'
                                }`}
                              >
                                {filled ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                              </div>
                            );
                          })}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="text-2xl font-bold text-white tabular-nums" dir="ltr">
                            {points} <span className="text-xs font-medium text-emerald-300">pts</span>
                          </div>
                          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#059669] transition-all duration-300"
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                        </div>
                      )}

                      <p className="text-xs text-slate-200 flex items-center gap-1.5">
                        <Gift className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
                        <span>
                          {programType === 'STAMPS'
                            ? isAr
                              ? defaultRewardAr || 'الهدية: الخدمة أو الطلب رقم 8 مجاناً'
                              : defaultRewardFr || 'Cadeau : 8e visite ou article offert'
                            : isAr
                            ? 'الهدية: تخفيض 500 دج عند 1000 نقطة'
                            : 'Cadeau : -500 DZD dès 1 000 points'}
                        </span>
                      </p>
                    </div>

                    {/* Badge récompense prête */}
                    {rewardsAvailable > 0 && (
                      <div className="rounded-[14px] bg-emerald-500/20 border border-emerald-400/50 p-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
                          <Sparkles className="w-4 h-4 text-emerald-300 shrink-0" />
                          <span>
                            {isAr
                              ? `لديك ${rewardsAvailable} هدية جاهزة للاستعمال!`
                              : `${rewardsAvailable} récompense prête à utiliser !`}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* QR Code client en bas de la carte */}
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="bg-white p-2 rounded-[12px] shrink-0">
                      <QRCodeSVG value="FIDELITYDZ-DEMO-CARD" size={64} />
                    </div>
                    <div className="text-xs text-slate-300 space-y-1">
                      <p className="font-semibold text-white">
                        {isAr ? 'كود الزبون للمسح' : 'QR code personnel'}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {isAr
                          ? 'يُمسح في 3 ثوانٍ عند الكاشير، بدون تطبيق.'
                          : 'Scanné en 3 secondes en caisse, sans application.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Droite : Boutons d'action simples */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="neutral">
                  {isAr ? 'محاكاة تفاعلية (بيانات تجريبية)' : 'Simulation interactive'}
                </Badge>
                <div className="inline-flex rounded-[10px] bg-white border border-slate-200 p-1">
                  <button
                    type="button"
                    onClick={() => setProgramType('STAMPS')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-colors ${
                      programType === 'STAMPS'
                        ? 'bg-[#047857] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Stamp className="w-3.5 h-3.5" />
                    <span>{isAr ? 'أختام' : 'Tampons'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setProgramType('POINTS')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-colors ${
                      programType === 'POINTS'
                        ? 'bg-[#047857] text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Coins className="w-3.5 h-3.5" />
                    <span>{isAr ? 'نقاط' : 'Points'}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <h3 className="text-xl font-bold text-[#0F172A]">
                  {isAr ? 'جرّب التفاعل مع بطاقة زبونك' : 'Cliquez pour tester chaque action'}
                </h3>
                <p className="text-sm text-slate-600">
                  {isAr
                    ? 'شاهد الإشعارات والنتيجة فوراً على شاشة البطاقة الرقمية المقابلة.'
                    : 'Observez la mise à jour instantanée et les notifications directement sur la carte virtuelle.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={handleAddStampOrPoints}
                  className="h-14 px-4 rounded-[14px] bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  <span>
                    {programType === 'STAMPS'
                      ? isAr
                        ? 'إضافة +1 ختم'
                        : 'Ajouter +1 tampon'
                      : isAr
                      ? 'إضافة +150 نقطة'
                      : 'Ajouter +150 points'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleRedeemReward}
                  disabled={rewardsAvailable <= 0}
                  className={`h-14 px-4 rounded-[14px] font-semibold text-sm flex items-center justify-center gap-2 border transition-colors ${
                    rewardsAvailable > 0
                      ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] hover:bg-[#D1FAE5]'
                      : 'bg-white border-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  <Gift className="w-4 h-4 shrink-0" />
                  <span>
                    {isAr ? 'تسليم الهدية' : 'Valider la récompense'}
                    {rewardsAvailable > 0 ? ` (${rewardsAvailable})` : ''}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleSimulateWhatsApp}
                  className="h-14 px-4 rounded-[14px] bg-white hover:bg-emerald-50 border border-slate-300 hover:border-emerald-400 text-[#0F172A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#047857] shrink-0" />
                  <span>{isAr ? 'محاكاة تذكير واتساب' : 'Simuler relance WhatsApp'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSimulateOffer}
                  className="h-14 px-4 rounded-[14px] bg-white hover:bg-amber-50 border border-slate-300 hover:border-amber-400 text-[#0F172A] font-semibold text-sm flex items-center justify-center gap-2 transition-colors"
                >
                  <Tag className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>{isAr ? 'محاكاة إرسال عرض' : 'Simuler une offre promo'}</span>
                </button>
              </div>

              <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#0F172A]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isAr ? 'إعادة الضبط' : 'Réinitialiser'}</span>
                </button>

                <Link href="/register">
                  <Button
                    size="md"
                    rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" />}
                    onClick={() => trackEvent('trial_cta_click', { source: 'interactive_demo' })}
                  >
                    {isAr ? `جرّب مجاناً لمدة ${TRIAL_DAYS} يوماً` : `Créer ma carte (${TRIAL_DAYS} j gratuits)`}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
