'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Card } from '@/components/ui';
import { ShieldCheck, Lock, QrCode, Download } from 'lucide-react';

export default function SecurityPrivacySection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const pillars = isAr
    ? [
        {
          icon: <Lock className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'دخول منفصل للمدير والكاشير',
          desc: 'رمز سري خاص بالكاشير يمنعه من الاطلاع على الإحصائيات أو قائمة الزبائن أو الإعدادات.',
        },
        {
          icon: <QrCode className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'رمز QR متجدد كل دقيقة',
          desc: 'يحدّ من مشاركة لقطات الشاشة القديمة مع مهلة حماية ضد التسجيل المزدوج.',
        },
        {
          icon: <ShieldCheck className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'حماية البيانات الشخصية',
          desc: 'جمع الحد الأدنى فقط (الاسم والهاتف) دون بيع بيانات زبائنك لأي جهة (القانون 18-07).',
        },
        {
          icon: <Download className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'نسخة بياناتك متاحة دائماً',
          desc: 'حمّل قائمة زبائنك كاملة في أي وقت أو اطلب حذف حسابك وبياناتك عبر البريد الإلكتروني.',
        },
      ]
    : [
        {
          icon: <Lock className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'Accès séparé gérant et caissier',
          desc: 'Vos employés utilisent un code PIN caissier sans accès à vos statistiques, vos paramètres ni votre facturation.',
        },
        {
          icon: <QrCode className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'QR code renouvelé chaque minute',
          desc: 'Limite l’utilisation d’anciennes captures d’écran et complète la protection contre les doubles validations.',
        },
        {
          icon: <ShieldCheck className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'Respect de la confidentialité',
          desc: 'Collecte minimale (prénom et téléphone), données cloisonnées par commerce et jamais revendues (Loi 18-07).',
        },
        {
          icon: <Download className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'Vos données vous appartiennent',
          desc: 'Téléchargez votre liste de clients quand vous le souhaitez et exercez votre droit de suppression par e-mail.',
        },
      ];

  return (
    <section className="fdz-section bg-white border-t border-slate-200">
      <div className="fdz-container space-y-10">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'الأمان والخصوصية' : 'Sécurité et confidentialité'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr ? 'بياناتك وبيانات زبائنك محمية' : 'Pensé pour protéger votre commerce et vos clients'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((p) => (
            <Card key={p.title} className="space-y-3 p-5">
              <div className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] flex items-center justify-center">{p.icon}</div>
              <h3 className="text-base font-semibold text-[#0F172A]">{p.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
            </Card>
          ))}
        </div>

        <div className="text-center text-sm text-slate-600">
          <Link href="/privacy" className="font-semibold text-[#047857] hover:underline">
            {isAr ? 'اطلع على سياسة الخصوصية' : 'Consulter notre politique de confidentialité'}
          </Link>
          <span className="mx-3 text-slate-300">•</span>
          <Link href="/terms" className="font-semibold text-[#047857] hover:underline">
            {isAr ? 'اطلع على شروط الاستخدام' : 'Consulter les conditions d’utilisation'}
          </Link>
        </div>
      </div>
    </section>
  );
}
