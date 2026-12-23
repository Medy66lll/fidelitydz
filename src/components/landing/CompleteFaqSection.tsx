'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { FAQ_ITEMS } from '@/lib/faqData';
import { Accordion } from '@/components/ui';

export default function CompleteFaqSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const accordionItems = FAQ_ITEMS.map((item) => ({
    id: item.id,
    question: isAr ? item.qAr : item.qFr,
    answer: isAr ? item.aAr : item.aFr,
  }));

  return (
    <section id="faq" className="fdz-section bg-white border-t border-slate-200">
      <div className="fdz-container">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <p className="text-sm font-semibold text-[#047857]">
              {isAr ? 'الأسئلة الشائعة' : 'Questions fréquentes'}
            </p>
            <h2 className="fdz-h2 text-[#0F172A]">
              {isAr ? 'كل الإجابات الأساسية في دقيقة' : 'Les réponses essentielles avant de commencer'}
            </h2>
          </div>

          <Accordion items={accordionItems} />
        </div>
      </div>
    </section>
  );
}
