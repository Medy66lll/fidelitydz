'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import LoyaltyPassSimulator from '@/components/LoyaltyPassSimulator';
import { Button, Badge, Card, Input, Select, Tabs, Alert } from '@/components/ui';
import { trackEvent } from '@/lib/analytics';
import {
  LayoutDashboard,
  ScanLine,
  Smartphone,
  RotateCcw,
  Plus,
  Gift,
  CheckCircle2,
  Send,
  Users,
  Award,
  ShoppingBag,
  ArrowRight,
  Info,
} from 'lucide-react';

type DemoRole = 'manager' | 'cashier' | 'customer';

interface DemoClient {
  id: string;
  name: string;
  phoneMasked: string;
  stamps: number;
  points: number;
  visits: number;
  rewardsAvailable: number;
  lastVisitLabelFr: string;
  lastVisitLabelAr: string;
  inactiveDays: number;
}

interface DemoHistoryItem {
  id: string;
  clientName: string;
  labelFr: string;
  labelAr: string;
  time: string;
}

export interface InteractiveSandboxDemoProps {
  defaultProgramType?: 'STAMPS' | 'POINTS';
  defaultBusinessNameFr?: string;
  defaultBusinessNameAr?: string;
  defaultRewardFr?: string;
  defaultRewardAr?: string;
  defaultStampsRequired?: number;
  defaultPrimaryColor?: string;
  initialRole?: DemoRole;
  compact?: boolean;
}

const COLOR_PRESETS = [
  { name: 'Émeraude', primary: '#059669', bg: '#0F172A' },
  { name: 'Forêt', primary: '#047857', bg: '#1E293B' },
  { name: 'Ardoise', primary: '#0F172A', bg: '#334155' },
  { name: 'Ambre', primary: '#D97706', bg: '#0F172A' },
];

function createInitialClients(stampsReq: number): DemoClient[] {
  return [
    {
      id: 'c1',
      name: 'Amine (démo)',
      phoneMasked: '0550 •• •• 12',
      stamps: Math.max(1, stampsReq - 2),
      points: 85,
      visits: Math.max(2, stampsReq - 2),
      rewardsAvailable: 0,
      lastVisitLabelFr: 'Aujourd’hui',
      lastVisitLabelAr: 'اليوم',
      inactiveDays: 0,
    },
    {
      id: 'c2',
      name: 'Sarah (démo)',
      phoneMasked: '0661 •• •• 48',
      stamps: stampsReq,
      points: 130,
      visits: stampsReq + 2,
      rewardsAvailable: 1,
      lastVisitLabelFr: 'Il y a 3 jours',
      lastVisitLabelAr: 'منذ 3 أيام',
      inactiveDays: 3,
    },
    {
      id: 'c3',
      name: 'Karim (démo)',
      phoneMasked: '0770 •• •• 95',
      stamps: 2,
      points: 30,
      visits: 2,
      rewardsAvailable: 0,
      lastVisitLabelFr: 'Il y a 38 jours',
      lastVisitLabelAr: 'منذ 38 يوماً',
      inactiveDays: 38,
    },
  ];
}

export default function InteractiveSandboxDemo({
  defaultProgramType = 'STAMPS',
  defaultBusinessNameFr = 'Café El Bahdja (Démo)',
  defaultBusinessNameAr = 'مقهى البهجة (تجريبي)',
  defaultRewardFr = '10e café offert',
  defaultRewardAr = 'القهوة العاشرة مجاناً',
  defaultStampsRequired = 9,
  defaultPrimaryColor = '#059669',
  initialRole = 'cashier',
  compact = false,
}: InteractiveSandboxDemoProps) {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [role, setRole] = useState<DemoRole>(initialRole);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Configuration programme (partagée entre Gérant, Caissier et Client)
  const [businessName, setBusinessName] = useState(isAr ? defaultBusinessNameAr : defaultBusinessNameFr);
  const [programType, setProgramType] = useState<'STAMPS' | 'POINTS'>(defaultProgramType);
  const [stampsRequired, setStampsRequired] = useState(defaultStampsRequired);
  const [rewardTitle, setRewardTitle] = useState(isAr ? defaultRewardAr : defaultRewardFr);
  const [primaryColor, setPrimaryColor] = useState(defaultPrimaryColor);
  const [backgroundColor, setBackgroundColor] = useState('#0F172A');

  // Données fictives strictement isolées (aucun appel réseau / aucune DB)
  const [clients, setClients] = useState<DemoClient[]>(() => createInitialClients(defaultStampsRequired));
  const [selectedClientId, setSelectedClientId] = useState('c1');
  const [purchaseAmount, setPurchaseAmount] = useState('1200');
  const [feedback, setFeedback] = useState<{ text: string; tone: 'success' | 'info' } | null>(null);
  const [remindersSent, setRemindersSent] = useState<string[]>([]);
  const [history, setHistory] = useState<DemoHistoryItem[]>([
    {
      id: 'h1',
      clientName: 'Sarah (démo)',
      labelFr: 'Récompense prête à utiliser',
      labelAr: 'مكافأة جاهزة للاستعمال',
      time: '10:15',
    },
    {
      id: 'h2',
      clientName: 'Amine (démo)',
      labelFr: '+1 tampon validé en caisse',
      labelAr: '+1 ختم مسجل في الكاشير',
      time: '09:42',
    },
  ]);

  const activeClient = useMemo(
    () => clients.find((c) => c.id === selectedClientId) || clients[0],
    [clients, selectedClientId]
  );

  const markInteracted = (nextRole?: DemoRole) => {
    if (!hasInteracted) {
      setHasInteracted(true);
      trackEvent('demo_start', { role: nextRole || role });
    }
  };

  const handleRoleChange = (nextRole: DemoRole) => {
    markInteracted(nextRole);
    setRole(nextRole);
    setFeedback(null);
  };

  const handleReset = () => {
    setBusinessName(isAr ? defaultBusinessNameAr : defaultBusinessNameFr);
    setProgramType(defaultProgramType);
    setStampsRequired(defaultStampsRequired);
    setRewardTitle(isAr ? defaultRewardAr : defaultRewardFr);
    setPrimaryColor(defaultPrimaryColor);
    setBackgroundColor('#0F172A');
    setClients(createInitialClients(defaultStampsRequired));
    setSelectedClientId('c1');
    setPurchaseAmount('1200');
    setRemindersSent([]);
    setFeedback({
      tone: 'info',
      text: isAr ? 'تمت إعادة ضبط التجربة بنجاح.' : 'La démonstration a été réinitialisée.',
    });
    setHistory([
      {
        id: 'h1',
        clientName: 'Sarah (démo)',
        labelFr: 'Récompense prête à utiliser',
        labelAr: 'مكافأة جاهزة للاستعمال',
        time: '10:15',
      },
    ]);
  };

  const timeNow = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const handleAddStampOrPoints = () => {
    markInteracted();
    if (programType === 'STAMPS') {
      setClients((prev) =>
        prev.map((c) => {
          if (c.id !== activeClient.id) return c;
          const nextStamps = c.stamps + 1;
          const unlocked = nextStamps >= stampsRequired;
          return {
            ...c,
            stamps: unlocked ? stampsRequired : nextStamps,
            visits: c.visits + 1,
            rewardsAvailable: unlocked ? c.rewardsAvailable + (c.stamps < stampsRequired ? 1 : 0) : c.rewardsAvailable,
            lastVisitLabelFr: 'À l’instant',
            lastVisitLabelAr: 'الآن',
            inactiveDays: 0,
          };
        })
      );
      setHistory((prev) => [
        {
          id: `h_${Date.now()}`,
          clientName: activeClient.name,
          labelFr: '+1 tampon ajouté (démo)',
          labelAr: '+1 ختم تمت إضافته (تجريبي)',
          time: timeNow(),
        },
        ...prev.slice(0, 4),
      ]);
      setFeedback({
        tone: 'success',
        text: isAr
          ? `تمت إضافة ختم لبطاقة ${activeClient.name}. افتح تبويب «الزبون» لمشاهدة التحديث فوراً.`
          : `1 tampon ajouté pour ${activeClient.name}. Passez à l’onglet « Client » pour voir la mise à jour instantanée.`,
      });
    } else {
      const amount = Math.max(100, Number(purchaseAmount) || 0);
      const addedPoints = Math.max(1, Math.floor(amount / 100));
      setClients((prev) =>
        prev.map((c) => {
          if (c.id !== activeClient.id) return c;
          const nextPoints = c.points + addedPoints;
          return {
            ...c,
            points: nextPoints,
            visits: c.visits + 1,
            rewardsAvailable: nextPoints >= 100 ? Math.max(1, c.rewardsAvailable) : c.rewardsAvailable,
            lastVisitLabelFr: 'À l’instant',
            lastVisitLabelAr: 'الآن',
            inactiveDays: 0,
          };
        })
      );
      setHistory((prev) => [
        {
          id: `h_${Date.now()}`,
          clientName: activeClient.name,
          labelFr: `+${addedPoints} points ajoutés (${amount} DZD)`,
          labelAr: `+${addedPoints} نقطة (${amount} دج)`,
          time: timeNow(),
        },
        ...prev.slice(0, 4),
      ]);
      setFeedback({
        tone: 'success',
        text: isAr
          ? `تمت إضافة ${addedPoints} نقطة لبطاقة ${activeClient.name}.`
          : `+${addedPoints} points crédités pour ${activeClient.name}.`,
      });
    }
    trackEvent('demo_complete', { role: 'cashier' });
  };

  const handleRedeemReward = () => {
    markInteracted();
    setClients((prev) =>
      prev.map((c) => {
        if (c.id !== activeClient.id) return c;
        return {
          ...c,
          stamps: programType === 'STAMPS' ? 0 : c.stamps,
          points: programType === 'POINTS' ? Math.max(0, c.points - 100) : c.points,
          rewardsAvailable: Math.max(0, c.rewardsAvailable - 1),
        };
      })
    );
    setHistory((prev) => [
      {
        id: `h_${Date.now()}`,
        clientName: activeClient.name,
        labelFr: `Récompense remise : ${rewardTitle}`,
        labelAr: `تم تسليم المكافأة: ${rewardTitle}`,
        time: timeNow(),
      },
      ...prev.slice(0, 4),
    ]);
    setFeedback({
      tone: 'success',
      text: isAr
        ? `تم تأكيد تسليم المكافأة (${rewardTitle}) في التجربة.`
        : `Récompense « ${rewardTitle} » validée et remise (simulation).`,
    });
  };

  const handleSimulateReminder = (client: DemoClient) => {
    markInteracted();
    setRemindersSent((prev) => (prev.includes(client.id) ? prev : [...prev, client.id]));
    setFeedback({
      tone: 'info',
      text: isAr
        ? `محاكاة: تم تجهيز رسالة تذكير لـ ${client.name} (لم يتم إرسال أي رسالة حقيقية).`
        : `Simulation : message de relance préparé pour ${client.name} (aucun message réel envoyé).`,
    });
  };

  const totalVisits = clients.reduce((sum, c) => sum + c.visits, 0);
  const inactiveClients = clients.filter((c) => c.inactiveDays >= 30);
  const rewardReady =
    activeClient.rewardsAvailable > 0 ||
    (programType === 'STAMPS' ? activeClient.stamps >= stampsRequired : activeClient.points >= 100);

  return (
    <div className="space-y-5">
      {/* Bandeau d'isolation clair */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-[12px] bg-[#F1F5F9] border border-slate-200">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
          <Info className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
          <span>
            {isAr
              ? 'بيئة تجربة معزولة — جميع البيانات هنا تجريبية ولا يتم إرسال أي رسالة حقيقية.'
              : 'Démonstration isolée — données fictives uniquement, aucun envoi ni paiement réel.'}
          </span>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0F172A] px-3 py-1.5 rounded-[8px] bg-white border border-slate-300 shrink-0 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isAr ? 'إعادة ضبط التجربة' : 'Réinitialiser la démonstration'}</span>
        </button>
      </div>

      {/* Sélecteur des 3 rôles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <Tabs<DemoRole>
          ariaLabel={isAr ? 'اختر دور التجربة' : 'Choisir un rôle de démonstration'}
          activeId={role}
          onChange={handleRoleChange}
          items={[
            {
              id: 'manager',
              label: isAr ? 'المدير' : 'Gérant',
              icon: <LayoutDashboard className="w-4 h-4" aria-hidden="true" />,
            },
            {
              id: 'cashier',
              label: isAr ? 'الكاشير' : 'Caissier',
              icon: <ScanLine className="w-4 h-4" aria-hidden="true" />,
            },
            {
              id: 'customer',
              label: isAr ? 'الزبون' : 'Client',
              icon: <Smartphone className="w-4 h-4" aria-hidden="true" />,
            },
          ]}
        />

        <span className="text-xs font-medium text-slate-600">
          {isAr
            ? 'أي تغيير في دور ينعكس مباشرة في الأدوار الأخرى.'
            : 'Chaque action est synchronisée en direct entre les 3 rôles.'}
        </span>
      </div>

      {feedback && (
        <Alert tone={feedback.tone === 'success' ? 'success' : 'info'}>
          {feedback.text}
        </Alert>
      )}

      {/* Corps interactif selon le rôle */}
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start ${compact ? '' : 'pt-1'}`}>
        <div className="lg:col-span-7">
          {role === 'manager' && (
            <Card className="space-y-6">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {isAr ? 'لوحة تحكم المدير (تجريبية)' : 'Tableau de bord gérant (démo)'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'اضبط البرنامج وشاهد التغيير مباشرة على بطاقة الزبون.'
                      : 'Configurez votre programme et voyez la carte client se mettre à jour à droite.'}
                  </p>
                </div>
                <Badge tone="neutral">{isAr ? 'بيانات تجريبية' : 'Données fictives'}</Badge>
              </div>

              {/* KPIs fictifs clairement identifiés */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 rounded-[12px] bg-[#F8FAFC] border border-slate-200">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Users className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                    <span>{isAr ? 'زبائن' : 'Clients'}</span>
                  </div>
                  <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">{clients.length}</p>
                </div>
                <div className="p-3 rounded-[12px] bg-[#F8FAFC] border border-slate-200">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <ShoppingBag className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                    <span>{isAr ? 'زيارات' : 'Visites'}</span>
                  </div>
                  <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">{totalVisits}</p>
                </div>
                <div className="p-3 rounded-[12px] bg-[#F8FAFC] border border-slate-200">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600">
                    <Award className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                    <span>{isAr ? 'غائبون' : 'Inactifs'}</span>
                  </div>
                  <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">{inactiveClients.length}</p>
                </div>
              </div>

              {/* Paramètres live */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input
                  id="demo-biz-name"
                  label={isAr ? 'اسم المحل' : 'Nom affiché sur la carte'}
                  value={businessName}
                  onChange={(e) => {
                    markInteracted();
                    setBusinessName(e.target.value);
                  }}
                />
                <Select
                  id="demo-program-type"
                  label={isAr ? 'نوع البرنامج' : 'Type de fidélité'}
                  value={programType}
                  onChange={(e) => {
                    markInteracted();
                    setProgramType(e.target.value as 'STAMPS' | 'POINTS');
                  }}
                >
                  <option value="STAMPS">{isAr ? 'نظام الأختام' : 'Fidélité par tampons'}</option>
                  <option value="POINTS">{isAr ? 'نظام النقاط' : 'Fidélité par points'}</option>
                </Select>
                <Input
                  id="demo-reward-title"
                  label={isAr ? 'عنوان المكافأة' : 'Récompense offerte'}
                  value={rewardTitle}
                  onChange={(e) => {
                    markInteracted();
                    setRewardTitle(e.target.value);
                  }}
                />
                {programType === 'STAMPS' && (
                  <Select
                    id="demo-stamps-req"
                    label={isAr ? 'عدد الأختام المطلوب' : 'Tampons avant la récompense'}
                    value={String(stampsRequired)}
                    onChange={(e) => {
                      markInteracted();
                      setStampsRequired(Number(e.target.value));
                    }}
                  >
                    {[5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {isAr ? 'أختام' : 'tampons'}
                      </option>
                    ))}
                  </Select>
                )}
              </div>

              {/* Couleurs */}
              <div className="space-y-2">
                <span className="block text-sm font-medium text-slate-800">
                  {isAr ? 'لون البطاقة' : 'Couleurs de la carte'}
                </span>
                <div className="flex flex-wrap gap-2">
                  {COLOR_PRESETS.map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => {
                        markInteracted();
                        setPrimaryColor(preset.primary);
                        setBackgroundColor(preset.bg);
                      }}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-[10px] border text-xs font-medium transition-colors ${
                        primaryColor === preset.primary && backgroundColor === preset.bg
                          ? 'border-[#047857] bg-[#ECFDF5] text-[#064E3B]'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white shadow-sm"
                        style={{ backgroundColor: preset.primary }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Clients fictifs + relance simulée */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <h4 className="text-sm font-semibold text-slate-900">
                  {isAr ? 'قائمة الزبائن التجريبيين' : 'Clients fictifs de démonstration'}
                </h4>
                <div className="divide-y divide-slate-100 border border-slate-200 rounded-[12px] overflow-hidden">
                  {clients.map((c) => {
                    const alreadyReminded = remindersSent.includes(c.id);
                    return (
                      <div key={c.id} className="p-3 bg-white flex flex-wrap items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-900">{c.name}</p>
                          <p className="text-xs text-slate-500">
                            <span dir="ltr">{c.phoneMasked}</span> • {isAr ? c.lastVisitLabelAr : c.lastVisitLabelFr}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge tone={c.inactiveDays >= 30 ? 'warning' : 'success'}>
                            {programType === 'STAMPS' ? `${c.stamps}/${stampsRequired}` : `${c.points} pts`}
                          </Badge>
                          {c.inactiveDays >= 30 && (
                            <button
                              type="button"
                              onClick={() => handleSimulateReminder(c)}
                              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-[8px] border border-emerald-200 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]"
                            >
                              <Send className="w-3 h-3" aria-hidden="true" />
                              <span>
                                {alreadyReminded
                                  ? isAr
                                    ? 'تمت المحاكاة'
                                    : 'Relance simulée'
                                  : isAr
                                  ? 'محاكاة تذكير'
                                  : 'Simuler une relance'}
                              </span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          )}

          {role === 'cashier' && (
            <Card className="space-y-5">
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {isAr ? 'واجهة الكاشير السريعة (تجريبية)' : 'Écran caissier rapide (démo)'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {isAr
                      ? 'اختر زبوناً تجريبياً وأضف ختماً أو نقاطاً بضغطة واحدة.'
                      : 'Sélectionnez une carte de démonstration puis validez un achat ou une récompense.'}
                  </p>
                </div>
                <Badge tone="brand">{isAr ? 'محاكاة' : 'Simulation'}</Badge>
              </div>

              {/* Sélection de carte de démo */}
              <div className="space-y-2">
                <span className="block text-sm font-medium text-slate-800">
                  {isAr ? '1. البطاقة الممسوحة :' : '1. Carte identifiée (scan simulé) :'}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {clients.map((c) => {
                    const selected = c.id === activeClient.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          markInteracted();
                          setSelectedClientId(c.id);
                          setFeedback(null);
                        }}
                        className={`p-3 rounded-[12px] border text-start transition-colors ${
                          selected
                            ? 'border-[#047857] bg-[#ECFDF5]'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <p className="text-sm font-semibold text-slate-900 truncate">{c.name}</p>
                        <p className="text-xs text-slate-500 tabular-nums mt-0.5" dir="ltr">
                          {c.phoneMasked}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Résumé client identifié */}
              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-slate-200 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-slate-900">{activeClient.name}</p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    {programType === 'STAMPS'
                      ? isAr
                        ? `التقدم الحالي: ${activeClient.stamps} من ${stampsRequired} أختام`
                        : `Progression : ${activeClient.stamps} / ${stampsRequired} tampons`
                      : isAr
                      ? `الرصيد الحالي: ${activeClient.points} نقطة`
                      : `Solde actuel : ${activeClient.points} points`}
                  </p>
                </div>
                {rewardReady ? (
                  <Badge tone="warning">
                    <Gift className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'مكافأة متاحة' : 'Récompense disponible'}</span>
                  </Badge>
                ) : (
                  <Badge tone="neutral">{isAr ? 'قيد التقدم' : 'En cours'}</Badge>
                )}
              </div>

              {/* Actions caissier */}
              {programType === 'POINTS' && (
                <Input
                  id="demo-purchase-amount"
                  type="number"
                  inputMode="numeric"
                  min={100}
                  step={100}
                  label={isAr ? 'مبلغ الشراء (دج)' : 'Montant de l’achat (DZD)'}
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  helper={
                    isAr
                      ? '1 نقطة مقابل كل 100 دج'
                      : 'Exemple : 1 point crédité pour 100 DZD d’achat'
                  }
                />
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  size="lg"
                  fullWidth
                  leftIcon={<Plus className="w-5 h-5" aria-hidden="true" />}
                  onClick={handleAddStampOrPoints}
                >
                  {programType === 'STAMPS'
                    ? isAr
                      ? 'إضافة ختم (+1)'
                      : 'Ajouter 1 tampon'
                    : isAr
                    ? `إضافة نقاط (+${Math.max(1, Math.floor((Number(purchaseAmount) || 0) / 100))})`
                    : `Ajouter +${Math.max(1, Math.floor((Number(purchaseAmount) || 0) / 100))} points`}
                </Button>

                {rewardReady && (
                  <Button
                    variant="secondary"
                    size="lg"
                    fullWidth
                    leftIcon={<Gift className="w-5 h-5 text-[#047857]" aria-hidden="true" />}
                    onClick={handleRedeemReward}
                  >
                    {isAr ? 'تسليم المكافأة' : 'Valider la récompense'}
                  </Button>
                )}
              </div>

              {/* Historique récent */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <h4 className="text-xs font-semibold text-slate-500">
                  {isAr ? 'آخر العمليات التجريبية' : 'Dernières actions simulées'}
                </h4>
                <ul className="space-y-1.5">
                  {history.slice(0, 3).map((item) => (
                    <li key={item.id} className="flex items-center justify-between text-xs text-slate-700">
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                        <span>
                          <strong>{item.clientName}</strong> — {isAr ? item.labelAr : item.labelFr}
                        </span>
                      </span>
                      <span className="text-slate-400 tabular-nums" dir="ltr">
                        {item.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          )}

          {role === 'customer' && (
            <Card className="space-y-5">
              <div className="space-y-1 border-b border-slate-100 pb-4">
                <h3 className="text-lg font-semibold text-slate-900">
                  {isAr ? 'تجربة الزبون على هاتفه' : 'Ce que voit votre client sur son téléphone'}
                </h3>
                <p className="text-sm text-slate-600">
                  {isAr
                    ? 'بطاقة واضحة بدون تحميل أي تطبيق، يتجدد فيها التقدم مباشرة بعد كل شراء.'
                    : 'Sa carte s’ouvre dans son navigateur, affiche sa progression et lui rappelle sa prochaine récompense.'}
                </p>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-slate-800">
                  {isAr ? 'معاينة بطاقة :' : 'Prévisualiser la carte de :'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {clients.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedClientId(c.id)}
                      className={`px-3.5 py-2 rounded-[10px] text-sm font-medium border transition-colors ${
                        c.id === activeClient.id
                          ? 'bg-[#047857] text-white border-[#047857]'
                          : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-[12px] bg-[#F8FAFC] border border-slate-200 space-y-2 text-sm text-slate-700">
                <p>
                  <strong>{isAr ? 'المكافأة القادمة :' : 'Récompense :'}</strong> {rewardTitle}
                </p>
                <p>
                  <strong>{isAr ? 'الحالة :' : 'Statut :'}</strong>{' '}
                  {rewardReady
                    ? isAr
                      ? 'المكافأة جاهزة للاستعمال عند الصندوق'
                      : 'Récompense débloquée et prête à être utilisée en caisse'
                    : programType === 'STAMPS'
                    ? isAr
                      ? `متبقٍ ${Math.max(0, stampsRequired - activeClient.stamps)} أختام`
                      : `Encore ${Math.max(0, stampsRequired - activeClient.stamps)} tampon(s) avant la récompense`
                    : isAr
                    ? `رصيدك الحالي ${activeClient.points} نقطة`
                    : `Solde actuel de ${activeClient.points} points`}
                </p>
              </div>

              {rewardReady && (
                <Button
                  size="md"
                  variant="secondary"
                  leftIcon={<Gift className="w-4 h-4 text-[#047857]" aria-hidden="true" />}
                  onClick={handleRedeemReward}
                >
                  {isAr ? 'محاكاة استعمال المكافأة' : 'Simuler l’utilisation de la récompense'}
                </Button>
              )}
            </Card>
          )}
        </div>

        {/* Colonne aperçu carte réelle en direct */}
        <div className="lg:col-span-5 flex flex-col items-center gap-4">
          <LoyaltyPassSimulator
            businessName={businessName}
            programType={programType}
            stampsCount={activeClient.stamps}
            stampsRequired={stampsRequired}
            pointsCount={activeClient.points}
            rewardTitleFr={rewardTitle}
            rewardTitleAr={rewardTitle}
            primaryColor={primaryColor}
            backgroundColor={backgroundColor}
            customerName={activeClient.name}
            customerPhone={activeClient.phoneMasked}
            qrToken={`demo-${activeClient.id}`}
            isArabic={isAr}
          />
          <p className="text-xs text-slate-500 text-center">
            {isAr ? 'بطاقة تجريبية — تتحدث فوراً مع كل إجراء' : 'Aperçu en direct — réagit à chaque action'}
          </p>
        </div>
      </div>

      {/* CTA final du parcours */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-[16px] bg-[#ECFDF5] border border-emerald-200">
        <div className="space-y-1 text-center sm:text-start">
          <p className="text-base font-semibold text-[#0F172A]">
            {isAr
              ? 'جاهز لتجربة FidelityDZ مع زبائنك الحقيقيين؟'
              : 'Prêt à lancer la même carte dans votre commerce ?'}
          </p>
          <p className="text-sm text-slate-700">
            {isAr
              ? '30 يوماً مجاناً بدون التزام وبدون وسيلة دفع مسبقة.'
              : '30 jours d’essai gratuit, sans engagement et sans moyen de paiement requis.'}
          </p>
        </div>
        <Link
          href="/register"
          onClick={() => trackEvent('trial_cta_click', { source: 'interactive_demo' })}
          className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
        >
          <span>{isAr ? 'جرّب مجاناً لمدة 30 يوماً' : 'Essayer gratuitement pendant 30 jours'}</span>
          <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
