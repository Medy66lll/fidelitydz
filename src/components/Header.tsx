'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useMerchant } from '@/context/MerchantContext';
import LanguageToggle from './LanguageToggle';
import { QrCode, Store, Sparkles, Menu, X, Lock, Instagram } from 'lucide-react';

export default function Header() {
  const { t, language } = useLanguage();
  const { isAuthenticated, currentMerchant } = useMerchant();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isAr = language === 'ar';

  const navLinks = [
    { href: '/#fonctionnement', labelFr: 'Fonctionnement', labelAr: 'كيف يعمل' },
    { href: '/#demo', labelFr: 'Démo Interactive', labelAr: 'تجربة حية' },
    { href: '/#tarif', labelFr: 'Tarif Unique (3 900 DZD)', labelAr: 'الأسعار' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 w-full z-50 bg-white/90 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_4px_24px_rgba(0,0,0,0.03)] transition-all">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-20 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 min-w-0 shrink-0">
          <Link href="/" className="flex items-center gap-2 group focus:outline-none">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl fdz-oklab-accent-bg flex items-center justify-center text-slate-950 font-black shadow-lg shadow-emerald-500/25 group-hover:scale-105 group-hover:shadow-emerald-500/35 transition-all shrink-0">
              <QrCode className="w-4 h-4 sm:w-5 sm:h-5 text-slate-950" />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-lg sm:text-xl tracking-tight text-slate-950 flex items-center gap-1 leading-none">
                Fidelity<span className="text-emerald-500">DZ</span>
              </span>
              <span className="hidden xl:block text-[10px] text-slate-500 font-semibold tracking-wide mt-0.5">
                {isAr ? 'منصة بطاقات الولاء الرقمية' : 'Fidélité Digitale Algérie'}
              </span>
            </div>
          </Link>

          {/* 100% DZ Pill Badge */}
          <div className="hidden 2xl:inline-flex items-center gap-1.5 bg-emerald-50/90 border border-emerald-200/80 px-2.5 py-1 rounded-full shadow-xs shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-black text-emerald-800 tracking-tight">100% DZ</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="px-2.5 xl:px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold text-slate-600 hover:text-slate-950 hover:bg-slate-100/80 transition-all whitespace-nowrap"
            >
              {isAr ? link.labelAr : link.labelFr}
            </Link>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href="https://www.instagram.com/fidelity.dz"
            target="_blank"
            rel="noopener noreferrer"
            title="Suivre @fidelity.dz sur Instagram"
            aria-label="Instagram @fidelity.dz"
            className="hidden xl:inline-flex items-center gap-1.5 p-2 2xl:px-2.5 2xl:py-1.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-600 hover:text-pink-700 border border-pink-200/80 text-xs font-bold transition-all"
          >
            <Instagram className="w-4 h-4" />
            <span className="hidden 2xl:inline">@fidelity.dz</span>
          </a>

          <LanguageToggle />

          {/* Merchant Login or Dashboard */}
          <Link
            href={isAuthenticated ? '/dashboard' : '/login'}
            className="inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-all shadow-sm border border-slate-700/60 hover:border-emerald-500/40"
          >
            {isAuthenticated ? (
              <>
                <Store className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline max-w-[140px] truncate">{currentMerchant?.business_name}</span>
                <span className="sm:hidden">{isAr ? 'حسابي' : 'Espace'}</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                <span className="hidden sm:inline">{t('merchant_login')}</span>
                <span className="sm:hidden">{isAr ? 'دخول' : 'Connexion'}</span>
              </>
            )}
          </Link>

          {/* Start Free 14-day Trial CTA (Desktop & Tablet >= md) */}
          {!isAuthenticated && (
            <Link
              href="/register"
              className="hidden md:inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap px-3.5 xl:px-4 py-2 rounded-xl fdz-oklab-accent-bg hover:brightness-105 text-slate-950 text-xs xl:text-sm font-extrabold shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all hover:scale-[1.02]"
            >
              <Sparkles className="w-3.5 h-3.5 xl:w-4 xl:h-4 shrink-0" />
              <span>{t('start_free')}</span>
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 rounded-xl text-slate-700 hover:text-slate-950 hover:bg-slate-100 border border-slate-200/60 shrink-0"
            type="button"
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Top CTA Bar (< md) — Toujours 100% visible sur portable */}
      {!isAuthenticated && !mobileMenuOpen && (
        <div className="md:hidden px-3 pb-2.5">
          <Link
            href="/register"
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl fdz-oklab-accent-bg text-slate-950 text-xs font-extrabold shadow-sm shadow-emerald-500/20 whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{t('start_free')}</span>
          </Link>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-2xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-sm font-bold text-slate-800 hover:bg-slate-100/80 transition-colors"
              >
                {isAr ? link.labelAr : link.labelFr}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/register"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 fdz-oklab-accent-bg text-slate-950 rounded-xl font-extrabold text-sm shadow-md"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t('start_free')}</span>
            </Link>
            <Link
              href={isAuthenticated ? '/dashboard' : '/login'}
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-900 text-white rounded-xl font-bold text-sm border border-slate-800"
            >
              <Lock className="w-4 h-4 text-emerald-400" />
              <span>{isAuthenticated ? 'Mon Espace Commerçant' : 'Connexion Commerçant'}</span>
            </Link>

            <a
              href="https://www.instagram.com/fidelity.dz"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-pink-500/10 via-rose-500/10 to-amber-500/10 border border-pink-300 text-pink-700 rounded-xl font-bold text-sm"
            >
              <Instagram className="w-4 h-4 text-pink-600" />
              <span>Suivre @fidelity.dz sur Instagram</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
