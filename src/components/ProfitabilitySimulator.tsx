'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  calculateProfitabilityRoi,
  formatDzd,
  BASE_PLAN_PRICE_DZD,
  ADDON_PRICING_DZD,
} from '@/lib/pricingConfig';
import { Card, Slider, Input, Badge } from '@/components/ui';
import { trackEvent } from '@/lib/analytics';
import { ArrowRight, Info } from 'lucide-react';

type ScenarioId = 'prudent' | 'intermediaire' | 'optimiste' | 'personnalise';

export interface ProfitabilitySimulatorProps {
  initialCustomers?: number;
  initialBasketDzd?: number;
  initialRatePct?: number;
  initialMarginPct?: number;
  initialRewardsCostDzd?: number;
  sectorSlug?: string;
}

export default function ProfitabilitySimulator({
  initialCustomers = 100,
  initialBasketDzd = 800,
  initialRatePct = 20,
  initialMarginPct = 45,
  initialRewardsCostDzd = 2000,
  sectorSlug,
}: ProfitabilitySimulatorProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [scenario, setScenario] = useState<ScenarioId>('intermediaire');
  const [registeredCustomers, setRegisteredCustomers] = useState(initialCustomers);
  const [averageBasketDzd, setAverageBasketDzd] = useState(initialBasketDzd);
  const [extraPurchaseRatePct, setExtraPurchaseRatePct] = useState(initialRatePct);
  const [grossMarginPct, setGrossMarginPct] = useState(initialMarginPct);
  const [rewardsCostDzd, setRewardsCostDzd] = useState(initialRewardsCostDzd);
  const [extraPushPacks, setExtraPushPacks] = useState(0);
  const [extraUsers, setExtraUsers] = useState(0);

  const applyScenario = (id: ScenarioId) => {
    setScenario(id);
    trackEvent('simulator_use', { scenario: id, sector: sectorSlug });
    if (id === 'prudent') {
      setRegisteredCustomers(Math.max(80, initialCustomers));
      setExtraPurchaseRatePct(10);
      setRewardsCostDzd(Math.round(initialRewardsCostDzd * 0.8));
    } else if (id === 'intermediaire') {
      setRegisteredCustomers(initialCustomers);
      setExtraPurchaseRatePct(initialRatePct);
      setRewardsCostDzd(initialRewardsCostDzd);
    } else if (id === 'optimiste') {
      setRegisteredCustomers(Math.max(150, Math.round(initialCustomers * 1.5)));
      setExtraPurchaseRatePct(Math.min(45, Math.round(initialRatePct * 1.45)));
      setRewardsCostDzd(Math.round(initialRewardsCostDzd * 1.3));
    }
  };

  const result = useMemo(
    () =>
      calculateProfitabilityRoi({
        registeredCustomers,
        averageBasketDzd,
        extraPurchaseRatePct,
        grossMarginPct,
        rewardsCostDzd,
        extraPushPacks,
        extraUsers,
      }),
    [
      registeredCustomers,
      averageBasketDzd,
      extraPurchaseRatePct,
      grossMarginPct,
      rewardsCostDzd,
      extraPushPacks,
      extraUsers,
    ]
  );

  const onManualChange = <T,>(setter: (v: T) => void, value: T) => {
    setScenario('personnalise');
    setter(value);
  };

  const isPositive = result.estimatedNetProfitDzd >= 0;

  return (
    <div className="space-y-6">
      {/* Sélecteur de scénarios */}
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label={isAr ? 'اختر السيناريو' : 'Choisir un scénario'}>
        {(
          [
            { id: 'prudent', labelFr: 'Prudent', labelAr: 'متحفظ' },
            { id: 'intermediaire', labelFr: 'Intermédiaire', labelAr: 'متوسط' },
            { id: 'optimiste', labelFr: 'Optimiste', labelAr: 'متفائل' },
            { id: 'personnalise', labelFr: 'Personnalisé', labelAr: 'مخصص' },
          ] as { id: ScenarioId; labelFr: string; labelAr: string }[]
        ).map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => applyScenario(s.id)}
            aria-pressed={scenario === s.id}
            className={`min-h-[40px] px-4 rounded-full text-sm font-semibold border transition-colors ${
              scenario === s.id
                ? 'bg-[#047857] text-white border-[#047857]'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            {isAr ? s.labelAr : s.labelFr}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Colonne entrées (curseurs + champs numériques) */}
        <Card className="lg:col-span-7 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Slider
                id="roi-customers"
                label={isAr ? 'عدد الزبائن المسجلين' : 'Clients inscrits au programme'}
                value={registeredCustomers}
                min={20}
                max={1000}
                step={10}
                displayValue={`${registeredCustomers}`}
                onChange={(v) => onManualChange(setRegisteredCustomers, v)}
              />
              <Input
                type="number"
                inputMode="numeric"
                min={0}
                max={5000}
                aria-label={isAr ? 'عدد الزبائن المسجلين' : 'Nombre de clients inscrits'}
                value={registeredCustomers}
                onChange={(e) => onManualChange(setRegisteredCustomers, Math.max(0, Number(e.target.value) || 0))}
              />
            </div>

            <div className="space-y-2">
              <Slider
                id="roi-basket"
                label={isAr ? 'متوسط الفاتورة (دج)' : 'Panier moyen (DZD)'}
                value={averageBasketDzd}
                min={100}
                max={10000}
                step={50}
                displayValue={formatDzd(averageBasketDzd, isAr)}
                onChange={(v) => onManualChange(setAverageBasketDzd, v)}
              />
              <Input
                type="number"
                inputMode="numeric"
                min={0}
                max={50000}
                aria-label={isAr ? 'متوسط الفاتورة بالدينار' : 'Panier moyen en dinars'}
                value={averageBasketDzd}
                onChange={(e) => onManualChange(setAverageBasketDzd, Math.max(0, Number(e.target.value) || 0))}
              />
            </div>

            <div className="space-y-2">
              <Slider
                id="roi-rate"
                label={isAr ? 'نسبة الزبائن الذين يعودون لشراء إضافي' : 'Clients faisant un achat supplémentaire'}
                value={extraPurchaseRatePct}
                min={1}
                max={60}
                step={1}
                displayValue={`${extraPurchaseRatePct}%`}
                onChange={(v) => onManualChange(setExtraPurchaseRatePct, v)}
              />
              <Input
                type="number"
                inputMode="numeric"
                min={0}
                max={100}
                aria-label={isAr ? 'نسبة المشتريات الإضافية' : 'Taux d’achats supplémentaires'}
                value={extraPurchaseRatePct}
                onChange={(e) =>
                  onManualChange(setExtraPurchaseRatePct, Math.min(100, Math.max(0, Number(e.target.value) || 0)))
                }
              />
            </div>

            <div className="space-y-2">
              <Slider
                id="roi-margin"
                label={isAr ? 'متوسط هامش الربح (%)' : 'Marge commerciale moyenne (%)'}
                value={grossMarginPct}
                min={5}
                max={90}
                step={1}
                displayValue={`${grossMarginPct}%`}
                onChange={(v) => onManualChange(setGrossMarginPct, v)}
              />
              <Input
                type="number"
                inputMode="numeric"
                min={1}
                max={100}
                aria-label={isAr ? 'متوسط هامش الربح' : 'Taux de marge commerciale'}
                value={grossMarginPct}
                onChange={(e) =>
                  onManualChange(setGrossMarginPct, Math.min(100, Math.max(1, Number(e.target.value) || 1)))
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-100">
            <Input
              id="roi-rewards"
              type="number"
              inputMode="numeric"
              min={0}
              step={100}
              label={isAr ? 'تكلفة الهدايا شهرياً (دج)' : 'Coût des récompenses / mois'}
              value={rewardsCostDzd}
              onChange={(e) => onManualChange(setRewardsCostDzd, Math.max(0, Number(e.target.value) || 0))}
            />
            <Input
              id="roi-push"
              type="number"
              inputMode="numeric"
              min={0}
              max={20}
              label={isAr ? 'حزم إشعارات إضافية' : 'Packs +100 notif. / sem.'}
              helper={`+${formatDzd(ADDON_PRICING_DZD.pushPer100PerWeek, isAr)} / pack`}
              value={extraPushPacks}
              onChange={(e) => onManualChange(setExtraPushPacks, Math.max(0, Number(e.target.value) || 0))}
            />
            <Input
              id="roi-users"
              type="number"
              inputMode="numeric"
              min={0}
              max={20}
              label={isAr ? 'أجهزة إضافية' : 'Appareils supplémentaires'}
              helper={`+${formatDzd(ADDON_PRICING_DZD.extraUser, isAr)} / app.`}
              value={extraUsers}
              onChange={(e) => onManualChange(setExtraUsers, Math.max(0, Number(e.target.value) || 0))}
            />
          </div>

          <p className="text-xs text-slate-500">
            {isAr
              ? `يتم حساب الاشتراك الحقيقي تلقائياً (${formatDzd(BASE_PLAN_PRICE_DZD, true)} لـ100 بطاقة نشطة، و+${formatDzd(ADDON_PRICING_DZD.cardsPer100, true)} لكل 100 بطاقة إضافية).`
              : `Tarif réel utilisé : ${formatDzd(BASE_PLAN_PRICE_DZD)} / mois (100 cartes incluses) + ${formatDzd(
                  ADDON_PRICING_DZD.cardsPer100
                )} par tranche supplémentaire de 100 cartes.`}
          </p>
        </Card>

        {/* Colonne résultats estimés */}
        <Card className="lg:col-span-5 bg-[#0F172A] text-white border-slate-800 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-white">
              {isAr ? 'نتيجة المحاكاة الشهرية' : 'Estimation mensuelle'}
            </h3>
            <Badge tone={isPositive ? 'success' : 'warning'}>
              {isAr ? 'محاكاة فقط' : 'Simulation'}
            </Badge>
          </div>

          <div className="p-4 rounded-[12px] bg-slate-800/70 border border-slate-700 space-y-1">
            <p className="text-xs text-slate-300">
              {isAr ? 'الربح الصافي الإضافي التقديري' : 'Bénéfice supplémentaire estimé'}
            </p>
            <p className="text-3xl font-bold text-white tabular-nums" dir="ltr">
              {result.estimatedNetProfitDzd >= 0 ? '+' : ''}
              {formatDzd(result.estimatedNetProfitDzd, isAr)}
            </p>
            <p className="text-xs text-[#34D399] font-medium tabular-nums">
              {isAr ? 'العائد على الاستثمار التقديري :' : 'ROI estimé :'} {result.roiPct}%
            </p>
          </div>

          <dl className="space-y-3 text-sm border-b border-slate-800 pb-4">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-300">
                {isAr ? 'رقم الأعمال الإضافي التقديري' : 'Chiffre d’affaires supplémentaire'}
              </dt>
              <dd className="font-semibold text-white tabular-nums" dir="ltr">
                {formatDzd(result.extraRevenueDzd, isAr)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-300">
                {isAr ? 'الهامش الإضافي التقديري' : 'Marge supplémentaire estimée'}
              </dt>
              <dd className="font-semibold text-white tabular-nums" dir="ltr">
                {formatDzd(result.extraMarginDzd, isAr)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-slate-300">
                {isAr ? 'التكلفة الكلية للبرنامج (الاشتراك + الهدايا + الإضافات)' : 'Coût total du programme'}
              </dt>
              <dd className="font-semibold text-white tabular-nums" dir="ltr">
                {formatDzd(result.totalProgramCostDzd, isAr)}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
              <dt>
                {isAr
                  ? `منها: الاشتراك (${formatDzd(result.subscriptionCostDzd, true)}) + إضافات (${formatDzd(result.extensionsCostDzd, true)})`
                  : `Dont abonnement (${formatDzd(result.subscriptionCostDzd)}) + extensions (${formatDzd(result.extensionsCostDzd)})`}
              </dt>
              <dd className="tabular-nums">
                {result.cardsQuotaNeeded} {isAr ? 'بطاقة' : 'cartes'}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
              <dt className="text-slate-300">
                {isAr ? 'مشتريات إضافية لبلوغ التعادل' : 'Achats nécessaires pour rentabiliser'}
              </dt>
              <dd className="font-bold text-[#34D399] tabular-nums">
                {result.breakEvenPurchases} {isAr ? 'مشتريات / شهر' : 'achats / mois'}
              </dd>
            </div>
          </dl>

          <Link
            href="/register"
            onClick={() => trackEvent('trial_cta_click', { source: 'profitability_simulator' })}
            className="w-full h-12 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <span>{isAr ? 'جرّب مجاناً لمدة 30 يوماً' : 'Essayer gratuitement pendant 30 jours'}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>

          <p className="flex items-start gap-2 text-[11px] text-slate-400 leading-relaxed">
            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              {isAr
                ? 'هذه الأرقام مجرد محاكاة تقديرية بناءً على معطياتك ولا تمثل ضماناً مالياً بأي شكل.'
                : 'Ces résultats sont des simulations calculées selon vos hypothèses et ne constituent aucune garantie financière.'}
            </span>
          </p>
        </Card>
      </div>
    </div>
  );
}
