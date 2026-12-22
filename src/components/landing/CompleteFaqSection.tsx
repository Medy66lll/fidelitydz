'use client';

import React, { useState, useMemo } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategoryId } from '@/lib/faqData';
import { SearchBar, Accordion } from '@/components/ui';
import WhatsAppButton from '@/components/WhatsAppButton';
import { FIDELITY_CONTACT_EMAIL } from '@/lib/db';

export default function CompleteFaqSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [category, setCategory] = useState<FaqCategoryId>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const hay = `${item.qFr} ${item.aFr} ${item.qAr} ${item.aAr}`.toLowerCase();
      return hay.includes(q);
    }).map((item) => ({
      id: item.id,
      question: isAr ? item.qAr : item.qFr,
      answer: isAr ? item.aAr : item.aFr,
    }));
  }, [category, query, isAr]);

  return (
    <section id="faq" className="fdz-section bg-[#F8FAFC] border-t border-slate-200">
      <div className="fdz-container max-w-[920px] space-y-8">
        <div className="text-center space-y-3">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'الأسئلة الشائعة' : 'Base de réponses'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr ? 'أجوبة واضحة على جميع تساؤلاتك' : 'Questions fréquentes des commerçants'}
          </h2>
          <p className="text-base text-slate-600">
            {isAr
              ? 'ابحث في الأسئلة أو تصفّح حسب الفئة.'
              : 'Toutes nos réponses sont basées sur les fonctionnalités réellement disponibles dans FidelityDZ.'}
          </p>
        </div>

        {/* Barre de recherche */}
        <SearchBar
          value={query}
          onChange={setQuery}
          label={isAr ? 'ابحث في الأسئلة الشائعة' : 'Rechercher dans la FAQ'}
          placeholder={
            isAr
              ? 'مثال: تطبيق، 100 بطاقة، بريدي موب، كاشير...'
              : 'Rechercher : application, 100 cartes, BaridiMob, caissier...'
          }
        />

        {/* Filtres par catégorie */}
        <div className="flex flex-wrap gap-2" role="group" aria-label={isAr ? 'فئات الأسئلة' : 'Catégories de questions'}>
          {FAQ_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              aria-pressed={category === cat.id}
              className={`min-h-[38px] px-3.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                category === cat.id
                  ? 'bg-[#047857] text-white border-[#047857]'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              {isAr ? cat.labelAr : cat.labelFr}
            </button>
          ))}
        </div>

        {/* Accordéons accessibles */}
        {filteredItems.length > 0 ? (
          <Accordion items={filteredItems} />
        ) : (
          <div className="p-8 rounded-[16px] bg-white border border-slate-200 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-900">
              {isAr ? 'لم يتم العثور على سؤال مطابق.' : 'Aucune question ne correspond à votre recherche.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategory('all');
              }}
              className="text-sm font-semibold text-[#047857] hover:underline"
            >
              {isAr ? 'إعادة عرض جميع الأسئلة' : 'Afficher toutes les questions'}
            </button>
          </div>
        )}

        {/* Bloc contact WhatsApp & e-mail */}
        <div className="rounded-[16px] bg-white border border-slate-200 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-[#0F172A]">
              {isAr ? 'هل لديك سؤال آخر؟' : 'Vous n’avez pas trouvé votre réponse ?'}
            </h3>
            <p className="text-sm text-slate-600">
              {isAr ? 'راسلنا على ' : 'Écrivez-nous à '}
              <a href={`mailto:${FIDELITY_CONTACT_EMAIL}`} className="font-semibold text-[#047857] hover:underline" dir="ltr">
                {FIDELITY_CONTACT_EMAIL}
              </a>
            </p>
          </div>
          <WhatsAppButton variant="inline" source="faq_section" />
        </div>
      </div>
    </section>
  );
}
