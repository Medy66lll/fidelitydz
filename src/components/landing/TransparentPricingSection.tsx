'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  BASE_PLAN_PRICE_DZD,
  LAUNCH_OFFER_TOTAL_3M_DZD,
  LAUNCH_OFFER_MONTHS,
  LAUNCH_OFFER_MAX_MERCHANTS,
  TRIAL_DAYS,
  INCLUDED_QUOTAS,
  ADDON_PRICING_DZD,
  formatDzd,
} from '@/lib/pricingConfig';
import { Card, Badge } from '@/components/ui';
import AlgerianPaymentBadges from '@/components/AlgerianPaymentBadges';
import { trackEvent } from '@/lib/analytics';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

export default function TransparentPricingSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const includedList = isAr
    ? [
        `حتى ${INCLUDED_QUOTAS.max_cards} بطاقة زبون نشطة مشمولة`,
        `${INCLUDED_QUOTAS.max_push_per_week} إشعار على الهاتف أسبوعياً`,
        `${INCLUDED_QUOTAS.max_users} أجهزة متصلة معاً (المدير + الكاشير)`,
        `${INCLUDED_QUOTAS.max_active_offers} عروض ترويجية نشطة`,
        `${INCLUDED_QUOTAS.max_locations} محل (إمكانية إضافة فروع اختيارياً)`,
        'تخصيص البطاقة وملصق QR الجاهز للطباعة',
      ]
    : [
        `Jusqu’à ${INCLUDED_QUOTAS.max_cards} cartes clients actives incluses`,
        `${INCLUDED_QUOTAS.max_push_per_week} notifications sur le téléphone / semaine`,
        `${INCLUDED_QUOTAS.max_users} appareils simultanés (gérant + caisse)`,
        `${INCLUDED_QUOTAS.max_active_offers} offres promotionnelles actives`,
        `${INCLUDED_QUOTAS.max_locations} établissement inclus`,
        'Personnalisation de la carte et affiche QR prête à imprimer',
      ];

  const addonsList = [
    {
      label: isAr ? '+100 بطاقة زبون إضافية' : '+100 cartes clients actives',
      price: ADDON_PRICING_DZD.cardsPer100,
    },
    {
      label: isAr ? '+100 إشعار أسبوعياً' : '+100 notifications / semaine',
      price: ADDON_PRICING_DZD.pushPer100PerWeek,
    },
    {
      label: isAr ? '+1 جهاز كاشير إضافي' : '+1 appareil supplémentaire',
      price: ADDON_PRICING_DZD.extraUser,
    },
    {
      label: isAr ? '+1 عرض ترويجي إضافي' : '+1 offre active supplémentaire',
      price: ADDON_PRICING_DZD.extraOffer,
    },
    {
      label: isAr ? '+1 فرع / محل إضافي' : '+1 établissement supplémentaire',
      price: ADDON_PRICING_DZD.extraLocation,
    },
  ];

  return (
    <section id="tarifs" className="fdz-section bg-[#F8FAFC] border-t border-slate-200">
      <div className="fdz-container space-y-10">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'تسعيرة واضحة وشفافة' : 'Tarification simple et transparente'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr
              ? `جرّب مجاناً لمدة ${TRIAL_DAYS} يوماً، ثم استفد من عرض الإطلاق`
              : `${TRIAL_DAYS} jours gratuits, puis une offre de lancement dédiée`}
          </h2>
          <p className="text-base text-slate-600">
            {isAr
              ? 'بدون عمولة على المبيعات وبدون رسوم خفية. الدفع بالدينار الجزائري عبر بريدي موب أو CCP.'
              : 'Aucune commission sur vos ventes, aucun frais d’installation. Paiement simple en dinars algériens.'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Carte Offre de lancement + Forfait de base */}
          <Card className="lg:col-span-7 border-2 border-[#047857] space-y-6 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="success">
                  <span className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    {isAr
                      ? `عرض الإطلاق — أول ${LAUNCH_OFFER_MAX_MERCHANTS} تاجراً`
                      : `Offre lancement — ${LAUNCH_OFFER_MAX_MERCHANTS} premiers commerçants`}
                  </span>
                </Badge>
                <Badge tone="neutral">
                  {isAr ? `${TRIAL_DAYS} يوماً مجاناً` : `${TRIAL_DAYS} jours gratuits`}
                </Badge>
              </div>

              <div className="rounded-[16px] bg-[#ECFDF5] border border-[#A7F3D0] p-4 space-y-1">
                <p className="text-xs font-semibold text-[#065F46]">
                  {isAr
                    ? `المبلغ الإجمالي للأشهر الـ ${LAUNCH_OFFER_MONTHS} الأولى (بعد التجربة المجانية)`
                    : `Prix total à payer pour les ${LAUNCH_OFFER_MONTHS} premiers mois`}
                </p>
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="text-4xl font-bold text-[#0F172A] tabular-nums" dir="ltr">
                    {formatDzd(LAUNCH_OFFER_TOTAL_3M_DZD, isAr)}
                  </span>
                  <span className="text-sm font-semibold text-[#047857]">
                    {isAr ? `لـ ${LAUNCH_OFFER_MONTHS} أشهر كاملة` : `pour les ${LAUNCH_OFFER_MONTHS} premiers mois`}
                  </span>
                </div>
                <p className="text-xs text-slate-600 pt-1">
                  {isAr
                    ? `بعد الأشهر الـ ${LAUNCH_OFFER_MONTHS} الأولى : ${formatDzd(BASE_PLAN_PRICE_DZD, true)} / شهر بدون التزام.`
                    : `Ensuite : ${formatDzd(BASE_PLAN_PRICE_DZD)} / mois, sans engagement.`}
                </p>
              </div>

              <ul className="space-y-2.5 pt-1">
                {includedList.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-slate-100">
              <Link
                href="/register"
                onClick={() => {
                  trackEvent('pricing_view', { source: 'pricing_card' });
                  trackEvent('trial_cta_click', { source: 'pricing_card' });
                }}
                className="w-full h-12 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
              >
                <span>
                  {isAr
                    ? `جرّب مجاناً لمدة ${TRIAL_DAYS} يوماً`
                    : `Essayer gratuitement pendant ${TRIAL_DAYS} jours`}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </Link>

              <p className="text-xs text-center text-slate-500">
                {isAr
                  ? 'بدون التزام • بدون وسيلة دفع للبدء'
                  : 'Sans engagement • Aucun moyen de paiement requis pour commencer'}
              </p>

              <div className="pt-2 flex justify-center">
                <AlgerianPaymentBadges size="sm" />
              </div>
            </div>
          </Card>

          {/* Tarifs réduits des extensions de quotas (optionnels) */}
          <Card className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-[#0F172A]">
                  {isAr ? 'إضافات اختيارية عند نمو محلك' : 'Extensions optionnelles à prix réduit'}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isAr
                    ? 'إذا تجاوزت 100 بطاقة، تبقى بطاقاتك شغالة ويمكنك زيادة السعة فقط عند الحاجة.'
                    : 'Vos 100 cartes incluses suffisent pour démarrer. Ajoutez de la capacité uniquement si votre commerce grandit.'}
                </p>
              </div>

              <ul className="divide-y divide-slate-100 border-y border-slate-100">
                {addonsList.map((addon) => (
                  <li key={addon.label} className="py-3 flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-700 font-medium">{addon.label}</span>
                    <span className="font-bold text-[#047857] tabular-nums shrink-0" dir="ltr">
                      +{formatDzd(addon.price, isAr)} / {isAr ? 'شهر' : 'mois'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[12px] bg-[#F8FAFC] border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
              {isAr
                ? 'تنبيهات تلقائية داخل لوحة التحكم عند 80% و90% و100% من الحد، ولا يتم حذف أي زبون أبداً.'
                : 'Alertes automatiques dans votre tableau de bord à 80 %, 90 % et 100 % du quota. Vos cartes existantes restent toujours utilisables.'}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
