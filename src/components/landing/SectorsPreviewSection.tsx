'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { SECTORS_DATA, SectorConfig } from '@/lib/sectorsData';
import {
  Coffee,
  Utensils,
  Flame,
  Croissant,
  Scissors,
  Sparkles,
  Shirt,
  Droplets,
  Car,
  Dumbbell,
  ShoppingBasket,
  Store,
  ArrowRight,
} from 'lucide-react';

export function SectorIcon({ iconKey, className = 'w-5 h-5' }: { iconKey: SectorConfig['iconKey']; className?: string }) {
  const icons = {
    Coffee,
    Utensils,
    Flame,
    Croissant,
    Scissors,
    Sparkles,
    Shirt,
    Droplets,
    Car,
    Dumbbell,
    ShoppingBasket,
    Store,
  };
  const Icon = icons[iconKey] || Store;
  return <Icon className={className} aria-hidden="true" />;
}

export default function SectorsPreviewSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <section id="metiers" className="fdz-section bg-white border-y border-slate-200">
      <div className="fdz-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-[#047857]">
              {isAr ? 'حلول حسب النشاط' : 'Solutions par métier'}
            </p>
            <h2 className="fdz-h2 text-[#0F172A]">
              {isAr
                ? 'برنامج ولاء يتكيف مع نوع محلك'
                : 'Des modèles adaptés à chaque type de commerce'}
            </h2>
            <p className="text-base text-slate-600">
              {isAr
                ? 'اختر نشاطك لاكتشاف أمثلة المكافآت وحاسبة المردودية المخصصة لك.'
                : 'Découvrez les exemples de récompenses, la carte adaptée et un simulateur préconfiguré pour votre activité.'}
            </p>
          </div>
          <Link
            href="/solutions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857] hover:text-[#065F46] shrink-0"
          >
            <span>{isAr ? 'عرض جميع الأنشطة' : 'Voir tous les métiers'}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SECTORS_DATA.map((sector) => (
            <Link
              key={sector.slug}
              href={`/solutions/${sector.slug}`}
              className="group rounded-[16px] border border-slate-200 bg-white p-5 hover:border-slate-300 hover:shadow-md transition-all flex flex-col gap-3"
            >
              <div className="w-10 h-10 rounded-[10px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
                <SectorIcon iconKey={sector.iconKey} className="w-5 h-5" />
              </div>
              <div className="space-y-1 flex-1">
                <h3 className="text-base font-semibold text-[#0F172A] group-hover:text-[#047857] transition-colors">
                  {isAr ? sector.nameAr : sector.nameFr}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {isAr ? sector.sampleRewardAr : sector.sampleRewardFr}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857]">
                <span>{isAr ? 'اكتشف الحل' : 'Découvrir'}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
