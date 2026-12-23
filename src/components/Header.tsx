'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useMerchant } from '@/context/MerchantContext';
import LanguageToggle from './LanguageToggle';
import { SECTORS_DATA } from '@/lib/sectorsData';
import { trackEvent } from '@/lib/analytics';
import { QrCode, Menu, X, ChevronDown } from 'lucide-react';

export default function Header() {
  const { language } = useLanguage();
  const { isAuthenticated } = useMerchant();
  const isAr = language === 'ar';

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sectorsMenuOpen, setSectorsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sectorsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!sectorsMenuOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (sectorsRef.current && !sectorsRef.current.contains(e.target as Node)) {
        setSectorsMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSectorsMenuOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [sectorsMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
    <header
      className={`sticky top-0 inset-x-0 z-50 w-full bg-white border-b transition-shadow duration-[180ms] ${
        scrolled ? 'border-slate-200 shadow-sm' : 'border-slate-200/70'
      }`}
    >
      <div className="fdz-container h-16 lg:h-[72px] flex items-center justify-between gap-3">
        {/* Gauche : Logo FidelityDZ */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 focus:outline-none">
          <div className="w-9 h-9 rounded-[10px] bg-[#047857] text-white flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="font-heading font-bold text-lg tracking-tight text-[#0F172A]">
            Fidelity<span className="text-[#047857]">DZ</span>
          </span>
        </Link>

        {/* Centre : Navigation Desktop */}
        <nav className="hidden lg:flex items-center gap-1" aria-label={isAr ? 'التنقل الرئيسي' : 'Navigation principale'}>
          <Link
            href="/#fonctionnement"
            className="px-3.5 py-2 rounded-[10px] text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            {isAr ? 'كيف يعمل' : 'Fonctionnement'}
          </Link>
          <Link
            href="/#fonctionnalites"
            className="px-3.5 py-2 rounded-[10px] text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            {isAr ? 'المميزات' : 'Fonctionnalités'}
          </Link>

          <div className="relative" ref={sectorsRef}>
            <button
              type="button"
              aria-expanded={sectorsMenuOpen}
              aria-haspopup="menu"
              onClick={() => setSectorsMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-[10px] text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap"
            >
              <span>{isAr ? 'حلول حسب النشاط' : 'Solutions par métier'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-[150ms] ${sectorsMenuOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {sectorsMenuOpen && (
              <div
                role="menu"
                className="absolute top-full mt-2 start-0 w-[340px] bg-white border border-slate-200 rounded-[16px] shadow-lg p-2 grid grid-cols-1 gap-0.5 max-h-[70vh] overflow-y-auto"
              >
                <Link
                  role="menuitem"
                  href="/solutions"
                  onClick={() => setSectorsMenuOpen(false)}
                  className="px-3 py-2 rounded-[10px] text-sm font-semibold text-[#047857] hover:bg-[#ECFDF5]"
                >
                  {isAr ? 'عرض جميع الأنشطة (5)' : 'Voir tous les métiers (5)'}
                </Link>
                {SECTORS_DATA.map((sector) => (
                  <Link
                    role="menuitem"
                    key={sector.slug}
                    href={`/solutions/${sector.slug}`}
                    onClick={() => setSectorsMenuOpen(false)}
                    className="px-3 py-2 rounded-[10px] text-sm text-slate-700 hover:text-[#0F172A] hover:bg-slate-50"
                  >
                    {isAr ? sector.nameAr : sector.nameFr}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/#tarifs"
            className="px-3.5 py-2 rounded-[10px] text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            {isAr ? 'الأسعار' : 'Tarifs'}
          </Link>
          <Link
            href="/#faq"
            className="px-3.5 py-2 rounded-[10px] text-sm font-medium text-slate-600 hover:text-[#0F172A] hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            {isAr ? 'المساعدة' : 'Aide'}
          </Link>
        </nav>

        {/* Droite : Langue, Connexion, Essai gratuit */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle />

          <Link
            href={isAuthenticated ? '/dashboard' : '/login'}
            className="hidden sm:inline-flex items-center justify-center h-10 px-4 rounded-[10px] text-sm font-semibold text-slate-700 hover:text-[#0F172A] hover:bg-slate-100 border border-transparent transition-colors whitespace-nowrap"
          >
            {isAuthenticated
              ? isAr
                ? 'لوحة التحكم'
                : 'Tableau de bord'
              : isAr
              ? 'دخول'
              : 'Connexion'}
          </Link>

          {!isAuthenticated && (
            <Link
              href="/register"
              onClick={() => trackEvent('trial_cta_click', { source: 'header_desktop' })}
              className="hidden md:inline-flex items-center justify-center h-10 px-4 rounded-[10px] bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold shadow-sm transition-colors whitespace-nowrap"
            >
              {isAr ? 'تجربة مجانية' : 'Essai gratuit'}
            </Link>
          )}

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? (isAr ? 'إغلاق القائمة' : 'Fermer le menu') : isAr ? 'فتح القائمة' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-[10px] border border-slate-200 text-slate-700 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Menu Mobile Accessible (hors header sticky pour éviter tout bug de hauteur fixed sur mobile) */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'قائمة التنقل' : 'Menu de navigation'}
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 z-50 bg-white overflow-y-auto border-t border-slate-200 p-4 pb-safe flex flex-col gap-4 animate-fade-in"
        >
          <nav className="flex flex-col gap-1">
            {[
              { href: '/#fonctionnement', label: isAr ? 'كيف يعمل' : 'Fonctionnement' },
              { href: '/#fonctionnalites', label: isAr ? 'المميزات' : 'Fonctionnalités' },
              { href: '/demo', label: isAr ? 'تجربة تفاعلية' : 'Démonstration interactive' },
              { href: '/solutions', label: isAr ? 'حلول حسب النشاط (5)' : 'Solutions par métier (5)' },
              { href: '/#simulateur', label: isAr ? 'حاسبة المردودية' : 'Simulateur de rentabilité' },
              { href: '/#tarifs', label: isAr ? 'الأسعار' : 'Tarifs' },
              { href: '/#faq', label: isAr ? 'المساعدة والأسئلة الشائعة' : 'Aide et FAQ' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                className="flex items-center min-h-[48px] px-4 rounded-[12px] text-base font-medium text-slate-900 hover:bg-slate-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-4 border-t border-slate-200 flex flex-col gap-2.5">
            {!isAuthenticated && (
              <Link
                href="/register"
                onClick={() => {
                  trackEvent('trial_cta_click', { source: 'header_mobile' });
                  closeMobileMenu();
                }}
                className="w-full h-12 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-base flex items-center justify-center"
              >
                {isAr ? 'جرّب مجاناً لمدة 30 يوماً' : 'Essayer gratuitement pendant 30 jours'}
              </Link>
            )}
            <Link
              href={isAuthenticated ? '/dashboard' : '/login'}
              onClick={closeMobileMenu}
              className="w-full h-12 rounded-[12px] bg-white border border-slate-300 text-slate-900 font-semibold text-base flex items-center justify-center hover:bg-slate-50"
            >
              {isAuthenticated
                ? isAr
                  ? 'فتح لوحة التحكم'
                  : 'Ouvrir mon tableau de bord'
                : isAr
                ? 'تسجيل الدخول'
                : 'Connexion'}
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
