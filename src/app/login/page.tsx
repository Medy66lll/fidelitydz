'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useMerchant } from '@/context/MerchantContext';
import LanguageToggle from '@/components/LanguageToggle';
import { Button, Input, PasswordInput, Alert, Card } from '@/components/ui';
import { db } from '@/lib/db';
import { TRIAL_DAYS } from '@/lib/pricingConfig';
import { QrCode, Store, ScanLine, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

type LoginRoleTab = 'MANAGER' | 'CASHIER';

const ROLE_STORAGE_KEY = 'fidelitydz_preferred_login_role';

export default function MerchantLoginPage() {
  const { language } = useLanguage();
  const { loginMerchantSession } = useMerchant();
  const router = useRouter();
  const isAr = language === 'ar';

  const [roleTab, setRoleTab] = useState<LoginRoleTab>('MANAGER');
  const [identifier, setIdentifier] = useState('');
  const [secret, setSecret] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(ROLE_STORAGE_KEY);
      if (saved === 'CASHIER' || saved === 'MANAGER') {
        setRoleTab(saved);
      }
    } catch {}
  }, []);

  const handleSelectRole = (next: LoginRoleTab) => {
    setRoleTab(next);
    setSecret('');
    setError('');
    try {
      localStorage.setItem(ROLE_STORAGE_KEY, next);
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    let deviceId = typeof window !== 'undefined' ? localStorage.getItem('fidelitydz_device_id') : null;
    if (!deviceId) {
      deviceId = `dev_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
      if (typeof window !== 'undefined') localStorage.setItem('fidelitydz_device_id', deviceId);
    }

    const res = await db.loginMerchantAsync(identifier.trim(), secret.trim(), deviceId);
    if (!res.success || !res.merchant) {
      setError(
        res.error ||
          (roleTab === 'CASHIER'
            ? isAr
              ? 'بيانات المحل أو رمز الكاشير غير صحيحة.'
              : 'Identifiant du commerce ou code secret caissier incorrect.'
            : isAr
            ? 'المعرف أو كلمة مرور المدير غير صحيحة.'
            : 'Identifiant ou mot de passe gérant incorrect.')
      );
      setLoading(false);
      return;
    }

    // Le contrôle réel des rôles reste effectué côté serveur (cookie HMAC).
    loginMerchantSession(res.merchant);
    if (res.role === 'CASHIER') {
      router.push('/scanner');
    } else {
      router.push('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="fdz-container h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-[10px] bg-[#047857] text-white flex items-center justify-center">
              <QrCode className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-heading font-bold text-lg text-[#0F172A]">
              Fidelity<span className="text-[#047857]">DZ</span>
            </span>
          </Link>
          <LanguageToggle />
        </div>
      </header>

      <main className="flex-1 fdz-container flex items-center py-8 sm:py-14">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-5xl mx-auto">
          {/* Colonne formulaire (440px) */}
          <div className="lg:col-span-6 w-full max-w-[440px] mx-auto">
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <h1 className="text-2xl font-bold text-[#0F172A]">
                  {isAr ? 'تسجيل الدخول' : 'Connexion'}
                </h1>
                <p className="text-sm text-slate-600">
                  {isAr
                    ? 'اختر نوع حسابك للدخول إلى الواجهة المناسبة.'
                    : 'Choisissez votre profil pour accéder à votre espace.'}
                </p>
              </div>

              {/* Séparation nette Gérant / Caissier */}
              <div
                role="tablist"
                aria-label={isAr ? 'اختر الدور' : 'Choisir le rôle'}
                className="grid grid-cols-2 gap-1.5 p-1 rounded-[12px] bg-[#F1F5F9] border border-slate-200"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={roleTab === 'MANAGER'}
                  onClick={() => handleSelectRole('MANAGER')}
                  className={`min-h-[44px] px-3 rounded-[9px] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    roleTab === 'MANAGER'
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  <Store className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                  <span>{isAr ? 'أنا مدير' : 'Je suis gérant'}</span>
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={roleTab === 'CASHIER'}
                  onClick={() => handleSelectRole('CASHIER')}
                  className={`min-h-[44px] px-3 rounded-[9px] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                    roleTab === 'CASHIER'
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0F172A]'
                  }`}
                >
                  <ScanLine className="w-4 h-4 text-[#047857]" aria-hidden="true" />
                  <span>{isAr ? 'أنا كاشير' : 'Je suis caissier'}</span>
                </button>
              </div>

              {error && <Alert tone="danger">{error}</Alert>}

              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  id="login-identifier"
                  type="text"
                  required
                  dir="ltr"
                  autoComplete="username"
                  label={
                    roleTab === 'CASHIER'
                      ? isAr
                        ? 'رقم هاتف المحل أو رابطه'
                        : 'Téléphone ou lien du commerce'
                      : isAr
                      ? 'رقم الهاتف أو البريد الإلكتروني'
                      : 'Téléphone du commerce ou e-mail'
                  }
                  placeholder={roleTab === 'CASHIER' ? 'Ex : 0550123456' : '0550123456 ou email'}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                />

                {roleTab === 'MANAGER' ? (
                  <PasswordInput
                    id="login-secret-manager"
                    required
                    autoComplete="current-password"
                    label={isAr ? 'كلمة مرور المدير' : 'Mot de passe gérant'}
                    placeholder="••••••••"
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                  />
                ) : (
                  <PasswordInput
                    id="login-secret-cashier"
                    required
                    inputMode="numeric"
                    autoComplete="off"
                    label={isAr ? 'الرمز السري للكاشير (PIN)' : 'Code secret caissier (PIN)'}
                    placeholder="••••"
                    value={secret}
                    onChange={(e) => setSecret(e.target.value)}
                    helper={
                      isAr
                        ? 'يسمح لك هذا الدخول بمسح البطاقات فقط دون الإعدادات.'
                        : 'Accès direct et restreint à l’écran de validation en caisse.'
                    }
                  />
                )}

                {roleTab === 'MANAGER' && (
                  <div className="text-end">
                    <Link href="/reset-password" className="text-xs font-semibold text-[#047857] hover:underline">
                      {isAr ? 'نسيت كلمة المرور؟' : 'Mot de passe oublié ?'}
                    </Link>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  fullWidth
                  loading={loading}
                  rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
                >
                  {roleTab === 'CASHIER'
                    ? isAr
                      ? 'فتح شاشة الكاشير'
                      : 'Ouvrir ma caisse'
                    : isAr
                    ? 'الدخول إلى لوحة التحكم'
                    : 'Se connecter'}
                </Button>
              </form>

              {roleTab === 'MANAGER' && (
                <div className="pt-4 border-t border-slate-100 text-center space-y-2">
                  <p className="text-xs text-slate-600">
                    {isAr ? 'ليس لديك حساب بعد؟' : 'Nouveau sur FidelityDZ ?'}
                  </p>
                  <Link
                    href="/register"
                    className="inline-flex items-center justify-center w-full h-11 rounded-[12px] border border-slate-300 bg-white hover:bg-slate-50 text-sm font-semibold text-[#0F172A] transition-colors"
                  >
                    {isAr
                      ? `أنشئ حسابك (${TRIAL_DAYS} يوماً مجاناً)`
                      : `Essayer gratuitement pendant ${TRIAL_DAYS} jours`}
                  </Link>
                </div>
              )}
            </Card>
          </div>

          {/* Colonne présentation sobre (desktop uniquement) */}
          <div className="hidden lg:block lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{isAr ? 'حسابات منفصلة ومؤمنة' : 'Accès sécurisés par rôle'}</span>
            </div>
            <h2 className="fdz-h2 text-[#0F172A]">
              {isAr
                ? 'أدر متجرك بوضوح، ودع موظفيك يمسحون بسرعة'
                : 'Pilotez votre programme. Laissez votre équipe valider vite.'}
            </h2>
            <ul className="space-y-4 text-base text-slate-600">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'المدير يتحكم في المكافآت، قائمة الزبائن، الإحصائيات والاشتراك.'
                    : 'Le gérant accède aux statistiques, à la liste des clients, au programme et à l’abonnement.'}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#047857] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {isAr
                    ? 'الكاشير يرى فقط شاشة مسح البطاقة وإضافة الأختام أو النقاط.'
                    : 'Le caissier dispose d’un écran épuré pour scanner la carte et valider les achats, sans accès aux paramètres.'}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
