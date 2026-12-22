'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useMerchant } from '@/context/MerchantContext';
import LanguageToggle from '@/components/LanguageToggle';
import LoyaltyPassSimulator from '@/components/LoyaltyPassSimulator';
import {
  Button,
  Input,
  PasswordInput,
  PhoneInput,
  Select,
  Checkbox,
  Card,
  Alert,
  Stepper,
  QRCodeDisplay,
  FileUploader,
} from '@/components/ui';
import { db, generateUuid } from '@/lib/db';
import { normalizeDzPhone } from '@/lib/validation';
import { ALGERIAN_WILAYAS_69, LoyaltyProgram, Merchant } from '@/lib/types';
import { SECTORS_DATA, getSectorBySlug } from '@/lib/sectorsData';
import { TRIAL_DAYS, getContrastRatio } from '@/lib/pricingConfig';
import { trackEvent } from '@/lib/analytics';
import { getPublicOrigin } from '@/lib/url';
import {
  QrCode,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Printer,
  Trash2,
  AlertTriangle,
} from 'lucide-react';

const DRAFT_STORAGE_KEY = 'fidelitydz_register_draft_v2';

const CARD_COLOR_PRESETS = [
  { label: 'Émeraude', primary: '#059669', bg: '#0F172A' },
  { label: 'Forêt', primary: '#047857', bg: '#1E293B' },
  { label: 'Nuit', primary: '#10B981', bg: '#020617' },
  { label: 'Ambre', primary: '#D97706', bg: '#0F172A' },
];

function slugifyName(val: string): string {
  const clean = val
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return clean;
}

function RegisterWizardContent() {
  const { language } = useLanguage();
  const { loginMerchantSession, refreshMerchantData } = useMerchant();
  const router = useRouter();
  const searchParams = useSearchParams();
  const isAr = language === 'ar';

  const [step, setStep] = useState<number>(1);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Étape 1 : Compte (mot de passe JAMAIS sauvegardé dans le brouillon)
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(false);

  // Étape 2 : Commerce
  const [category, setCategory] = useState(SECTORS_DATA[0].categoryValue);
  const [wilaya, setWilaya] = useState<string>('16 - Alger (الجزائر العاصمة)');
  const [address, setAddress] = useState('');
  const [slug, setSlug] = useState('');
  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  // Étape 3 : Programme
  const [programType, setProgramType] = useState<'STAMPS' | 'POINTS'>('STAMPS');
  const [stampsRequired, setStampsRequired] = useState(9);
  const [pointsPer100Dzd, setPointsPer100Dzd] = useState(1);
  const [rewardTitleFr, setRewardTitleFr] = useState('10e café ou thé offert');
  const [rewardTitleAr, setRewardTitleAr] = useState('القهوة أو الشاي العاشر مجاناً');
  const [welcomeBonus, setWelcomeBonus] = useState(1);

  // Étape 4 : Personnalisation
  const [logoUrl, setLogoUrl] = useState('');
  const [primaryColor, setPrimaryColor] = useState('#059669');
  const [backgroundColor, setBackgroundColor] = useState('#0F172A');
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  // Étape 5 : Résultat d'activation
  const [createdMerchant, setCreatedMerchant] = useState<Merchant | null>(null);
  const trackedStartRef = useRef(false);

  // Pré-remplissage depuis ?sector=... et restauration du brouillon sans mot de passe
  useEffect(() => {
    if (!trackedStartRef.current) {
      trackedStartRef.current = true;
      trackEvent('signup_start', { source: searchParams?.get('sector') || 'direct' });
    }

    try {
      const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const draft = JSON.parse(saved);
        if (draft.businessName) setBusinessName(String(draft.businessName));
        if (draft.phone) setPhone(String(draft.phone));
        if (draft.email) setEmail(String(draft.email));
        if (draft.category) setCategory(String(draft.category));
        if (draft.wilaya) setWilaya(String(draft.wilaya));
        if (draft.address) setAddress(String(draft.address));
        if (draft.slug) {
          setSlug(String(draft.slug));
          setSlugManuallyEdited(true);
        }
        if (draft.programType === 'STAMPS' || draft.programType === 'POINTS') {
          setProgramType(draft.programType);
        }
        if (Number(draft.stampsRequired) >= 3) setStampsRequired(Number(draft.stampsRequired));
        if (draft.rewardTitleFr) setRewardTitleFr(String(draft.rewardTitleFr));
        if (draft.rewardTitleAr) setRewardTitleAr(String(draft.rewardTitleAr));
        if (draft.primaryColor) setPrimaryColor(String(draft.primaryColor));
        if (draft.backgroundColor) setBackgroundColor(String(draft.backgroundColor));
      }
    } catch {}

    const sectorSlug = searchParams?.get('sector');
    if (sectorSlug) {
      const found = getSectorBySlug(sectorSlug);
      if (found) {
        setCategory(found.categoryValue);
        setProgramType(found.programType);
        setStampsRequired(found.stampsRequired);
        setPointsPer100Dzd(found.pointsPer100Dzd);
        setRewardTitleFr(found.sampleRewardFr);
        setRewardTitleAr(found.sampleRewardAr);
        setPrimaryColor(found.primaryColor);
        setBackgroundColor(found.backgroundColor);
      }
    }
  }, [searchParams]);

  // Sauvegarde automatique du brouillon (EXCLUSION STRICTE du mot de passe)
  useEffect(() => {
    if (createdMerchant) return;
    try {
      sessionStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          businessName,
          phone,
          email,
          category,
          wilaya,
          address,
          slug,
          programType,
          stampsRequired,
          rewardTitleFr,
          rewardTitleAr,
          primaryColor,
          backgroundColor,
        })
      );
    } catch {}
  }, [
    businessName,
    phone,
    email,
    category,
    wilaya,
    address,
    slug,
    programType,
    stampsRequired,
    rewardTitleFr,
    rewardTitleAr,
    primaryColor,
    backgroundColor,
    createdMerchant,
  ]);

  const applySectorDefaults = (catValue: string) => {
    setCategory(catValue);
    const sector = SECTORS_DATA.find((s) => s.categoryValue === catValue);
    if (sector) {
      setProgramType(sector.programType);
      setStampsRequired(sector.stampsRequired);
      setPointsPer100Dzd(sector.pointsPer100Dzd);
      setRewardTitleFr(sector.sampleRewardFr);
      setRewardTitleAr(sector.sampleRewardAr);
    }
  };

  const handleBusinessNameChange = (val: string) => {
    setBusinessName(val);
    if (!slugManuallyEdited) {
      setSlug(slugifyName(val) || '');
    }
  };

  const handleLogoFile = (file: File) => {
    setError('');
    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowed.includes(file.type.toLowerCase())) {
      setError(isAr ? 'يرجى اختيار صورة PNG أو JPG أو WEBP.' : 'Format non supporté : utilisez PNG, JPG ou WEBP.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setError(isAr ? 'حجم الصورة يتجاوز 2 ميغابايت.' : 'Image trop volumineuse (maximum 2 Mo).');
      return;
    }
    setIsUploadingLogo(true);
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 256;
        let w = img.width;
        let h = img.height;
        if (w > h && w > maxDim) {
          h = Math.round((h * maxDim) / w);
          w = maxDim;
        } else if (h > maxDim) {
          w = Math.round((w * maxDim) / h);
          h = maxDim;
        }
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, w, h);
        setLogoUrl(canvas.toDataURL('image/png', 0.9));
        setIsUploadingLogo(false);
      };
      img.onerror = () => {
        setError(isAr ? 'تعذرت قراءة الصورة.' : 'Impossible de lire ce fichier image.');
        setIsUploadingLogo(false);
      };
      img.src = ev.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const validateStep1 = (): boolean => {
    if (businessName.trim().length < 2) {
      setError(isAr ? 'يرجى إدخال اسم المحل (حرفان على الأقل).' : 'Indiquez le nom de votre commerce (2 caractères minimum).');
      return false;
    }
    const cleanPhone = normalizeDzPhone(phone);
    if (!/^(05|06|07)[0-9]{8}$/.test(cleanPhone)) {
      setError(
        isAr
          ? 'يرجى إدخال رقم هاتف جزائري صحيح يبدأ بـ 05 أو 06 أو 07 (10 أرقام).'
          : 'Saisissez un numéro algérien valide commençant par 05, 06 ou 07 (10 chiffres).'
      );
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError(isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Saisissez une adresse e-mail valide.');
      return false;
    }
    if (password.trim().length < 8) {
      setError(
        isAr
          ? 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.'
          : 'Choisissez un mot de passe d’au moins 8 caractères pour sécuriser votre compte.'
      );
      return false;
    }
    if (!acceptTerms) {
      setError(
        isAr
          ? 'يرجى الموافقة على شروط الاستخدام وسياسة الخصوصية.'
          : 'Veuillez accepter les conditions d’utilisation et la politique de confidentialité.'
      );
      return false;
    }
    return true;
  };

  const validateStep2 = (): boolean => {
    const cleanSlug = slugifyName(slug || businessName);
    if (cleanSlug.length < 2) {
      setError(isAr ? 'الرابط المخصص قصير جداً.' : 'Le lien personnalisé doit contenir au moins 2 caractères.');
      return false;
    }
    setSlug(cleanSlug);
    return true;
  };

  const handleNext = () => {
    setError('');
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    if (step === 3 && !rewardTitleFr.trim() && !rewardTitleAr.trim()) {
      setError(isAr ? 'يرجى تحديد عنوان المكافأة.' : 'Indiquez le titre de votre récompense.');
      return;
    }
    trackEvent('signup_step_complete', { step });
    setStep((s) => Math.min(4, s + 1));
  };

  const handleCreateAccount = async () => {
    setError('');
    if (!validateStep1() || !validateStep2()) {
      setStep(1);
      return;
    }

    setSubmitting(true);
    const merchantId = generateUuid();
    const cleanPhone = normalizeDzPhone(phone);
    const finalSlug = slugifyName(slug || businessName) || `commerce-${Math.floor(100 + Math.random() * 899)}`;

    const newMerchant: Merchant = {
      id: merchantId,
      business_name: businessName.trim(),
      slug: finalSlug,
      category,
      wilaya,
      address: address.trim(),
      phone: cleanPhone,
      email: email.trim().toLowerCase(),
      password: password.trim(),
      logo_url: logoUrl || undefined,
      subscription_status: 'TRIAL',
      subscription_ends_at: new Date(Date.now() + TRIAL_DAYS * 86400000).toISOString(),
      created_at: new Date().toISOString(),
    };

    const initialProgram: LoyaltyProgram = {
      id: generateUuid(),
      merchant_id: merchantId,
      program_type: programType,
      stamps_required: Math.max(3, Math.min(20, Number(stampsRequired) || 9)),
      points_per_100dzd: Math.max(1, Number(pointsPer100Dzd) || 1),
      reward_title_fr: rewardTitleFr.trim() || rewardTitleAr.trim() || 'Cadeau fidélité offert',
      reward_title_ar: rewardTitleAr.trim() || rewardTitleFr.trim() || 'هدية الولاء مجاناً',
      welcome_bonus: Math.max(0, Math.min(5, Number(welcomeBonus) || 0)),
      primary_color: primaryColor,
      background_color: backgroundColor,
    };

    try {
      const saved = await db.registerMerchantAsync(newMerchant, initialProgram);
      loginMerchantSession(saved);
      await refreshMerchantData();
      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {}
      trackEvent('signup_complete', { sector: category });
      trackEvent('program_activated', { sector: category });
      setCreatedMerchant(saved);
      setStep(5);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Erreur lors de la création du compte.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const contrastRatio = getContrastRatio(backgroundColor, '#FFFFFF');
  const joinUrl = createdMerchant ? `${getPublicOrigin()}/join/${createdMerchant.slug}` : '';

  const stepsMeta = [
    { label: isAr ? 'الحساب' : 'Compte' },
    { label: isAr ? 'المحـل' : 'Commerce' },
    { label: isAr ? 'البرنامج' : 'Programme' },
    { label: isAr ? 'البطاقة' : 'Carte' },
    { label: isAr ? 'جاهز' : 'Prêt' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="fdz-container h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-[10px] bg-[#047857] text-white flex items-center justify-center">
              <QrCode className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-heading font-bold text-lg text-[#0F172A]">
              Fidelity<span className="text-[#047857]">DZ</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-semibold text-slate-600 hover:text-[#0F172A] hidden sm:inline">
              {isAr ? 'لديك حساب؟ دخول' : 'Déjà inscrit ? Connexion'}
            </Link>
            <LanguageToggle />
          </div>
        </div>
      </header>

      <main className="flex-1 fdz-container py-8 sm:py-12">
        <div className={`mx-auto space-y-6 ${step === 4 ? 'max-w-4xl' : 'max-w-[540px]'}`}>
          <Stepper steps={stepsMeta} currentStep={step} />

          {error && <Alert tone="danger">{error}</Alert>}

          {/* ÉTAPE 1 — Création du compte */}
          {step === 1 && (
            <Card className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#047857]">
                  {isAr ? `تجربة مجانية ${TRIAL_DAYS} يوماً • بدون التزام` : `Essai gratuit ${TRIAL_DAYS} jours • Sans engagement`}
                </p>
                <h1 className="text-2xl font-bold text-[#0F172A]">
                  {isAr ? 'أنشئ حساب محلك' : 'Créer mon compte'}
                </h1>
                <p className="text-sm text-slate-600">
                  {isAr ? 'المعلومات الأساسية فقط لبدء التجربة.' : 'Uniquement les informations indispensables pour commencer.'}
                </p>
              </div>

              <Input
                id="reg-biz-name"
                label={isAr ? 'اسم المحل أو العلامة' : 'Nom du commerce'}
                placeholder={isAr ? 'مثال: مقهى البهجة' : 'Ex : Café El Bahdja'}
                required
                value={businessName}
                onChange={(e) => handleBusinessNameChange(e.target.value)}
              />

              <PhoneInput
                id="reg-phone"
                label={isAr ? 'رقم الهاتف (05 / 06 / 07)' : 'Numéro de téléphone (05 / 06 / 07)'}
                placeholder="0550123456"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                helper={isAr ? 'يُستعمل لتسجيل الدخول إلى حسابك' : 'Sert d’identifiant pour vous connecter.'}
              />

              <Input
                id="reg-email"
                type="email"
                autoComplete="email"
                label={isAr ? 'البريد الإلكتروني' : 'Adresse e-mail'}
                placeholder="contact@moncommerce.dz"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                helper={isAr ? 'لاسترجاع كلمة المرور عند الحاجة' : 'Utile pour la récupération de votre compte.'}
              />

              <PasswordInput
                id="reg-password"
                autoComplete="new-password"
                label={isAr ? 'كلمة مرور آمنة' : 'Mot de passe sécurisé'}
                placeholder={isAr ? '8 أحرف على الأقل' : '8 caractères minimum'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <Checkbox
                id="reg-terms"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                label={
                  isAr ? (
                    <>
                      أوافق على{' '}
                      <Link href="/terms" className="text-[#047857] underline" target="_blank">
                        شروط الاستخدام
                      </Link>{' '}
                      و{' '}
                      <Link href="/privacy" className="text-[#047857] underline" target="_blank">
                        سياسة الخصوصية
                      </Link>
                      .
                    </>
                  ) : (
                    <>
                      J’accepte les{' '}
                      <Link href="/terms" className="text-[#047857] underline" target="_blank">
                        conditions d’utilisation
                      </Link>{' '}
                      et la{' '}
                      <Link href="/privacy" className="text-[#047857] underline" target="_blank">
                        politique de confidentialité
                      </Link>
                      .
                    </>
                  )
                }
              />

              <Button
                size="lg"
                fullWidth
                onClick={handleNext}
                rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
              >
                {isAr ? 'متابعة' : 'Continuer'}
              </Button>
            </Card>
          )}

          {/* ÉTAPE 2 — Configuration du commerce */}
          {step === 2 && (
            <Card className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-[#0F172A]">
                  {isAr ? 'معلومات محلك' : 'Mon commerce'}
                </h1>
                <p className="text-sm text-slate-600">
                  {isAr
                    ? 'سنقترح لك إعدادات ولاء مناسبة لنوع نشاطك.'
                    : 'Nous adaptons automatiquement les recommandations de fidélité à votre secteur.'}
                </p>
              </div>

              <Select
                id="reg-category"
                label={isAr ? 'نوع النشاط' : 'Catégorie de commerce'}
                value={category}
                onChange={(e) => applySectorDefaults(e.target.value)}
              >
                {SECTORS_DATA.map((s) => (
                  <option key={s.slug} value={s.categoryValue}>
                    {isAr ? s.nameAr : s.nameFr}
                  </option>
                ))}
              </Select>

              <Select
                id="reg-wilaya"
                label={isAr ? 'الولاية' : 'Wilaya'}
                value={wilaya}
                onChange={(e) => setWilaya(e.target.value)}
              >
                {ALGERIAN_WILAYAS_69.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </Select>

              <Input
                id="reg-address"
                label={isAr ? 'العنوان (اختياري — يمكنك إكماله لاحقاً)' : 'Adresse (facultative — complétable plus tard)'}
                placeholder={isAr ? 'مثال: وسط المدينة، الجزائر' : 'Ex : 14 Rue Didouche Mourad, Alger'}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <Input
                id="reg-slug"
                dir="ltr"
                label={isAr ? 'الرابط المخصص لبطاقة زبائنك' : 'Lien personnalisé pour vos clients'}
                value={slug}
                onChange={(e) => {
                  setSlugManuallyEdited(true);
                  setSlug(slugifyName(e.target.value));
                }}
                helper={`fidelitydz.com/join/${slug || 'mon-commerce'}`}
              />

              <div className="flex items-center justify-between gap-3 pt-2">
                <Button
                  variant="secondary"
                  onClick={() => setStep(1)}
                  leftIcon={<ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
                >
                  {isAr ? 'رجوع' : 'Retour'}
                </Button>
                <Button
                  size="lg"
                  onClick={handleNext}
                  rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
                >
                  {isAr ? 'متابعة' : 'Continuer'}
                </Button>
              </div>
            </Card>
          )}

          {/* ÉTAPE 3 — Programme de fidélité */}
          {step === 3 && (
            <Card className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1">
                <h1 className="text-2xl font-bold text-[#0F172A]">
                  {isAr ? 'برنامج الولاء الخاص بك' : 'Mon programme de fidélité'}
                </h1>
                <p className="text-sm text-slate-600">
                  {isAr
                    ? 'اختر النظام الذي يناسب زبائنك. يمكنك تعديله لاحقاً في أي وقت.'
                    : 'Préconfiguré pour votre activité. Vous pourrez le modifier à tout moment.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setProgramType('STAMPS')}
                  className={`p-4 rounded-[12px] border text-start transition-colors ${
                    programType === 'STAMPS'
                      ? 'border-[#047857] bg-[#ECFDF5]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {isAr ? 'نظام الأختام' : 'Fidélité par tampons'}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {isAr ? 'مثالي للمقاهي والحلاقين والأكل السريع' : 'Idéal cafés, barbiers, fast-foods, lavages'}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setProgramType('POINTS')}
                  className={`p-4 rounded-[12px] border text-start transition-colors ${
                    programType === 'POINTS'
                      ? 'border-[#047857] bg-[#ECFDF5]'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <p className="text-sm font-semibold text-slate-900">
                    {isAr ? 'نظام النقاط' : 'Fidélité par points'}
                  </p>
                  <p className="text-xs text-slate-600 mt-1">
                    {isAr ? 'مثالي للمطاعم ومحلات الملابس والعطور' : 'Idéal restaurants, boutiques, parfumeries'}
                  </p>
                </button>
              </div>

              {programType === 'STAMPS' ? (
                <Select
                  id="reg-stamps-req"
                  label={isAr ? 'عدد الأختام المطلوب للمكافأة' : 'Nombre de tampons avant la récompense'}
                  value={String(stampsRequired)}
                  onChange={(e) => setStampsRequired(Number(e.target.value))}
                >
                  {[5, 6, 7, 8, 9, 10, 12].map((n) => (
                    <option key={n} value={n}>
                      {n} {isAr ? 'أختام' : 'tampons'}
                    </option>
                  ))}
                </Select>
              ) : (
                <Select
                  id="reg-points-ratio"
                  label={isAr ? 'النقاط لكل 100 دج مشتريات' : 'Points gagnés pour 100 DZD d’achat'}
                  value={String(pointsPer100Dzd)}
                  onChange={(e) => setPointsPer100Dzd(Number(e.target.value))}
                >
                  {[1, 2, 5, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} {isAr ? 'نقطة / 100 دج' : 'point(s) / 100 DZD'}
                    </option>
                  ))}
                </Select>
              )}

              <Input
                id="reg-reward-fr"
                label={isAr ? 'عنوان المكافأة (بالفرنسية)' : 'Récompense offerte (français)'}
                value={rewardTitleFr}
                onChange={(e) => setRewardTitleFr(e.target.value)}
              />

              <Input
                id="reg-reward-ar"
                label={isAr ? 'عنوان المكافأة (بالعربية)' : 'Récompense offerte (arabe — facultatif)'}
                value={rewardTitleAr}
                onChange={(e) => setRewardTitleAr(e.target.value)}
              />

              <Select
                id="reg-welcome"
                label={isAr ? 'مكافأة الترحيب عند التسجيل' : 'Bonus offert à l’inscription du client'}
                value={String(welcomeBonus)}
                onChange={(e) => setWelcomeBonus(Number(e.target.value))}
              >
                <option value="0">{isAr ? 'بدون مكافأة ترحيب' : 'Aucun bonus'}</option>
                <option value="1">{isAr ? '+1 ختم / نقطة هدية' : '+1 tampon / point offert'}</option>
                <option value="2">{isAr ? '+2 أختام / نقاط هدية' : '+2 tampons / points offerts'}</option>
              </Select>

              <div className="flex items-center justify-between gap-3 pt-2">
                <Button
                  variant="secondary"
                  onClick={() => setStep(2)}
                  leftIcon={<ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
                >
                  {isAr ? 'رجوع' : 'Retour'}
                </Button>
                <Button
                  size="lg"
                  onClick={handleNext}
                  rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
                >
                  {isAr ? 'متابعة' : 'Continuer'}
                </Button>
              </div>
            </Card>
          )}

          {/* ÉTAPE 4 — Personnalisation & aperçu temps réel */}
          {step === 4 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <Card className="lg:col-span-7 p-6 sm:p-8 space-y-5">
                <div className="space-y-1">
                  <h1 className="text-2xl font-bold text-[#0F172A]">
                    {isAr ? 'خصّص بطاقتك' : 'Personnaliser ma carte'}
                  </h1>
                  <p className="text-sm text-slate-600">
                    {isAr
                      ? 'يمكنك إضافة الشعار أو تغيير الألوان الآن أو لاحقاً من لوحة التحكم.'
                      : 'Logo et couleurs sont facultatifs et modifiables à tout moment.'}
                  </p>
                </div>

                {logoUrl ? (
                  <div className="flex items-center gap-4 p-3 rounded-[12px] border border-slate-200 bg-[#F8FAFC]">
                    <img src={logoUrl} alt="Logo" className="w-14 h-14 rounded-[10px] object-cover border border-slate-200 bg-white" />
                    <button
                      type="button"
                      onClick={() => setLogoUrl('')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B91C1C] hover:underline"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{isAr ? 'حذف الشعار' : 'Retirer le logo'}</span>
                    </button>
                  </div>
                ) : (
                  <FileUploader
                    id="reg-logo"
                    label={isUploadingLogo ? '...' : isAr ? 'أضف شعار محلك (اختياري)' : 'Ajouter votre logo (optionnel)'}
                    helper={isAr ? 'PNG أو JPG أو WEBP — حد أقصى 2 ميغابايت' : 'PNG, JPG ou WEBP — 2 Mo maximum'}
                    onFileSelect={handleLogoFile}
                  />
                )}

                <div className="space-y-2">
                  <span className="block text-sm font-medium text-slate-800">
                    {isAr ? 'اختر ألوان البطاقة' : 'Palette rapide'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {CARD_COLOR_PRESETS.map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() => {
                          setPrimaryColor(p.primary);
                          setBackgroundColor(p.bg);
                        }}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-[10px] border text-xs font-semibold ${
                          primaryColor === p.primary && backgroundColor === p.bg
                            ? 'border-[#047857] bg-[#ECFDF5] text-[#064E3B]'
                            : 'border-slate-200 bg-white text-slate-700'
                        }`}
                      >
                        <span className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: p.primary }} />
                        <span>{p.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {contrastRatio < 4.5 && (
                  <Alert tone="warning" title={isAr ? 'انتبه للوضوح' : 'Contraste faible'}>
                    <span className="inline-flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                      {isAr
                        ? 'يُنصح باختيار خلفية أغمق لزيادة وضوح النص.'
                        : 'Choisissez un fond plus sombre pour garder le texte parfaitement lisible.'}
                    </span>
                  </Alert>
                )}

                <div className="flex items-center justify-between gap-3 pt-2">
                  <Button
                    variant="secondary"
                    disabled={submitting}
                    onClick={() => setStep(3)}
                    leftIcon={<ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
                  >
                    {isAr ? 'رجوع' : 'Retour'}
                  </Button>
                  <Button
                    size="lg"
                    loading={submitting}
                    onClick={handleCreateAccount}
                    rightIcon={<CheckCircle2 className="w-4 h-4" aria-hidden="true" />}
                  >
                    {isAr ? `تفعيل ${TRIAL_DAYS} يوماً مجاناً` : `Activer mes ${TRIAL_DAYS} jours gratuits`}
                  </Button>
                </div>
              </Card>

              <div className="lg:col-span-5 flex flex-col items-center gap-3">
                <LoyaltyPassSimulator
                  businessName={businessName || (isAr ? 'اسم محلك' : 'Votre commerce')}
                  logoUrl={logoUrl}
                  programType={programType}
                  stampsCount={welcomeBonus || 1}
                  stampsRequired={stampsRequired}
                  pointsCount={welcomeBonus * 10 || 10}
                  rewardTitleFr={rewardTitleFr}
                  rewardTitleAr={rewardTitleAr}
                  primaryColor={primaryColor}
                  backgroundColor={backgroundColor}
                  customerPhone="0550 •• •• 12"
                  qrToken="apercu-inscription"
                  isArabic={isAr}
                />
                <span className="text-xs text-slate-500">
                  {isAr ? 'معاينة مباشرة لبطاقة الزبون' : 'Aperçu en temps réel de votre carte'}
                </span>
              </div>
            </div>
          )}

          {/* ÉTAPE 5 — Activation */}
          {step === 5 && createdMerchant && (
            <Card className="p-6 sm:p-8 text-center space-y-6">
              <div className="w-14 h-14 rounded-full bg-[#ECFDF5] text-[#047857] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>

              <div className="space-y-2">
                <h1 className="text-2xl font-bold text-[#0F172A]">
                  {isAr ? 'برنامجك جاهز!' : 'Mon programme est prêt'}
                </h1>
                <p className="text-sm text-slate-600">
                  {isAr
                    ? `تم تفعيل ${TRIAL_DAYS} يوماً مجاناً لـ ${createdMerchant.business_name}.`
                    : `Vos ${TRIAL_DAYS} jours d’essai gratuit sont actifs pour ${createdMerchant.business_name}.`}
                </p>
              </div>

              <div className="flex justify-center">
                <QRCodeDisplay value={joinUrl} size={180} label={`/join/${createdMerchant.slug}`} />
              </div>

              <div className="text-start bg-[#F8FAFC] border border-slate-200 rounded-[12px] p-4 space-y-2 text-sm text-slate-700">
                <p className="font-semibold text-[#0F172A]">
                  {isAr ? 'خطوات البدء السريع :' : 'Pour démarrer dès maintenant :'}
                </p>
                <ol className="list-decimal list-inside space-y-1 text-xs sm:text-sm">
                  <li>{isAr ? 'اطبع ملصق QR وضعه عند الكاونتر.' : 'Téléchargez et imprimez votre affiche QR pour la caisse.'}</li>
                  <li>{isAr ? 'اطلب من أول زبون مسح الرمز بهاتفه.' : 'Faites scanner l’affiche par votre premier client.'}</li>
                  <li>{isAr ? 'استعمل شاشة الكاشير لتسجيل الأختام أو النقاط.' : 'Validez ses achats depuis Ma caisse sur votre téléphone.'}</li>
                </ol>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="secondary"
                  fullWidth
                  leftIcon={<Printer className="w-4 h-4" aria-hidden="true" />}
                  onClick={() => router.push('/dashboard/poster')}
                >
                  {isAr ? 'تحميل ملصق QR للطباعة' : 'Télécharger l’affiche QR'}
                </Button>
                <Button
                  fullWidth
                  rightIcon={<ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />}
                  onClick={() => router.push('/dashboard')}
                >
                  {isAr ? 'فتح لوحة التحكم' : 'Ouvrir mon tableau de bord'}
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

export default function RegisterMerchantPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-6 text-sm text-slate-600">
          Chargement du parcours d’inscription...
        </div>
      }
    >
      <RegisterWizardContent />
    </Suspense>
  );
}
