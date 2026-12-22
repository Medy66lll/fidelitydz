'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import {
  BASE_PLAN_PRICE_DZD,
  TRIAL_DAYS,
  INCLUDED_QUOTAS,
  ADDON_PRICING_DZD,
  calculateMonthlyTotalDzd,
  formatDzd,
} from '@/lib/pricingConfig';
import { Card, Slider, Badge, Alert } from '@/components/ui';
import AlgerianPaymentBadges from '@/components/AlgerianPaymentBadges';
import WhatsAppButton from '@/components/WhatsAppButton';
import { trackEvent } from '@/lib/analytics';
import { CheckCircle2, ArrowRight, HelpCircle } from 'lucide-react';

export default function TransparentPricingSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [desiredCards, setDesiredCards] = useState<number>(INCLUDED_QUOTAS.max_cards);
  const [extraPushPacks, setExtraPushPacks] = useState<number>(0);
  const [extraUsers, setExtraUsers] = useState<number>(0);
  const [extraOffers, setExtraOffers] = useState<number>(0);
  const [extraLocations, setExtraLocations] = useState<number>(0);

  const pricing = useMemo(
    () =>
      calculateMonthlyTotalDzd({
        max_cards: desiredCards,
        max_push_per_week: INCLUDED_QUOTAS.max_push_per_week + extraPushPacks * 100,
        max_users: INCLUDED_QUOTAS.max_users + extraUsers,
        max_active_offers: INCLUDED_QUOTAS.max_active_offers + extraOffers,
        max_locations: INCLUDED_QUOTAS.max_locations + extraLocations,
      }),
    [desiredCards, extraPushPacks, extraUsers, extraOffers, extraLocations]
  );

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

  const cardQuotaClarifications = isAr
    ? [
        {
          q: 'ما هي البطاقة النشطة؟',
          a: 'كل بطاقة زبون مسجّلة ومفعّلة في متجرك ضمن باقتك الأساسية (حتى 100 بطاقة).',
        },
        {
          q: 'هل البطاقة غير النشطة تحرّر مكاناً؟',
          a: 'لا يتم حذف الزبون الغائب تلقائياً لحفظ تاريخه ومكافآته. يمكنك تحميل قائمة الزبائن ثم زيادة السعة فقط عند الحاجة.',
        },
        {
          q: 'ماذا يحدث عند بلوغ 100 بطاقة؟',
          a: 'تستمر البطاقات الـ100 الموجودة في العمل بشكل طبيعي تماماً. الزبائن الجدد لا يضيعون، بل يدخلون قائمة انتظار وتُفعّل بطاقاتهم فور إضافة سعة.',
        },
        {
          q: 'هل الإضافات شهرية أم مرة واحدة؟',
          a: 'الإضافات شهرية وبدون التزام: يمكنك رفع السعة عندما يكبر محلك (مثلاً +100 بطاقة بـ +500 دج/شهر).',
        },
      ]
    : [
        {
          q: 'Qu’est-ce qu’une carte active ?',
          a: 'Chaque carte client inscrite et utilisable dans votre commerce au sein de votre quota mensuel (100 cartes dans le forfait de base).',
        },
        {
          q: 'Une carte inactive libère-t-elle une place ?',
          a: 'Non : pour ne pas effacer l’historique ni les récompenses d’un client qui revient plus tard, sa carte est conservée. Vous pouvez télécharger votre liste à tout moment.',
        },
        {
          q: 'Que se passe-t-il quand le quota est atteint ?',
          a: 'Vos 100 cartes existantes restent pleinement utilisables. Les nouveaux clients qui scannent sont placés en file d’attente sans être perdus, puis débloqués dès que vous ajoutez une extension.',
        },
        {
          q: 'Les extensions sont-elles mensuelles ou ponctuelles ?',
          a: 'Les extensions sont mensuelles et sans engagement : vous n’ajoutez de la capacité (par ex. +100 cartes à +500 DZD/mois) que lorsque votre activité en a besoin.',
        },
      ];

  return (
    <section id="tarifs" className="fdz-section bg-[#F8FAFC] border-t border-slate-200">
      <div className="fdz-container space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'تسعيرة واضحة وشفافة' : 'Tarification transparente'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr
              ? `جرّب مجاناً لمدة ${TRIAL_DAYS} يوماً، ثم ادفع حسب احتياجك`
              : `Commencez par ${TRIAL_DAYS} jours gratuits, sans surprise ensuite`}
          </h2>
          <p className="text-base text-slate-600">
            {isAr
              ? 'بدون عمولة على المبيعات وبدون رسوم خفية. الدفع بالدينار الجزائري عبر بريدي موب أو CCP.'
              : 'Aucune commission sur vos ventes, aucun frais d’installation. Vous payez uniquement votre forfait de base et les extensions que vous choisissez.'}
          </p>
        </div>

        {/* Grille 2 colonnes : Forfait de base + Simulateur du quota */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Forfait de base */}
          <Card className="lg:col-span-5 border-2 border-[#047857] space-y-6 p-6 sm:p-8">
            <div className="space-y-2">
              <Badge tone="success">
                {isAr
                  ? `${TRIAL_DAYS} يوماً تجربة مجانية`
                  : `${TRIAL_DAYS} jours d’essai gratuit`}
              </Badge>
              <h3 className="text-xl font-bold text-[#0F172A]">
                {isAr ? 'الاشتراك الأساسي (100 بطاقة)' : 'Forfait de base (100 cartes actives)'}
              </h3>
              <div className="flex items-baseline gap-2 pt-1">
                <span className="text-4xl font-bold text-[#0F172A] tabular-nums" dir="ltr">
                  {formatDzd(BASE_PLAN_PRICE_DZD, isAr)}
                </span>
                <span className="text-sm font-medium text-slate-600">
                  {isAr ? '/ شهر' : '/ mois'}
                </span>
              </div>
              <p className="text-sm text-slate-600">
                {isAr
                  ? 'مثالي للانطلاق وقياس عودة الزبائن. يمكنك إضافة سعة إضافية في أي وقت عند نمو محلك.'
                  : 'Idéal pour démarrer dans votre commerce. Des extensions mensuelles optionnelles sont disponibles si vous dépassez les quotas inclus.'}
              </p>
            </div>

            <ul className="space-y-3 border-y border-slate-200 py-5">
              {includedList.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-3">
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

              <WhatsAppButton
                variant="subtle"
                fullWidth
                source="pricing_section"
                label={isAr ? 'اسألنا على واتساب عن الأسعار' : 'Une question ? Discuter sur WhatsApp'}
              />

              <p className="text-xs text-center text-slate-500">
                {isAr
                  ? 'بدون التزام • بدون وسيلة دفع للبدء'
                  : 'Sans engagement • Aucun moyen de paiement requis pour commencer'}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-100 text-center space-y-2">
              <p className="text-xs font-medium text-slate-600">
                {isAr ? 'وسائل الدفع بالدينار الجزائري :' : 'Paiement en dinars algériens :'}
              </p>
              <div className="flex justify-center">
                <AlgerianPaymentBadges size="sm" />
              </div>
            </div>
          </Card>

          {/* Simulateur de quota & coût total réel */}
          <Card className="lg:col-span-7 space-y-6 p-6 sm:p-8">
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-[#0F172A]">
                {isAr
                  ? 'احسب التكلفة الشهرية الحقيقية حسب عدد بطاقاتك'
                  : 'Estimez votre coût mensuel exact selon vos besoins'}
              </h3>
              <p className="text-sm text-slate-600">
                {isAr
                  ? 'حرّك المؤشر لمعرفة السعر الإجمالي مع الإضافات الشهرية الاختيارية.'
                  : 'Sélectionnez le nombre de cartes actives souhaitées et les options éventuelles.'}
              </p>
            </div>

            <Slider
              id="pricing-cards-slider"
              label={isAr ? 'عدد البطاقات النشطة المطلوبة' : 'Nombre de cartes clients actives souhaitées'}
              value={desiredCards}
              min={100}
              max={2000}
              step={100}
              displayValue={`${desiredCards} ${isAr ? 'بطاقة' : 'cartes'}`}
              onChange={(v) => {
                setDesiredCards(v);
                trackEvent('pricing_view', { source: 'quota_calculator' });
              }}
              helper={
                isAr
                  ? `الباقة الأساسية تشمل 100 بطاقة • كل +100 بطاقة إضافية = +${formatDzd(ADDON_PRICING_DZD.cardsPer100, true)}/شهر`
                  : `100 cartes incluses • Chaque tranche de +100 cartes = +${formatDzd(ADDON_PRICING_DZD.cardsPer100)} / mois`
              }
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                {
                  label: isAr ? 'حزم +100 إشعار' : '+100 notif./sem',
                  price: ADDON_PRICING_DZD.pushPer100PerWeek,
                  val: extraPushPacks,
                  set: setExtraPushPacks,
                },
                {
                  label: isAr ? 'أجهزة إضافية' : '+1 appareil',
                  price: ADDON_PRICING_DZD.extraUser,
                  val: extraUsers,
                  set: setExtraUsers,
                },
                {
                  label: isAr ? 'عروض إضافية' : '+1 offre active',
                  price: ADDON_PRICING_DZD.extraOffer,
                  val: extraOffers,
                  set: setExtraOffers,
                },
                {
                  label: isAr ? 'فروع إضافية' : '+1 établissement',
                  price: ADDON_PRICING_DZD.extraLocation,
                  val: extraLocations,
                  set: setExtraLocations,
                },
              ].map((opt) => (
                <div key={opt.label} className="rounded-[12px] border border-slate-200 bg-[#F8FAFC] p-3 space-y-2">
                  <p className="text-xs font-semibold text-slate-800">{opt.label}</p>
                  <p className="text-[11px] text-slate-500 tabular-nums" dir="ltr">
                    +{formatDzd(opt.price, isAr)}/mois
                  </p>
                  <div className="flex items-center justify-between bg-white border border-slate-300 rounded-[8px] px-1 py-0.5">
                    <button
                      type="button"
                      aria-label={`Diminuer ${opt.label}`}
                      onClick={() => opt.set(Math.max(0, opt.val - 1))}
                      className="w-7 h-7 rounded font-bold text-slate-700 hover:bg-slate-100"
                    >
                      −
                    </button>
                    <span className="text-sm font-bold text-slate-900 tabular-nums">{opt.val}</span>
                    <button
                      type="button"
                      aria-label={`Augmenter ${opt.label}`}
                      onClick={() => opt.set(Math.min(10, opt.val + 1))}
                      className="w-7 h-7 rounded font-bold text-slate-700 hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Détail du total mensuel réel */}
            <div className="rounded-[16px] bg-[#0F172A] text-white p-5 space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>{isAr ? 'الاشتراك الأساسي (100 بطاقة)' : 'Forfait de base (100 cartes)'}</span>
                <span className="tabular-nums" dir="ltr">{formatDzd(pricing.basePrice, isAr)}</span>
              </div>
              {pricing.cardsAddon > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>+{pricing.extraCards} {isAr ? 'بطاقة إضافية' : 'cartes supplémentaires'}</span>
                  <span className="tabular-nums" dir="ltr">+{formatDzd(pricing.cardsAddon, isAr)}</span>
                </div>
              )}
              {pricing.pushAddon > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>+{pricing.extraPush} {isAr ? 'إشعار/أسبوع' : 'notif./sem.'}</span>
                  <span className="tabular-nums" dir="ltr">+{formatDzd(pricing.pushAddon, isAr)}</span>
                </div>
              )}
              {pricing.usersAddon > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>+{pricing.extraUsers} {isAr ? 'أجهزة' : 'appareil(s)'}</span>
                  <span className="tabular-nums" dir="ltr">+{formatDzd(pricing.usersAddon, isAr)}</span>
                </div>
              )}
              {pricing.offersAddon > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>+{pricing.extraOffers} {isAr ? 'عروض' : 'offre(s)'}</span>
                  <span className="tabular-nums" dir="ltr">+{formatDzd(pricing.offersAddon, isAr)}</span>
                </div>
              )}
              {pricing.locationsAddon > 0 && (
                <div className="flex justify-between text-slate-300">
                  <span>+{pricing.extraLocations} {isAr ? 'فروع' : 'établissement(s)'}</span>
                  <span className="tabular-nums" dir="ltr">+{formatDzd(pricing.locationsAddon, isAr)}</span>
                </div>
              )}
              <div className="pt-3 mt-1 border-t border-slate-700 flex items-baseline justify-between">
                <span className="font-semibold text-white">
                  {isAr ? 'التكلفة الشهرية الإجمالية' : 'Total mensuel estimé'}
                </span>
                <span className="text-2xl font-bold text-[#34D399] tabular-nums" dir="ltr">
                  {formatDzd(pricing.totalDzd, isAr)}
                </span>
              </div>
            </div>

            <Alert tone="info" title={isAr ? 'كيف نساعدك على عدم تجاوز الحد فجأة؟' : 'Vous êtes prévenu avant toute limite'}>
              {isAr
                ? 'تعرض لوحة التحكم مؤشراً واضحاً لعدد البطاقات مع تنبيه عند 80% و90% و100%.'
                : 'Votre tableau de bord affiche une jauge de quota avec des alertes automatiques à 80 %, 90 % et 100 %, et un accès direct aux extensions.'}
            </Alert>
          </Card>
        </div>

        {/* Clarification explicite des 100 cartes actives */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#047857]" aria-hidden="true" />
            <h3 className="text-lg font-semibold text-[#0F172A]">
              {isAr
                ? 'كل ما تحتاج معرفته حول حد الـ100 بطاقة نشطة'
                : 'Comprendre précisément le fonctionnement des 100 cartes actives'}
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cardQuotaClarifications.map((item) => (
              <Card key={item.q} className="p-5 space-y-2">
                <h4 className="text-sm font-semibold text-[#0F172A]">{item.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{item.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
