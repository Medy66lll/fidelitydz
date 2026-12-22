'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Card } from '@/components/ui';
import { XCircle, CheckCircle2 } from 'lucide-react';

export default function ProblemsSolutionsSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const items = isAr
    ? [
        {
          problem: 'البطاقات الورقية تضيع أو تُنسى في البيت',
          solution: 'تبقى بطاقة الزبون دائماً داخل هاتفه بدون تحميل أي تطبيق.',
        },
        {
          problem: 'الكثير من الزبائن يشترون مرة واحدة ولا يعودون',
          solution: 'مكافأة واضحة وتذكير بسيط يشجعانهم على العودة إليك قبل المنافس.',
        },
        {
          problem: 'لا تعرف من هم زبائنك الأوفياء أو الغائبون',
          solution: 'قائمة زبائن منظمة مع تحديد تلقائي لمن لم يزُر محلك منذ 30 يوماً.',
        },
      ]
    : [
        {
          problem: 'Les cartes en carton sont perdues, abîmées ou oubliées',
          solution: 'La carte reste toujours dans le téléphone du client, sans application à installer.',
        },
        {
          problem: 'Des clients passent une fois puis ne reviennent plus',
          solution: 'Une récompense visible motive naturellement à revenir chez vous plutôt qu’ailleurs.',
        },
        {
          problem: 'Impossible de savoir quels habitués ont disparu',
          solution: 'Votre liste clients repère ceux qui ne sont pas venus depuis 30 jours pour les relancer.',
        },
      ];

  return (
    <section className="fdz-section bg-white">
      <div className="fdz-container">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr
              ? 'لماذا يتخلى التجار عن البطاقات الورقية؟'
              : 'Ce que FidelityDZ change concrètement pour votre commerce'}
          </h2>
          <p className="text-base text-slate-600">
            {isAr
              ? 'بدلاً من تعقيدات تقنية لا تحتاجها، إليك الحلول التي تهم مبيعاتك اليومية.'
              : 'Moins de clients perdus, plus de retours réguliers, sans complication au comptoir.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <Card key={idx} className="space-y-4">
              <div className="flex items-start gap-2.5 text-sm text-slate-600 pb-4 border-b border-slate-100">
                <XCircle className="w-5 h-5 text-[#B91C1C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.problem}</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm font-medium text-[#0F172A]">
                <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item.solution}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
