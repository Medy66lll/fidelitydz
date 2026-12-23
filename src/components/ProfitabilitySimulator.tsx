'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  BASE_PLAN_PRICE_DZD,
  LAUNCH_OFFER_TOTAL_3M_DZD,
  LAUNCH_OFFER_MONTHS,
  LAUNCH_OFFER_MAX_MERCHANTS,
  TRIAL_DAYS,
  formatDzd,
} from '@/lib/pricingConfig';
import { Card, Slider, Button } from '@/components/ui';
import { trackEvent } from '@/lib/analytics';
import { TrendingUp, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

interface ProfitabilitySimulatorProps {
  sectorSlug?: string;
  initialCustomers?: number;
  initialBasketDzd?: number;
  initialRatePct?: number;
  initialMarginPct?: number;
  initialRewardsCostDzd?: number;
  initialValues?: {
    registeredCustomers?: number;
    averageBasketDzd?: number;
    extraPurchaseRatePct?: number;
    grossMarginPct?: number;
    rewardsCostDzd?: number;
  };
  compact?: boolean;
}

export default function ProfitabilitySimulator({
  initialCustomers,
  initialBasketDzd,
  initialRatePct,
  initialValues,
  compact = false,
}: ProfitabilitySimulatorProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [customers, setCustomers] = useState(initialCustomers ?? initialValues?.registeredCustomers ?? 100);
  const [basket, setBasket] = useState(initialBasketDzd ?? initialValues?.averageBasketDzd ?? 1200);
  const [extraVisitsPct, setExtraVisitsPct] = useState(
    Math.max(20, Math.min(60, initialRatePct ?? initialValues?.extraPurchaseRatePct ?? 30))
  );

  const results = useMemo(() => {
    const extraOrders = Math.max(10, Math.round((customers * extraVisitsPct) / 100));
    const extraRevenue = extraOrders * basket;
    const launchMonthlyEquivalent = Math.round(LAUNCH_OFFER_TOTAL_3M_DZD / LAUNCH_OFFER_MONTHS);
    const netGainLaunch = Math.max(extraRevenue - launchMonthlyEquivalent, 0);
    const netGainStandard = Math.max(extraRevenue - BASE_PLAN_PRICE_DZD, 0);
    const ordersToPayBack = Math.max(1, Math.ceil(BASE_PLAN_PRICE_DZD / Math.max(1, basket)));

    return {
      extraOrders,
      extraRevenue,
      launchMonthlyEquivalent,
      netGainLaunch,
      netGainStandard,
      ordersToPayBack,
    };
  }, [customers, basket, extraVisitsPct]);

  return (
    <section id="simulateur" className={compact ? '' : 'fdz-section bg-white border-t border-slate-200'}>
      <div className={compact ? 'space-y-6' : 'fdz-container space-y-10'}>
        {!compact && (
          <div className="max-w-2xl mx-auto text-center space-y-3">
            <p className="text-sm font-semibold text-[#047857]">
              {isAr ? 'حاسبة الأرباح البسيطة' : 'Simulateur de chiffre d’affaires'}
            </p>
            <h2 className="fdz-h2 text-[#0F172A]">
              {isAr
                ? 'كم ستزيد مبيعاتك بفضل عودة زبائنك؟'
                : 'Combien de chiffre d’affaires en plus chaque mois ?'}
            </h2>
            <p className="text-base text-slate-600">
              {isAr
                ? '3 مؤشرات بسيطة لتقدير المبيعات الإضافية التي يحققها برنامج الوفاء لمحلك.'
                : 'Ajustez 3 curseurs simples pour estimer les ventes supplémentaires générées par vos clients fidèles.'}
            </p>
          </div>
        )}

        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 3 curseurs ultra-simples */}
          <Card className="lg:col-span-7 p-6 sm:p-8 space-y-6 flex flex-col justify-center">
            <Slider
              id="roi-customers"
              label={isAr ? 'عدد الزبائن المسجلين في بطاقتك' : 'Nombre de clients avec votre carte'}
              value={customers}
              min={50}
              max={500}
              step={10}
              displayValue={`${customers} ${isAr ? 'زبون' : 'clients'}`}
              onChange={(v) => {
                setCustomers(v);
                trackEvent('simulator_use', { field: 'customers' });
              }}
            />

            <Slider
              id="roi-basket"
              label={isAr ? 'متوسط صرف الزبون في الزيارة' : 'Panier moyen par visite'}
              value={basket}
              min={500}
              max={6000}
              step={100}
              displayValue={formatDzd(basket, isAr)}
              onChange={(v) => {
                setBasket(v);
                trackEvent('simulator_use', { field: 'basket' });
              }}
            />

            <Slider
              id="roi-rate"
              label={
                isAr
                  ? 'نسبة الزبائن الذين يعودون لزيارة إضافية في الشهر'
                  : 'Part de clients qui reviennent 1 fois de plus / mois'
              }
              value={extraVisitsPct}
              min={20}
              max={60}
              step={5}
              displayValue={`${extraVisitsPct} %`}
              onChange={(v) => {
                setExtraVisitsPct(v);
                trackEvent('simulator_use', { field: 'rate' });
              }}
            />

            <div className="pt-2 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0" />
              <span>
                {isAr
                  ? `فقط ${results.ordersToPayBack} زيارة إضافية تغطي الاشتراك الشهري بالكامل.`
                  : `Seulement ${results.ordersToPayBack} visite(s) supplémentaire(s) suffisent pour couvrir l’abonnement.`}
              </span>
            </div>
          </Card>

          {/* Résultat clair et positif */}
          <div className="lg:col-span-5 rounded-[20px] bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-lg">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{isAr ? 'نتيجة تقديرية لمحلك' : 'Impact estimé sur vos ventes'}</span>
              </div>

              <div className="space-y-1">
                <p className="text-xs text-slate-300">
                  {isAr ? 'رقم أعمال إضافي في الشهر' : 'Chiffre d’affaires supplémentaire / mois'}
                </p>
                <p className="text-3xl sm:text-4xl font-bold text-[#34D399] tabular-nums" dir="ltr">
                  +{formatDzd(results.extraRevenue, isAr)}
                </p>
                <p className="text-xs text-slate-400">
                  {isAr
                    ? `بفضل ${results.extraOrders} عملية شراء إضافية شهرياً`
                    : `Grâce à +${results.extraOrders} passages supplémentaires par mois`}
                </p>
              </div>

              <div className="rounded-[14px] bg-white/10 border border-white/15 p-4 space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-300">
                    {isAr
                      ? `عرض الإطلاق (${LAUNCH_OFFER_MAX_MERCHANTS} تاجر أول)`
                      : `Offre lancement (${LAUNCH_OFFER_MAX_MERCHANTS} premiers)`}
                  </span>
                  <span className="font-bold text-emerald-300 tabular-nums" dir="ltr">
                    {formatDzd(LAUNCH_OFFER_TOTAL_3M_DZD, isAr)} / {LAUNCH_OFFER_MONTHS} {isAr ? 'أشهر' : 'mois'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <span className="font-semibold text-white">
                    {isAr ? 'صافي الإيراد الإضافي الشهري' : 'Gain supplémentaire estimé / mois'}
                  </span>
                  <span className="text-lg font-bold text-white tabular-nums" dir="ltr">
                    +{formatDzd(results.netGainLaunch, isAr)}
                  </span>
                </div>
                <p className="text-[11px] text-emerald-200/90 flex items-center gap-1.5 pt-1">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isAr
                      ? `حتى بعد 3 أشهر (${formatDzd(BASE_PLAN_PRICE_DZD, true)}/شهر)، يبقى الربح الإضافي +${formatDzd(results.netGainStandard, true)}/شهر.`
                      : `Même au tarif standard (${formatDzd(BASE_PLAN_PRICE_DZD)}/mois), le gain reste de +${formatDzd(results.netGainStandard)}/mois.`}
                  </span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <Link href="/register" className="block">
                <Button
                  size="lg"
                  className="w-full"
                  rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" />}
                  onClick={() => trackEvent('trial_cta_click', { source: 'roi_simulator' })}
                >
                  {isAr ? `ابدأ ${TRIAL_DAYS} يوماً مجاناً` : `Essayer gratuitement ${TRIAL_DAYS} jours`}
                </Button>
              </Link>
              <p className="text-[11px] text-slate-400 text-center">
                {isAr
                  ? 'أرقام تقديرية للمحاكاة بناءً على معطياتك.'
                  : 'Simulation indicative basée sur vos hypothèses.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
