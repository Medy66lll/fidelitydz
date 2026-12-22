'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import AlgerianPaymentBadges from './AlgerianPaymentBadges';
import WhatsAppButton from './WhatsAppButton';
import { QrCode, Instagram, Mail } from 'lucide-react';
import { FIDELITY_INSTAGRAM_URL, FIDELITY_INSTAGRAM_HANDLE, FIDELITY_CONTACT_EMAIL } from '@/lib/db';
import { SECTORS_DATA } from '@/lib/sectorsData';
import { BASE_PLAN_PRICE_DZD, TRIAL_DAYS, formatDzd } from '@/lib/pricingConfig';

export default function Footer() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [cookieAccepted, setCookieAccepted] = useState(true);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('fidelitydz_cookie_consent');
      if (!saved) setCookieAccepted(false);
    }
  }, []);

  const handleCookieChoice = (val: string) => {
    setCookieAccepted(true);
    if (typeof window !== 'undefined') {
      localStorage.setItem('fidelitydz_cookie_consent', val);
    }
  };

  return (
    <footer className="w-full bg-[#0F172A] text-slate-300 pt-14 pb-10 border-t border-slate-800">
      <div className="fdz-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1 : Marque & Contact */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-[10px] bg-[#047857] text-white flex items-center justify-center">
                <QrCode className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="font-heading font-bold text-lg text-white tracking-tight">
                Fidelity<span className="text-[#34D399]">DZ</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              {isAr
                ? 'بطاقة ولاء رقمية بسيطة للتجار في الجزائر. بدون تطبيق لتحميله من طرف زبائنك.'
                : 'La carte de fidélité digitale simple pour les commerçants algériens, sans application à télécharger pour vos clients.'}
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <a
                href={`mailto:${FIDELITY_CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />
                <span dir="ltr">{FIDELITY_CONTACT_EMAIL}</span>
              </a>
              <a
                href={FIDELITY_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#34D399] shrink-0" aria-hidden="true" />
                <span dir="ltr">{FIDELITY_INSTAGRAM_HANDLE}</span>
              </a>
              <div className="pt-2">
                <WhatsAppButton
                  variant="inline"
                  source="footer"
                  className="!h-10 !text-xs !px-3.5"
                />
              </div>
            </div>
          </div>

          {/* Col 2 : Produit */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {isAr ? 'المنصة' : 'Produit'}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#fonctionnement" className="hover:text-white transition-colors">
                  {isAr ? 'كيف يعمل' : 'Fonctionnement'}
                </Link>
              </li>
              <li>
                <Link href="/demo" className="hover:text-white transition-colors">
                  {isAr ? 'تجربة تفاعلية بدون تسجيل' : 'Démonstration sans inscription'}
                </Link>
              </li>
              <li>
                <Link href="/#simulateur" className="hover:text-white transition-colors">
                  {isAr ? 'حاسبة المردودية' : 'Simulateur de rentabilité'}
                </Link>
              </li>
              <li>
                <Link href="/#tarifs" className="hover:text-white transition-colors">
                  {isAr
                    ? `الاشتراك (${formatDzd(BASE_PLAN_PRICE_DZD, true)} / شهر)`
                    : `Tarifs (${formatDzd(BASE_PLAN_PRICE_DZD)} / mois)`}
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">
                  {isAr
                    ? `تجربة مجانية ${TRIAL_DAYS} يوماً`
                    : `Essai gratuit ${TRIAL_DAYS} jours`}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 : Solutions par métier */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {isAr ? 'حلول حسب النشاط' : 'Solutions par métier'}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {SECTORS_DATA.slice(0, 6).map((sector) => (
                <li key={sector.slug}>
                  <Link
                    href={`/solutions/${sector.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {isAr ? sector.nameAr : sector.nameFr}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/solutions" className="text-[#34D399] hover:underline font-medium">
                  {isAr ? 'عرض جميع الأنشطة (12)' : 'Voir les 12 secteurs'}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4 : Aide & Légal */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-white">
              {isAr ? 'المساعدة والقوانين' : 'Aide et mentions'}
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#faq" className="hover:text-white transition-colors">
                  {isAr ? 'الأسئلة الشائعة' : 'FAQ complète'}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">
                  {isAr ? 'دخول المدير أو الكاشير' : 'Connexion gérant ou caissier'}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  {isAr ? 'شروط الاستخدام' : 'Conditions d’utilisation'}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  {isAr ? 'سياسة الخصوصية' : 'Politique de confidentialité'}
                </Link>
              </li>
            </ul>
            <div className="pt-3">
              <p className="text-xs text-slate-400 mb-2">
                {isAr ? 'الدفع بالدينار الجزائري :' : 'Paiement en dinars algériens :'}
              </p>
              <AlgerianPaymentBadges size="sm" />
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} FidelityDZ —{' '}
            {isAr ? 'جميع الحقوق محفوظة.' : 'Tous droits réservés.'}
          </p>
          <p>
            {isAr
              ? 'مصمم للتجار والمحلات في الجزائر'
              : 'Conçu pour les commerces de proximité en Algérie'}
          </p>
        </div>
      </div>

      {!cookieAccepted && (
        <div
          role="region"
          aria-label={isAr ? 'إشعار ملفات تعريف الارتباط' : 'Information cookies'}
          className="fixed bottom-4 start-4 end-4 sm:end-auto sm:max-w-md z-40 bg-white text-slate-900 border border-slate-200 rounded-[16px] shadow-xl p-4 flex flex-col gap-3"
        >
          <p className="text-xs text-slate-700 leading-relaxed">
            {isAr
              ? 'نستعمل فقط ملفات تقنية ضرورية لعمل حسابك وأمانه، بدون إعلانات أو بيع بيانات.'
              : 'FidelityDZ utilise uniquement des cookies techniques nécessaires à la sécurité de votre session, sans publicité ni revente de données.'}
          </p>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => handleCookieChoice('essential')}
              className="h-9 px-3 rounded-[8px] border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {isAr ? 'الضرورية فقط' : 'Essentiels uniquement'}
            </button>
            <button
              type="button"
              onClick={() => handleCookieChoice('accepted')}
              className="h-9 px-3 rounded-[8px] bg-[#047857] hover:bg-[#065F46] text-white text-xs font-semibold"
            >
              {isAr ? 'موافق' : 'Compris'}
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
