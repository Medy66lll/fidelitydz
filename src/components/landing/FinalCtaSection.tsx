'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { TRIAL_DAYS } from '@/lib/pricingConfig';
import WhatsAppButton from '@/components/WhatsAppButton';
import { trackEvent } from '@/lib/analytics';
import { ArrowRight } from 'lucide-react';

export default function FinalCtaSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <section className="fdz-section bg-white border-t border-slate-200">
      <div className="fdz-container">
        <div className="rounded-[24px] bg-[#0F172A] text-white px-6 py-12 sm:px-12 sm:py-16 text-center space-y-6">
          <h2 className="fdz-h2 text-white max-w-2xl mx-auto">
            {isAr
              ? 'ابدأ برنامج الولاء في محلك خلال دقائق'
              : 'Lancez votre carte de fidélité digitale dès aujourd’hui'}
          </h2>
          <p className="text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
            {isAr
              ? `جرّب FidelityDZ مجاناً لمدة ${TRIAL_DAYS} يوماً، بدون التزام وبدون وسيلة دفع مسبقة.`
              : `Testez FidelityDZ gratuitement pendant ${TRIAL_DAYS} jours avec vos vrais clients, sans engagement et sans moyen de paiement requis.`}
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-2">
            <Link
              href="/register"
              onClick={() => trackEvent('trial_cta_click', { source: 'final_cta' })}
              className="h-14 px-8 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-base inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>
                {isAr
                  ? `جرّب مجاناً لمدة ${TRIAL_DAYS} يوماً`
                  : `Essayer gratuitement pendant ${TRIAL_DAYS} jours`}
              </span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
            <WhatsAppButton variant="demo" source="final_cta" className="!h-14" />
          </div>
        </div>
      </div>
    </section>
  );
}
