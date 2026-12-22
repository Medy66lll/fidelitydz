'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { getPublicOrigin } from '@/lib/url';
import { useLanguage } from '@/context/LanguageContext';
import { useMerchant } from '@/context/MerchantContext';
import { db } from '@/lib/db';
import { CustomerCard, LoyaltyTransaction } from '@/lib/types';
import { calculateMonthlyTotalDzd, formatDzd, TRIAL_DAYS } from '@/lib/pricingConfig';
import {
  Card,
  StatCard,
  ProgressBar,
  Alert,
  Badge,
  EmptyState,
  ActivityTimeline,
  QRCodeDisplay,
} from '@/components/ui';
import {
  Users,
  Repeat,
  Gift,
  ShoppingBag,
  UserX,
  QrCode,
  Printer,
  Copy,
  Check,
  Palette,
  ArrowRight,
  CreditCard,
  Bell,
} from 'lucide-react';

export default function DashboardOverviewPage() {
  const { language } = useLanguage();
  const { currentMerchant, program, daysLeft, isSubscriptionExpired } = useMerchant();
  const isAr = language === 'ar';

  const [cards, setCards] = useState<CustomerCard[]>([]);
  const [transactions, setTransactions] = useState<LoyaltyTransaction[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (currentMerchant) {
      setCards(db.getCustomerCards(currentMerchant.id));
      setTransactions(db.getTransactions(currentMerchant.id));
    }
  }, [currentMerchant]);

  const now = Date.now();
  const thirtyDaysMs = 30 * 86400000;

  // Indicateurs réellement calculés sur les données existantes
  const metrics = useMemo(() => {
    const totalRegistered = cards.length;
    const active30d = cards.filter((c) => now - new Date(c.last_visit_at).getTime() < thirtyDaysMs).length;
    const inactive30d = cards.filter((c) => now - new Date(c.last_visit_at).getTime() >= thirtyDaysMs).length;
    const returningCustomers = cards.filter((c) => c.total_visits >= 2).length;
    const purchasesRecorded = transactions.filter(
      (tx) => tx.action_type === 'ADD_STAMP' || tx.action_type === 'ADD_POINTS'
    ).length;
    const rewardsUsed = transactions.filter((tx) => tx.action_type === 'REDEEM_REWARD').length;
    return {
      totalRegistered,
      active30d,
      inactive30d,
      returningCustomers,
      purchasesRecorded,
      rewardsUsed,
    };
  }, [cards, transactions, now]);

  // Courbe d'activité sobre sur les 7 derniers jours (données réelles uniquement)
  const last7Days = useMemo(() => {
    const buckets: { label: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now - i * 86400000);
      const dayKey = d.toISOString().slice(0, 10);
      const count = transactions.filter((tx) => String(tx.created_at || '').slice(0, 10) === dayKey).length;
      const label = d.toLocaleDateString(isAr ? 'ar-DZ' : 'fr-DZ', { weekday: 'short' });
      buckets.push({ label, count });
    }
    return buckets;
  }, [transactions, now, isAr]);

  const maxDayCount = Math.max(1, ...last7Days.map((b) => b.count));

  const maxCards = Number(currentMerchant?.max_cards || 100);
  const usedCards = Math.min(cards.length, maxCards);
  const queuedCards = Math.max(0, cards.length - maxCards);
  const quotaPct = maxCards > 0 ? Math.round((cards.length / maxCards) * 100) : 0;

  const isQuota100 = quotaPct >= 100;
  const isQuota90 = quotaPct >= 90 && quotaPct < 100;
  const isQuota80 = quotaPct >= 80 && quotaPct < 90;

  const maxPush = Number(currentMerchant?.max_push_per_week || 100);
  const pushSent = Number(currentMerchant?.push_sent_this_week || 0);
  const billingBreakdown = calculateMonthlyTotalDzd(currentMerchant);

  const joinUrl = `${getPublicOrigin()}/join/${currentMerchant?.slug || ''}`;

  const handleCopyLink = () => {
    if (typeof window === 'undefined' || !currentMerchant?.slug) return;
    navigator.clipboard.writeText(joinUrl).catch(() => {});
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Actions recommandées selon les données réelles
  const recommendedActions: { title: string; desc: string; href: string; cta: string }[] = [];
  if (cards.length === 0) {
    recommendedActions.push({
      title: isAr ? 'اطبع ملصق QR لجذب أول زبون' : 'Téléchargez votre affiche QR',
      desc: isAr
        ? 'ليس لديك زبائن مسجلون بعد. ضع الملصق عند الكاونتر للبدء.'
        : 'Vous n’avez pas encore de clients inscrits. Affichez votre QR code en caisse.',
      href: '/dashboard/poster',
      cta: isAr ? 'تحميل الملصق' : 'Télécharger mon affiche',
    });
  }
  if (metrics.inactive30d > 0) {
    recommendedActions.push({
      title: isAr
        ? `${metrics.inactive30d} زبون غائب منذ 30 يوماً`
        : `${metrics.inactive30d} client(s) inactif(s) depuis 30 jours`,
      desc: isAr
        ? 'يمكنك دعوتهم للعودة بعرض بسيط أو رسالة تذكير.'
        : 'Consultez la liste des clients inactifs pour leur envoyer une invitation à revenir.',
      href: '/dashboard/customers',
      cta: isAr ? 'عرض الزبائن' : 'Relancer mes clients',
    });
  }
  if (!program) {
    recommendedActions.push({
      title: isAr ? 'اضبط برنامج الولاء' : 'Configurez votre récompense',
      desc: isAr
        ? 'حدد عدد الأختام أو النقاط وهدية الزبائن.'
        : 'Définissez votre règle de tampons ou de points pour démarrer.',
      href: '/dashboard/program',
      cta: isAr ? 'فتح البرنامج' : 'Configurer',
    });
  }
  if (isQuota80 || isQuota90 || isQuota100) {
    recommendedActions.push({
      title: isAr ? 'تحقق من سعة البطاقات' : 'Vérifiez votre quota de cartes',
      desc: isAr
        ? `استخدمت ${quotaPct}% من السعة المتاحة.`
        : `Vous avez atteint ${quotaPct}% de votre limite de ${maxCards} cartes actives.`,
      href: '/dashboard/billing#quotas',
      cta: isAr ? 'عرض الإضافات' : 'Voir les extensions',
    });
  }

  const recentActivityItems = transactions.slice(0, 6).map((tx) => ({
    id: tx.id,
    title:
      tx.action_type === 'REDEEM_REWARD'
        ? isAr
          ? 'تم تسليم مكافأة للزبون'
          : 'Récompense utilisée en caisse'
        : tx.action_type === 'ADD_POINTS'
        ? isAr
          ? `إضافة +${tx.delta_value} نقطة`
          : `+${tx.delta_value} points ajoutés`
        : isAr
        ? `إضافة +${tx.delta_value} ختم`
        : `+${tx.delta_value} tampon(s) ajouté(s)`,
    subtitle: tx.purchase_amount_dzd > 0 ? `${formatDzd(tx.purchase_amount_dzd, isAr)}` : undefined,
    time: new Date(tx.created_at).toLocaleDateString(isAr ? 'ar-DZ' : 'fr-DZ', {
      day: '2-digit',
      month: 'short',
    }),
    tone: (tx.action_type === 'REDEEM_REWARD' ? 'warning' : 'success') as 'success' | 'warning',
  }));

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Alertes graduées de quota : 80%, 90%, 100% */}
      {(isQuota100 || isQuota90 || isQuota80) && (
        <Alert
          tone={isQuota100 ? 'danger' : 'warning'}
          title={
            isQuota100
              ? isAr
                ? `تم بلوغ حد ${maxCards} بطاقة نشطة`
                : `Quota atteint : ${maxCards} / ${maxCards} cartes actives`
              : isQuota90
              ? isAr
                ? `تنبيه (90%): اقتربت جداً من حد البطاقات`
                : `Alerte 90 % : ${cards.length} / ${maxCards} cartes actives`
              : isAr
              ? `تنبيه (80%): استخدمت معظم سعة البطاقات`
              : `Alerte 80 % : ${cards.length} / ${maxCards} cartes actives`
          }
        >
          <p className="mb-3">
            {isQuota100
              ? isAr
                ? `بطاقاتك الحالية تعمل بشكل طبيعي. ${queuedCards} زبون جديد في قائمة الانتظار ويمكن تفعيلهم فوراً عند زيادة السعة.`
                : `Vos cartes existantes restent utilisables. ${queuedCards} nouvelle(s) carte(s) en attente seront débloquées dès l’ajout d’une extension.`
              : isAr
              ? 'يمكنك إضافة باقة +100 بطاقة (+500 دج/شهر) لتفادي وضع الزبائن الجدد في الانتظار.'
              : 'Ajoutez une extension mensuelle (+100 cartes = +500 DZD/mois) pour accueillir vos nouveaux clients sans mise en attente.'}
          </p>
          <Link
            href="/dashboard/billing#quotas"
            className="inline-flex items-center gap-1.5 h-9 px-4 rounded-[10px] bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800"
          >
            <span>{isAr ? 'عرض الإضافات المتاحة' : 'Voir les extensions disponibles'}</span>
            <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </Alert>
      )}

      {/* 1. Message de bienvenue & 2. Actions rapides */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            {isAr ? `مرحباً، ${currentMerchant?.business_name}` : `Bonjour, ${currentMerchant?.business_name}`}
          </h1>
          <p className="text-sm text-slate-600">
            {isAr
              ? 'ملخص نشاطك الفعلي خلال آخر 30 يوماً.'
              : 'Aperçu réel de votre programme de fidélité sur les 30 derniers jours.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/scanner"
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold shadow-sm"
          >
            <QrCode className="w-4 h-4" aria-hidden="true" />
            <span>{isAr ? 'فتح شاشة الكاشير' : 'Ouvrir ma caisse'}</span>
          </Link>
          <Link
            href="/dashboard/poster"
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[12px] bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-semibold"
          >
            <Printer className="w-4 h-4 text-[#047857]" aria-hidden="true" />
            <span>{isAr ? 'ملصق QR' : 'Affiche QR'}</span>
          </Link>
          <Link
            href="/dashboard/program"
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[12px] bg-white border border-slate-300 hover:bg-slate-50 text-slate-900 text-sm font-semibold"
          >
            <Palette className="w-4 h-4 text-[#047857]" aria-hidden="true" />
            <span>{isAr ? 'برنامجي' : 'Mon programme'}</span>
          </Link>
        </div>
      </div>

      {/* 3. Indicateurs commerciaux essentiels (réels uniquement) */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          label={isAr ? 'الزبائن المسجلون' : 'Clients inscrits'}
          value={metrics.totalRegistered}
          meta={isAr ? 'الإجمالي الفعلي' : 'Total cumulé'}
          icon={<Users className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label={isAr ? 'النشطون (30 يوم)' : 'Clients actifs'}
          value={metrics.active30d}
          meta={isAr ? 'آخر 30 يوماً' : '30 derniers jours'}
          icon={<Repeat className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label={isAr ? 'الزبائن العائدون' : 'Clients revenus'}
          value={metrics.returningCustomers}
          meta={isAr ? 'زيارتان فأكثر' : '2 visites ou plus'}
          icon={<Repeat className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label={isAr ? 'المشتريات المسجلة' : 'Achats enregistrés'}
          value={metrics.purchasesRecorded}
          meta={isAr ? 'أختام ونقاط' : 'Historique disponible'}
          icon={<ShoppingBag className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label={isAr ? 'المكافآت المستعملة' : 'Récompenses utilisées'}
          value={metrics.rewardsUsed}
          meta={isAr ? 'تم تسليمها' : 'Remises en caisse'}
          icon={<Gift className="w-4 h-4" aria-hidden="true" />}
        />
        <StatCard
          label={isAr ? 'الغائبون (+30 يوم)' : 'Clients inactifs'}
          value={metrics.inactive30d}
          meta={isAr ? '30 يوماً بدون زيارة' : 'Sans visite depuis 30 j'}
          icon={<UserX className="w-4 h-4" aria-hidden="true" />}
        />
      </div>

      {/* 4. Évolution de l'activité & QR rapide */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">
                {isAr ? 'نشاط آخر 7 أيام' : 'Activité des 7 derniers jours'}
              </h2>
              <p className="text-xs text-slate-500">
                {isAr ? 'عدد العمليات المسجلة في الكاشير يومياً.' : 'Nombre réel d’opérations enregistrées par jour.'}
              </p>
            </div>
          </div>

          {transactions.length === 0 ? (
            <EmptyState
              icon={<QrCode className="w-6 h-6" aria-hidden="true" />}
              title={isAr ? 'لا يوجد نشاط مسجل بعد' : 'Aucune opération enregistrée pour le moment'}
              description={
                isAr
                  ? 'ستظهر إحصائياتك اليومية هنا بمجرد تسجيل أول عملية شراء في الكاشير.'
                  : 'Dès votre premier scan en caisse, l’évolution quotidienne apparaîtra ici.'
              }
            />
          ) : (
            <div className="h-44 flex items-end justify-between gap-2 pt-6 border-t border-slate-100">
              {last7Days.map((day, idx) => {
                const heightPct = day.count > 0 ? Math.max(12, Math.round((day.count / maxDayCount) * 100)) : 4;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <span className="text-xs font-semibold text-slate-700 tabular-nums">{day.count}</span>
                    <div
                      className={`w-full max-w-[44px] rounded-t-[8px] transition-all ${
                        day.count > 0 ? 'bg-[#047857]' : 'bg-slate-200'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                    <span className="text-[11px] text-slate-500 truncate max-w-full">{day.label}</span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        <Card className="lg:col-span-4 flex flex-col items-center justify-between text-center gap-4">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-[#0F172A]">
              {isAr ? 'رمز QR الخاص بمحلك' : 'Lien d’inscription client'}
            </h2>
            <p className="text-xs text-slate-500">
              {isAr ? 'يمسحه الزبون لفتح بطاقته مباشرة.' : 'À faire scanner en caisse par vos clients.'}
            </p>
          </div>

          <QRCodeDisplay value={joinUrl} size={140} />

          <button
            type="button"
            onClick={handleCopyLink}
            className="w-full h-10 rounded-[10px] border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 inline-flex items-center justify-center gap-2"
          >
            {copiedLink ? <Check className="w-4 h-4 text-[#047857]" /> : <Copy className="w-4 h-4" />}
            <span>{copiedLink ? (isAr ? 'تم نسخ الرابط' : 'Lien copié') : isAr ? 'نسخ الرابط' : 'Copier le lien client'}</span>
          </button>
        </Card>
      </div>

      {/* 5. Actions recommandées & 6. Activité récente */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-6 space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A]">
            {isAr ? 'إجراءات مقترحة' : 'Actions recommandées'}
          </h2>
          {recommendedActions.length === 0 ? (
            <p className="text-sm text-slate-600">
              {isAr ? 'كل شيء مضبوط بشكل جيد في متجرك حالياً.' : 'Votre programme est bien configuré et actif.'}
            </p>
          ) : (
            <div className="space-y-3">
              {recommendedActions.map((act) => (
                <div
                  key={act.title}
                  className="p-4 rounded-[12px] border border-slate-200 bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-[#0F172A]">{act.title}</p>
                    <p className="text-xs text-slate-600">{act.desc}</p>
                  </div>
                  <Link
                    href={act.href}
                    className="inline-flex items-center justify-center h-9 px-3.5 rounded-[10px] bg-white border border-slate-300 text-xs font-semibold text-slate-900 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    {act.cta}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="lg:col-span-6 space-y-4">
          <h2 className="text-base font-semibold text-[#0F172A]">
            {isAr ? 'النشاط الأخير' : 'Activité récente'}
          </h2>
          {recentActivityItems.length === 0 ? (
            <EmptyState
              title={isAr ? 'لا توجد عمليات حديثة' : 'Aucune activité récente'}
              description={
                isAr
                  ? 'ستظهر هنا آخر الأختام والنقاط والمكافآت المسلمة.'
                  : 'Les derniers tampons, points et récompenses validés s’afficheront ici.'
              }
            />
          ) : (
            <ActivityTimeline items={recentActivityItems} />
          )}
        </Card>
      </div>

      {/* 7. Utilisation du quota & 8. État de l'abonnement */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[#0F172A]">
                {isAr ? 'استهلاك سعة البطاقات النشطة' : 'Utilisation du quota de cartes'}
              </h2>
              <p className="text-xs text-slate-500">
                {isAr
                  ? 'تنبيهات تلقائية عند 80% و90% و100%.'
                  : 'Alertes automatiques à 80 %, 90 % et lorsque le quota est atteint.'}
              </p>
            </div>
            <Link
              href="/dashboard/billing#quotas"
              className="text-xs font-semibold text-[#047857] hover:underline whitespace-nowrap"
            >
              {isAr ? 'زيادة السعة' : 'Voir les extensions'}
            </Link>
          </div>

          <div className="space-y-2">
            <div className="flex items-baseline justify-between text-sm">
              <span className="font-semibold text-[#0F172A] tabular-nums">
                {usedCards} / {maxCards} {isAr ? 'بطاقة نشطة' : 'cartes actives'}
              </span>
              <span className="text-xs font-medium text-slate-600 tabular-nums">{quotaPct}%</span>
            </div>
            <ProgressBar
              value={cards.length}
              max={maxCards}
              tone={isQuota100 ? 'danger' : isQuota80 || isQuota90 ? 'warning' : 'success'}
              label={isAr ? 'استهلاك سعة البطاقات' : 'Utilisation du quota de cartes'}
            />
            {queuedCards > 0 && (
              <p className="text-xs font-medium text-[#B91C1C]">
                {isAr
                  ? `${queuedCards} بطاقة جديدة في الانتظار حتى زيادة السعة.`
                  : `${queuedCards} nouvelle(s) carte(s) en attente de déblocage.`}
              </p>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
              {isAr ? 'إشعارات الأسبوع :' : 'Notifications / semaine :'} <strong>{pushSent} / {maxPush}</strong>
            </span>
          </div>
        </Card>

        <Card className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[#0F172A]">
              {isAr ? 'حالة الاشتراك' : 'État de mon abonnement'}
            </h2>
            <Badge
              tone={
                isSubscriptionExpired
                  ? 'danger'
                  : currentMerchant?.subscription_status === 'ACTIVE'
                  ? 'success'
                  : 'warning'
              }
            >
              {isSubscriptionExpired
                ? isAr
                  ? 'منتهٍ'
                  : 'Expiré'
                : currentMerchant?.subscription_status === 'ACTIVE'
                ? isAr
                  ? 'نشط'
                  : 'Actif'
                : isAr
                ? `تجربة (${TRIAL_DAYS} يوماً)`
                : `Essai (${TRIAL_DAYS} j)`}
            </Badge>
          </div>

          <div className="space-y-1 text-sm text-slate-600">
            <p>
              {isAr ? 'الأيام المتبقية :' : 'Jours restants :'}{' '}
              <strong className="text-[#0F172A] tabular-nums">{daysLeft}</strong>
            </p>
            <p>
              {isAr ? 'التكلفة الشهرية الحالية :' : 'Montant mensuel actuel :'}{' '}
              <strong className="text-[#0F172A] tabular-nums" dir="ltr">
                {formatDzd(billingBreakdown.totalDzd, isAr)}
              </strong>
            </p>
          </div>

          <Link
            href="/dashboard/billing"
            className="w-full h-11 rounded-[12px] bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-semibold inline-flex items-center justify-center gap-2"
          >
            <CreditCard className="w-4 h-4 text-[#34D399]" aria-hidden="true" />
            <span>{isAr ? 'إدارة الاشتراك والفاتورة' : 'Gérer mon abonnement'}</span>
          </Link>
        </Card>
      </div>
    </div>
  );
}
