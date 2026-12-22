'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { FeatureCard } from '@/components/ui';
import {
  Smartphone,
  Award,
  ShieldCheck,
  WifiOff,
  Download,
  Bell,
  Users,
  BarChart3,
} from 'lucide-react';

export default function FeaturesAndDashboardSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const features = isAr
    ? [
        {
          icon: <Smartphone className="w-5 h-5" aria-hidden="true" />,
          title: 'بطاقة متاحة على هاتف الزبون',
          desc: 'تفتح مباشرة عبر المتصفح مع إمكانية حفظها على الشاشة الرئيسية بدون تحميل أي تطبيق.',
        },
        {
          icon: <Award className="w-5 h-5" aria-hidden="true" />,
          title: 'أختام أو نقاط حسب تجارتك',
          desc: 'نظام أختام للمقاهي والحلاقين أو نظام نقاط حسب قيمة الفاتورة للمطاعم والمحلات.',
        },
        {
          icon: <ShieldCheck className="w-5 h-5" aria-hidden="true" />,
          title: 'حماية ضد التسجيل المزدوج',
          desc: 'حدد مهلة زمنية بين عمليتي مسح، مع رمز QR يتجدد كل دقيقة وحساب كاشير منفصل.',
        },
        {
          icon: <WifiOff className="w-5 h-5" aria-hidden="true" />,
          title: 'مزامنة المشتريات عند انقطاع الإنترنت',
          desc: 'تُحفظ العمليات مؤقتاً عند ضعف الشبكة وتتم مزامنتها تلقائياً عند عودة الاتصال.',
        },
        {
          icon: <Bell className="w-5 h-5" aria-hidden="true" />,
          title: 'إشعارات على الهاتف وعروض موجهة',
          desc: 'وجّه عروضاً للجميع أو لأكثر الزبائن وفاءً أو لمن لم يزُر محلك منذ 30 يوماً.',
        },
        {
          icon: <Download className="w-5 h-5" aria-hidden="true" />,
          title: 'تحميل قائمة زبائنك في أي وقت',
          desc: 'بيانات زبائنك ملك لك: يمكنك تحميل القائمة الكاملة بصيغة متوافقة مع Excel.',
        },
      ]
    : [
        {
          icon: <Smartphone className="w-5 h-5" aria-hidden="true" />,
          title: 'Carte accessible sur téléphone',
          desc: 'Ouverture immédiate dans le navigateur et ajout possible sur l’écran d’accueil, sans application à installer.',
        },
        {
          icon: <Award className="w-5 h-5" aria-hidden="true" />,
          title: 'Tampons ou fidélité par points',
          desc: 'Choisissez des tampons par visite ou des points selon le montant dépensé, avec paliers personnalisables.',
        },
        {
          icon: <ShieldCheck className="w-5 h-5" aria-hidden="true" />,
          title: 'Protection contre les doubles validations',
          desc: 'Délai anti-doublon réglable, QR code renouvelé chaque minute et accès caissier séparé par code PIN.',
        },
        {
          icon: <WifiOff className="w-5 h-5" aria-hidden="true" />,
          title: 'Synchronisation des achats sans connexion',
          desc: 'Si Internet coupe en caisse, les achats restent en attente et se synchronisent dès le retour du réseau.',
        },
        {
          icon: <Bell className="w-5 h-5" aria-hidden="true" />,
          title: 'Notifications sur le téléphone',
          desc: 'Publiez des offres ciblées pour tous vos clients, vos habitués ou les clients absents depuis 30 jours.',
        },
        {
          icon: <Download className="w-5 h-5" aria-hidden="true" />,
          title: 'Télécharger la liste des clients',
          desc: 'Votre base clients vous appartient : exportez-la à tout moment dans un fichier compatible Excel.',
        },
      ];

  return (
    <section id="fonctionnalites" className="fdz-section bg-[#F8FAFC] border-b border-slate-200">
      <div className="fdz-container space-y-12">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'أدوات عملية ومفهومة' : 'Fonctionnalités principales'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr
              ? 'كل ما تحتاجه لتسيير ولاء زبائنك بسهولة'
              : 'L’essentiel pour fidéliser sans vous perdre dans la technique'}
          </h2>
        </div>

        {/* Bento Grid sobre */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feat, idx) => (
            <FeatureCard key={idx} icon={feat.icon} title={feat.title} description={feat.desc} />
          ))}
        </div>

        {/* Présentation claire du tableau de bord */}
        <div className="rounded-[20px] bg-white border border-slate-200 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="fdz-h3 text-[#0F172A]">
              {isAr
                ? 'لوحة تحكم تساعدك على اتخاذ القرار'
                : 'Un tableau de bord pensé pour agir vite'}
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {isAr
                ? 'لا يكتفي بعرض الأرقام: يوضح لك الزبائن الغائبين، استهلاك باقة البطاقات وحالة اشتراكك مع أزرار واضحة للعمل فوراً.'
                : 'En un coup d’œil, consultez vos clients actifs, ceux qui ne sont pas revenus depuis 30 jours, l’état de votre quota de cartes et les actions recommandées.'}
            </p>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'متابعة الزبائن النشطين والغائبين منذ 30 يوماً'
                    : 'Clients actifs, revenus et inactifs depuis 30 jours'}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'تنبيهات واضحة عند 80% و90% و100% من الحد'
                    : 'Alertes claires de quota à 80 %, 90 % et 100 %'}
                </span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[
              { labelFr: 'Clients inscrits', labelAr: 'الزبائن المسجلون', noteFr: 'Total réel', noteAr: 'العدد الفعلي' },
              { labelFr: 'Clients actifs', labelAr: 'الزبائن النشطون', noteFr: 'Moins de 30 j', noteAr: 'آخر 30 يوماً' },
              { labelFr: 'Clients revenus', labelAr: 'الزبائن العائدون', noteFr: '2 visites ou plus', noteAr: 'زيارتان فأكثر' },
              { labelFr: 'Achats enregistrés', labelAr: 'المشتريات المسجلة', noteFr: 'Historique clair', noteAr: 'سجل واضح' },
              { labelFr: 'Récompenses remises', labelAr: 'المكافآت المسلمة', noteFr: 'Suivi exact', noteAr: 'متابعة دقيقة' },
              { labelFr: 'Clients inactifs', labelAr: 'الزبائن الغائبون', noteFr: 'À relancer (+30 j)', noteAr: 'للتذكير (+30 يوم)' },
            ].map((item) => (
              <div key={item.labelFr} className="rounded-[12px] bg-[#F8FAFC] border border-slate-200 p-4 space-y-1">
                <p className="text-xs font-semibold text-[#0F172A]">{isAr ? item.labelAr : item.labelFr}</p>
                <p className="text-[11px] text-slate-500">{isAr ? item.noteAr : item.noteFr}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
