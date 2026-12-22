'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { QrCode, Smartphone, CheckCircle2 } from 'lucide-react';

export default function HowItWorksSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const steps = isAr
    ? [
        {
          number: '1',
          icon: <QrCode className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'ضع ملصق رمز QR عند الكاونتر',
          desc: 'أنشئ حسابك، خصص بطاقتك وحمّل الملصق الجاهز للطباعة في دقائق قليلة.',
        },
        {
          number: '2',
          icon: <Smartphone className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'يمسح الزبون ويكتب رقمه فقط',
          desc: 'بدون تحميل تطبيق وبدون كلمة سر. تفتح بطاقته مباشرة على هاتفه مع مكافأة الترحيب.',
        },
        {
          number: '3',
          icon: <CheckCircle2 className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'سجّل الشراء وسلّم المكافأة',
          desc: 'يمسح الكاشير بطاقة الزبون لإضافة ختم أو نقاط ويسلّم الهدية عندما تكتمل.',
        },
      ]
    : [
        {
          number: '1',
          icon: <QrCode className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'Affichez votre QR code en caisse',
          desc: 'Configurez votre récompense, personnalisez votre carte et téléchargez votre affiche prête à imprimer.',
        },
        {
          number: '2',
          icon: <Smartphone className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'Le client scanne et obtient sa carte',
          desc: 'Il saisit simplement son prénom et son numéro 05/06/07. Aucun téléchargement ni mot de passe.',
        },
        {
          number: '3',
          icon: <CheckCircle2 className="w-5 h-5 text-[#047857]" aria-hidden="true" />,
          title: 'Validez ses achats et récompensez-le',
          desc: 'En caisse, scannez sa carte pour ajouter un tampon ou des points, puis validez le cadeau débloqué.',
        },
      ];

  return (
    <section id="fonctionnement" className="fdz-section bg-white border-b border-slate-200/80">
      <div className="fdz-container">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'بسيط لكل من الكاشير والزبون' : 'Fonctionnement en 3 étapes'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr ? 'ابدأ خلال دقائق بدون تعقيد' : 'Comment ça marche dans votre commerce'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-[16px] border border-slate-200 bg-[#F8FAFC] p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <span className="w-9 h-9 rounded-full bg-[#0F172A] text-white text-sm font-bold flex items-center justify-center">
                  {step.number}
                </span>
                <div className="w-10 h-10 rounded-[10px] bg-white border border-slate-200 flex items-center justify-center">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-[#0F172A]">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
