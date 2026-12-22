'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import LoyaltyPassSimulator from '@/components/LoyaltyPassSimulator';
import InteractiveSandboxDemo from '@/components/InteractiveSandboxDemo';
import ProfitabilitySimulator from '@/components/ProfitabilitySimulator';
import VerifiedSocialProofSection from '@/components/landing/VerifiedSocialProofSection';
import { SectorIcon } from '@/components/landing/SectorsPreviewSection';
import { Breadcrumb, Card, Accordion, Badge } from '@/components/ui';
import { SectorConfig, SECTORS_DATA } from '@/lib/sectorsData';
import { TRIAL_DAYS } from '@/lib/pricingConfig';
import { useLanguage } from '@/context/LanguageContext';
import { trackEvent } from '@/lib/analytics';
import { ArrowRight, CheckCircle2, XCircle, Gift } from 'lucide-react';

export default function SectorLandingView({ sector }: { sector: SectorConfig }) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const registerHref = `/register?sector=${encodeURIComponent(sector.slug)}`;
  const otherSectors = SECTORS_DATA.filter((s) => s.slug !== sector.slug).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0F172A]">
      <Header />
      <main className="flex-1">
        {/* Hero Métier */}
        <section className="bg-white pt-10 pb-14 lg:pt-14 lg:pb-20 border-b border-slate-200">
          <div className="fdz-container space-y-6">
            <Breadcrumb
              items={[
                { label: isAr ? 'الرئيسية' : 'Accueil', href: '/' },
                { label: isAr ? 'حلول حسب النشاط' : 'Solutions par métier', href: '/solutions' },
                { label: isAr ? sector.nameAr : sector.nameFr },
              ]}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pt-2">
              <div className="lg:col-span-7 space-y-5">
                <Badge tone="brand">
                  <SectorIcon iconKey={sector.iconKey} className="w-3.5 h-3.5" />
                  <span>{isAr ? sector.nameAr : sector.nameFr}</span>
                </Badge>

                <h1 className="fdz-page-h1 text-[#0F172A]">
                  {isAr ? sector.headlineAr : sector.headlineFr}
                </h1>

                <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-2xl">
                  {isAr ? sector.subheadlineAr : sector.subheadlineFr}
                </p>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    href={registerHref}
                    onClick={() => trackEvent('trial_cta_click', { source: 'sector_hero', sector: sector.slug })}
                    className="h-14 px-7 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>
                      {isAr
                        ? `جرّب مجاناً لمدة ${TRIAL_DAYS} يوماً`
                        : `Essayer gratuitement pendant ${TRIAL_DAYS} jours`}
                    </span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                  <WhatsAppButton variant="demo" source={`sector_${sector.slug}`} className="!h-14" />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center gap-3">
                <LoyaltyPassSimulator
                  businessName={isAr ? sector.sampleBusinessAr : sector.sampleBusinessFr}
                  programType={sector.programType}
                  stampsCount={Math.max(2, sector.stampsRequired - 2)}
                  stampsRequired={sector.stampsRequired}
                  pointsCount={85}
                  rewardTitleFr={sector.sampleRewardFr}
                  rewardTitleAr={sector.sampleRewardAr}
                  primaryColor={sector.primaryColor}
                  backgroundColor={sector.backgroundColor}
                  customerPhone="0550 •• •• 12"
                  qrToken={`sector-demo-${sector.slug}`}
                  isArabic={isAr}
                />
                <span className="text-xs text-slate-500">
                  {isAr ? 'مثال لبطاقة مخصصة لهذا النشاط' : 'Exemple de carte personnalisée pour ce métier'}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Problèmes & Solutions */}
        <section className="fdz-section bg-[#F8FAFC] border-b border-slate-200">
          <div className="fdz-container grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="space-y-4">
              <h2 className="text-xl font-bold text-[#0F172A]">
                {isAr ? 'التحديات اليومية في هذا النشاط' : 'Les problèmes courants rencontrés'}
              </h2>
              <ul className="space-y-3">
                {(isAr ? sector.problemsAr : sector.problemsFr).map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="space-y-4 border-emerald-200 bg-white">
              <h2 className="text-xl font-bold text-[#0F172A]">
                {isAr ? 'كيف يساعدك FidelityDZ عملياً' : 'Les solutions apportées par FidelityDZ'}
              </h2>
              <ul className="space-y-3">
                {(isAr ? sector.solutionsAr : sector.solutionsFr).map((s) => (
                  <li key={s} className="flex items-start gap-2.5 text-sm text-slate-800 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* Exemples de récompenses & fonctionnalités pertinentes */}
        <section className="fdz-section bg-white border-b border-slate-200">
          <div className="fdz-container grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="space-y-4">
              <h2 className="text-xl font-bold text-[#0F172A]">
                {isAr ? 'أمثلة لمكافآت فعالة' : 'Exemples concrets de récompenses'}
              </h2>
              <ul className="space-y-3">
                {(isAr ? sector.exampleRewardsAr : sector.exampleRewardsFr).map((r) => (
                  <li key={r} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Gift className="w-4 h-4 text-[#047857] shrink-0 mt-1" aria-hidden="true" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="space-y-4">
              <h2 className="text-xl font-bold text-[#0F172A]">
                {isAr ? 'أهم المزايا المناسبة لك' : 'Les fonctionnalités les plus utiles'}
              </h2>
              <ul className="space-y-3">
                {(isAr ? sector.relevantFeaturesAr : sector.relevantFeaturesFr).map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-1" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </section>

        {/* Démonstration interactive adaptée au métier */}
        <section className="fdz-section bg-[#F8FAFC] border-b border-slate-200">
          <div className="fdz-container space-y-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="fdz-h2 text-[#0F172A]">
                {isAr
                  ? `جرّب النظام الخاص بـ ${sector.nameAr}`
                  : `Testez la démonstration pour : ${sector.nameFr}`}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {isAr
                  ? 'بدّل بين المدير والكاشير والزبون بدون إنشاء حساب.'
                  : 'Passez du rôle gérant au caissier puis au client, sans création de compte.'}
              </p>
            </div>
            <InteractiveSandboxDemo
              compact
              defaultProgramType={sector.programType}
              defaultBusinessNameFr={`${sector.sampleBusinessFr} (Démo)`}
              defaultBusinessNameAr={`${sector.sampleBusinessAr} (تجريبي)`}
              defaultRewardFr={sector.sampleRewardFr}
              defaultRewardAr={sector.sampleRewardAr}
              defaultStampsRequired={sector.stampsRequired}
              defaultPrimaryColor={sector.primaryColor}
            />
          </div>
        </section>

        {/* Simulateur préconfiguré pour ce métier */}
        <section className="fdz-section bg-white border-b border-slate-200">
          <div className="fdz-container space-y-6">
            <div className="max-w-2xl space-y-2">
              <h2 className="fdz-h2 text-[#0F172A]">
                {isAr
                  ? 'احسب المردودية التقديرية لنشاطك'
                  : 'Simulateur de rentabilité préconfiguré'}
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                {isAr
                  ? 'تم ضبط القيم الأولية كأمثلة قابلة للتعديل حسب أرقام محلك.'
                  : 'Les hypothèses de départ correspondent à ce secteur et restent entièrement modifiables.'}
              </p>
            </div>
            <ProfitabilitySimulator
              sectorSlug={sector.slug}
              initialCustomers={sector.roiDefaults.registeredCustomers}
              initialBasketDzd={sector.roiDefaults.averageBasketDzd}
              initialRatePct={sector.roiDefaults.extraPurchaseRatePct}
              initialMarginPct={sector.roiDefaults.grossMarginPct}
              initialRewardsCostDzd={sector.roiDefaults.rewardsCostDzd}
            />
          </div>
        </section>

        {/* Preuves sociales vérifiées filtrées par secteur (masquée si vide) */}
        <VerifiedSocialProofSection sectorFilter={sector.nameFr} />

        {/* FAQ spécifique au métier */}
        {sector.faq.length > 0 && (
          <section className="fdz-section bg-[#F8FAFC] border-t border-slate-200">
            <div className="fdz-container max-w-[820px] space-y-6">
              <h2 className="fdz-h2 text-[#0F172A]">
                {isAr ? 'أسئلة شائعة لهذا النشاط' : 'Questions fréquentes'}
              </h2>
              <Accordion
                items={sector.faq.map((f, i) => ({
                  id: `${sector.slug}-${i}`,
                  question: isAr ? f.qAr : f.qFr,
                  answer: isAr ? f.aAr : f.aFr,
                }))}
              />
            </div>
          </section>
        )}

        {/* Autres secteurs */}
        <section className="py-12 bg-white border-t border-slate-200">
          <div className="fdz-container space-y-5">
            <h2 className="text-lg font-semibold text-[#0F172A]">
              {isAr ? 'اكتشف أنشطة أخرى' : 'Voir d’autres secteurs d’activité'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherSectors.map((s) => (
                <Link
                  key={s.slug}
                  href={`/solutions/${s.slug}`}
                  className="p-4 rounded-[12px] border border-slate-200 hover:border-slate-300 bg-[#F8FAFC] flex items-center gap-3 text-sm font-semibold text-slate-900"
                >
                  <SectorIcon iconKey={s.iconKey} className="w-4 h-4 text-[#047857] shrink-0" />
                  <span className="truncate">{isAr ? s.nameAr : s.nameFr}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton variant="floating" source={`sector_${sector.slug}`} />
    </div>
  );
}
