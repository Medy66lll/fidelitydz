'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { trackEvent } from '@/lib/analytics';
import { TRIAL_DAYS } from '@/lib/pricingConfig';
import {
  ArrowRight,
  Check,
  Play,
  QrCode,
  Gift,
  TrendingUp,
  BellRing,
  CheckCircle2,
} from 'lucide-react';

export default function HeroSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const reassurances = isAr
    ? [
        'بدون تطبيق للتحميل',
        'بدون التزام',
        'الدفع بالدينار الجزائري',
        'دعم محلي',
        'إعداد بسيط',
      ]
    : [
        'Sans application à télécharger',
        'Sans engagement',
        'Paiement en dinars',
        'Assistance locale',
        'Configuration simple',
      ];

  return (
    <section className="bg-white pt-10 pb-14 lg:pt-16 lg:pb-24 border-b border-slate-200/80">
      <div className="fdz-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Colonne gauche : 48% (~6 cols / 5.76) */}
          <div className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
              <span className="w-2 h-2 rounded-full bg-[#059669]" aria-hidden="true" />
              <span>
                {isAr
                  ? 'برنامج الولاء المصمم للتجار في الجزائر'
                  : 'La fidélisation pensée pour les commerces algériens'}
              </span>
            </p>

            <h1 className="fdz-hero-h1 text-[#0F172A]">
              {isAr ? (
                <>
                  زبائنك يعودون.
                  <br />
                  <span className="text-[#047857]">تجارتك تنمو.</span>
                </>
              ) : (
                <>
                  Vos clients reviennent.
                  <br />
                  <span className="text-[#047857]">Votre commerce grandit.</span>
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg lg:text-[19px] text-[#475569] leading-relaxed max-w-[540px]">
              {isAr
                ? 'كافئ زبائنك الأوفياء، استرجع الذين توقفوا عن الزيارة وزد مبيعاتك ببطاقة ولاء رقمية سهلة ومخصصة. بدون تطبيق لتحميله من طرف زبائنك وبدون أجهزة إضافية.'
                : 'Faites revenir vos clients plus souvent et augmentez vos ventes grâce à une carte de fidélité digitale, simple à utiliser et entièrement personnalisable. Sans application à télécharger pour vos clients et sans matériel supplémentaire si vous êtes déjà équipé.'}
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link
                href="/register"
                onClick={() => trackEvent('trial_cta_click', { source: 'hero_primary' })}
                className="h-14 px-6 rounded-[12px] bg-[#047857] hover:bg-[#065F46] active:bg-[#064E3B] text-white font-semibold text-[15px] inline-flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap"
              >
                <span>
                  {isAr
                    ? `جرّب مجاناً لمدة ${TRIAL_DAYS} يوماً`
                    : `Essayer gratuitement pendant ${TRIAL_DAYS} jours`}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href="#demo"
                className="h-14 px-5 rounded-[12px] bg-white hover:bg-slate-50 text-[#0F172A] border border-slate-300 font-semibold text-[15px] inline-flex items-center justify-center gap-2 shadow-sm transition-colors whitespace-nowrap"
              >
                <span>{isAr ? 'شاهد العرض التفاعلي' : 'Voir la démonstration'}</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
              <a
                href="#video"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46]"
              >
                <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                <span>{isAr ? 'شاهد كيف يعمل (60 ثانية)' : 'Voir comment ça marche (60 s)'}</span>
              </a>
            </div>

            {/* Réassurance factuelle */}
            <ul className="flex flex-wrap gap-x-4 gap-y-2 pt-2 border-t border-slate-100">
              {reassurances.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-[#475569]">
                  <Check className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne droite : 52% — Composition produit réelle sobre */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#F8FAFC] border border-slate-200 rounded-[24px] p-5 sm:p-7">
              {/* Aperçu Tableau de bord commerçant (schéma fidèle, zéro statistique fictive) */}
              <div className="bg-white border border-slate-200 rounded-[16px] p-4 sm:p-5 shadow-md space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-[8px] bg-[#047857] text-white flex items-center justify-center">
                      <QrCode className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        {isAr ? 'لوحة تحكم المتجر' : 'Tableau de bord commerçant'}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {isAr ? 'مثال واجهة حقيقية' : 'Aperçu interface réelle'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-[11px] font-semibold">
                    {isAr ? 'مثال توضيحي' : 'Exemple'}
                  </span>
                </div>

                {/* Aperçu cartes & actions */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-[12px] bg-[#F8FAFC] border border-slate-200 p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <TrendingUp className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                      <span>{isAr ? 'البرنامج النشط' : 'Programme actif'}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 mt-1">
                      {isAr ? 'أختام (9 + 1 مجاناً)' : 'Tampons (9 + 1 offert)'}
                    </p>
                  </div>
                  <div className="rounded-[12px] bg-[#F8FAFC] border border-slate-200 p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
                      <BellRing className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                      <span>{isAr ? 'إعادة التذكير' : 'Relance clients'}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-900 mt-1">
                      {isAr ? 'الزبائن الغائبون +30 يوم' : 'Clients absents +30 j'}
                    </p>
                  </div>
                </div>

                {/* Validation caissier */}
                <div className="rounded-[12px] bg-[#ECFDF5] border border-emerald-200 p-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#064E3B] truncate">
                        {isAr ? 'تسجيل شراء في الكاشير' : 'Validation en caisse'}
                      </p>
                      <p className="text-[11px] text-[#047857] truncate">
                        {isAr ? 'تمت إضافة +1 ختم للزبون' : '+1 tampon ajouté à la carte'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#047857] tabular-nums shrink-0" dir="ltr">
                    8 / 9
                  </span>
                </div>
              </div>

              {/* Aperçu carte de fidélité client superposée proprement */}
              <div className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-8 bg-[#0F172A] text-white rounded-[16px] p-4 shadow-lg border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold text-white">
                        {isAr ? 'بطاقة الزبون الرقمية' : 'Carte client sur téléphone'}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {isAr ? 'بدون تطبيق • محفوظة في المتصفح' : 'Sans application • toujours prête'}
                      </p>
                    </div>
                    <QrCode className="w-5 h-5 text-[#34D399]" aria-hidden="true" />
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {Array.from({ length: 10 }).map((_, idx) => {
                      const filled = idx < 8;
                      const isGift = idx === 9;
                      return (
                        <div
                          key={idx}
                          className={`h-7 rounded-[8px] flex items-center justify-center text-[11px] font-semibold ${
                            isGift
                              ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                              : filled
                              ? 'bg-[#059669] text-white'
                              : 'bg-slate-800 text-slate-500 border border-slate-700'
                          }`}
                        >
                          {isGift ? <Gift className="w-3.5 h-3.5" aria-hidden="true" /> : filled ? '✓' : idx + 1}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Notification de récompense */}
                <div className="sm:col-span-4 bg-white border border-slate-200 rounded-[16px] p-3.5 shadow-sm space-y-1.5">
                  <div className="w-8 h-8 rounded-[10px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                    <Gift className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-semibold text-slate-900">
                    {isAr ? 'مكافأة قريبة' : 'Récompense'}
                  </p>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {isAr
                      ? 'متبقٍ ختم واحد للحصول على الهدية'
                      : 'Plus que 1 passage avant le cadeau offert'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
