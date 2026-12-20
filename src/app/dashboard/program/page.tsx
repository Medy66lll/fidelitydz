'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useMerchant } from '@/context/MerchantContext';
import LoyaltyPassSimulator from '@/components/LoyaltyPassSimulator';
import { LoyaltyProgram, Merchant, RewardTier } from '@/lib/types';
import { formatProximityMessage } from '@/lib/proximity';
import {
  CheckCircle2,
  Save,
  Check,
  Upload,
  Image as ImageIcon,
  Trash2,
  AlertCircle,
  ShieldCheck,
  KeyRound,
  Clock,
  MapPin,
  Crosshair,
  BellRing,
} from 'lucide-react';

export default function LoyaltyStudioPage() {
  const { t, language } = useLanguage();
  const { currentMerchant, program, updateMerchant } = useMerchant();
  const isAr = language === 'ar';

  const [programType, setProgramType] = useState<'STAMPS' | 'POINTS'>('STAMPS');
  const [stampsRequired, setStampsRequired] = useState(10);
  const [pointsRatio, setPointsRatio] = useState(1);
  const [rewardTitleFr, setRewardTitleFr] = useState('10ème Café ou Pâtisserie Offert');
  const [rewardTitleAr, setRewardTitleAr] = useState('القهوة أو الحلوى العاشرة مجاناً');
  const [welcomeBonus, setWelcomeBonus] = useState(1);
  const [primaryColor, setPrimaryColor] = useState('#10B981');
  const [backgroundColor, setBackgroundColor] = useState('#0F172A');
  const [logoUrl, setLogoUrl] = useState('');
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [logoError, setLogoError] = useState('');
  const [socialInstagram, setSocialInstagram] = useState('');
  const [socialFacebook, setSocialFacebook] = useState('');
  const [socialTiktok, setSocialTiktok] = useState('');
  const [socialMaps, setSocialMaps] = useState('');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [proximityNotificationMessage, setProximityNotificationMessage] = useState('');
  const [proximityTestNotice, setProximityTestNotice] = useState('');
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');
  const [googleReviewRewardEnabled, setGoogleReviewRewardEnabled] = useState(false);
  const [googleReviewRewardBonus, setGoogleReviewRewardBonus] = useState(1);
  const [rewardTiers, setRewardTiers] = useState<RewardTier[]>([]);
  const [cashierPin, setCashierPin] = useState('');
  const [scanCooldownMinutes, setScanCooldownMinutes] = useState(15);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (program) {
      setProgramType(program.program_type);
      setStampsRequired(program.stamps_required);
      setPointsRatio(program.points_per_100dzd || 1);
      setRewardTitleFr(program.reward_title_fr);
      setRewardTitleAr(program.reward_title_ar);
      setWelcomeBonus(program.welcome_bonus);
      setPrimaryColor(program.primary_color || '#10B981');
      setBackgroundColor(program.background_color || '#0F172A');
      setRewardTiers(Array.isArray(program.reward_tiers) ? program.reward_tiers : []);
    }
  }, [program]);

  useEffect(() => {
    if (currentMerchant) {
      setLogoUrl(currentMerchant.logo_url || '');
      setSocialInstagram(currentMerchant.social_instagram || '');
      setSocialFacebook(currentMerchant.social_facebook || '');
      setSocialTiktok(currentMerchant.social_tiktok || '');
      setSocialMaps(
        currentMerchant.social_maps !== undefined ? currentMerchant.social_maps : currentMerchant.address || ''
      );
      setLatitude(
        typeof currentMerchant.latitude === 'number' && Number.isFinite(currentMerchant.latitude)
          ? String(currentMerchant.latitude)
          : ''
      );
      setLongitude(
        typeof currentMerchant.longitude === 'number' && Number.isFinite(currentMerchant.longitude)
          ? String(currentMerchant.longitude)
          : ''
      );
      setProximityNotificationMessage(currentMerchant.proximity_notification_message || '');
      setGoogleReviewRewardEnabled(Boolean(currentMerchant.google_review_reward_enabled));
      setGoogleReviewRewardBonus(Number(currentMerchant.google_review_reward_bonus || 1));
      setCashierPin(currentMerchant.cashier_pin || '');
      setScanCooldownMinutes(Number(currentMerchant.scan_cooldown_minutes ?? 15));
    }
  }, [currentMerchant]);

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLogoError('');

    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/jpg'];
    if (!allowedTypes.includes(file.type.toLowerCase())) {
      setLogoError(
        isAr
          ? 'صيغة غير مدعومة. يرجى اختيار صورة PNG أو JPG أو WEBP.'
          : 'Format non supporté. Utilisez uniquement PNG, JPG ou WEBP.'
      );
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setLogoError(
        isAr
          ? 'حجم الصورة كبير جداً (الحد الأقصى 2 ميغابايت).'
          : 'Le fichier dépasse la taille maximale autorisée de 2 Mo.'
      );
      return;
    }

    setIsUploadingLogo(true);
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 256;
        let width = img.width;
        let height = img.height;
        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/png', 0.9);
          setLogoUrl(compressed);
        }
        setIsUploadingLogo(false);
      };
      img.onerror = () => {
        setLogoError(isAr ? 'تعذر قراءة ملف الصورة.' : 'Impossible de lire le fichier image.');
        setIsUploadingLogo(false);
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setLogoUrl('');
    setLogoError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDetectLocation = () => {
    setGeoError('');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGeoError(
        isAr
          ? 'المتصفح لا يدعم تحديد الموقع الجغرافي.'
          : "La géolocalisation n'est pas supportée par votre navigateur."
      );
      return;
    }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLatitude(pos.coords.latitude.toFixed(6));
        setLongitude(pos.coords.longitude.toFixed(6));
        setGeoLoading(false);
      },
      (err) => {
        setGeoLoading(false);
        setGeoError(
          err.code === 1
            ? isAr
              ? 'تم رفض إذن الموقع. يرجى السماح بالوصول أو إدخال الإحداثيات يدوياً.'
              : 'Permission refusée. Autorisez la localisation ou saisissez les coordonnées manuellement.'
            : isAr
            ? 'تعذر تحديد موقعك الحالي.'
            : 'Impossible de récupérer votre position actuelle.'
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleTestProximityNotification = async () => {
    const storeName = currentMerchant?.business_name || 'Votre commerce';
    const previewBody = formatProximityMessage(proximityNotificationMessage, storeName, isAr);
    const title = `📍 ${storeName}`;

    if (typeof window !== 'undefined' && 'Notification' in window) {
      let perm = Notification.permission;
      if (perm === 'default') {
        try {
          perm = await Notification.requestPermission();
        } catch {}
      }
      if (perm === 'granted') {
        try {
          new Notification(title, { body: previewBody, tag: 'proximity-test-' + Date.now() });
          setProximityTestNotice(
            isAr
              ? `تم إرسال إشعار تجريبي: "${previewBody}"`
              : `Notification test envoyée : « ${previewBody} »`
          );
          setTimeout(() => setProximityTestNotice(''), 5000);
          return;
        } catch {}
      }
    }
    setProximityTestNotice(
      isAr
        ? `معاينة الإشعار: "${previewBody}"`
        : `Aperçu de l'alerte (activez les notifications navigateur pour l'essai natif) : « ${previewBody} »`
    );
    setTimeout(() => setProximityTestNotice(''), 6000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentMerchant || !program || isSaving) return;

    setIsSaving(true);
    setSaveError('');
    setSavedSuccess(false);
    try {
      const updatedProg: LoyaltyProgram = {
        ...program,
        program_type: programType,
        stamps_required: stampsRequired,
        points_per_100dzd: pointsRatio,
        reward_title_fr: rewardTitleFr,
        reward_title_ar: rewardTitleAr,
        welcome_bonus: welcomeBonus,
        primary_color: primaryColor,
        background_color: backgroundColor,
        social_instagram: socialInstagram.trim(),
        social_facebook: socialFacebook.trim(),
        social_tiktok: socialTiktok.trim(),
        social_maps: socialMaps.trim(),
        google_review_reward_enabled: googleReviewRewardEnabled,
        google_review_reward_bonus: Number(googleReviewRewardBonus) || 1,
        reward_tiers: rewardTiers,
      };

      const parsedLat = latitude.trim() !== '' ? Number(latitude.trim()) : undefined;
      const parsedLng = longitude.trim() !== '' ? Number(longitude.trim()) : undefined;
      const hasValidGeo =
        parsedLat !== undefined &&
        parsedLng !== undefined &&
        Number.isFinite(parsedLat) &&
        Number.isFinite(parsedLng) &&
        parsedLat >= -90 &&
        parsedLat <= 90 &&
        parsedLng >= -180 &&
        parsedLng <= 180;

      const updatedMerchant: Merchant = {
        ...currentMerchant,
        logo_url: logoUrl,
        social_instagram: socialInstagram.trim(),
        social_facebook: socialFacebook.trim(),
        social_tiktok: socialTiktok.trim(),
        social_maps: socialMaps.trim(),
        latitude: hasValidGeo ? parsedLat : undefined,
        longitude: hasValidGeo ? parsedLng : undefined,
        proximity_notification_message: proximityNotificationMessage.trim().slice(0, 160),
        google_review_reward_enabled: googleReviewRewardEnabled,
        google_review_reward_bonus: Number(googleReviewRewardBonus) || 1,
        cashier_pin: cashierPin.trim(),
        scan_cooldown_minutes: Number(scanCooldownMinutes ?? 15),
      };

      // Sauvegarde atomique du commerce + programme en un seul appel serveur
      const saveRes = await updateMerchant(updatedMerchant, updatedProg);
      if (!saveRes.success) {
        setSaveError(
          saveRes.error ||
            (isAr
              ? 'تعذر حفظ التعديلات. يرجى إعادة تسجيل الدخول والمحاولة مجدداً.'
              : 'Impossible d’enregistrer les modifications. Vérifiez votre connexion ou reconnectez-vous.')
        );
        return;
      }

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch {
      setSaveError(
        isAr ? 'حدث خطأ في الاتصال بالخادم.' : 'Erreur réseau lors de la sauvegarde.'
      );
    } finally {
      setIsSaving(false);
    }
  };

  const colorPresets = [
    { name: 'Émeraude Algérie', primary: '#10B981', bg: '#0F172A' },
    { name: 'Or Ambré', primary: '#F59E0B', bg: '#0F172A' },
    { name: 'Bleu Royal', primary: '#2563EB', bg: '#0F172A' },
    { name: 'Rouge Rubis', primary: '#E11D48', bg: '#18181B' },
    { name: 'Violet Sombre', primary: '#8B5CF6', bg: '#09090B' },
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {t('studio_title')}
        </h2>
        <p className="text-sm text-slate-600">{t('studio_subtitle')}</p>
      </div>

      {savedSuccess && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 rounded-2xl flex items-center gap-2 text-sm font-bold shadow-sm">
          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          <span>{t('saved_success')}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm space-y-6"
        >
          {/* Logo du Commerce */}
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              {isAr ? 'شعار متجرك على البطاقة (Logo)' : 'Logo de votre commerce sur la carte'}
            </label>
            <p className="text-xs text-slate-500">
              {isAr
                ? 'أضف شعار متجرك ليظهر أعلى بطاقة ولاء الزبون وعلى ملصق الصندوق QR.'
                : "Ajoutez le logo de votre enseigne pour qu'il apparaisse sur la carte de vos clients et sur l'affiche QR de caisse."}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 pt-1">
              <div className="w-20 h-20 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-inner relative group">
                {logoUrl ? (
                  <img
                    src={logoUrl}
                    alt={currentMerchant?.business_name || 'Logo'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-2">
                    <ImageIcon className="w-7 h-7 text-slate-400 mx-auto" />
                    <span className="text-[10px] text-slate-400 block mt-0.5">Sans logo</span>
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-2 w-full">
                <input
                  aria-label="Téléverser un logo"
                  type="file"
                  ref={fileInputRef}
                  onChange={handleLogoUpload}
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                />

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploadingLogo}
                    className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                  >
                    <Upload className="w-3.5 h-3.5 text-emerald-400" />
                    <span>
                      {isUploadingLogo ? 'Optimisation...' : logoUrl ? 'Changer mon logo' : 'Téléverser mon logo'}
                    </span>
                  </button>

                  {logoUrl && (
                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-bold transition flex items-center gap-1 border border-red-200"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Supprimer</span>
                    </button>
                  )}
                </div>

                <p className="text-[11px] text-slate-400">
                  PNG, JPG ou WEBP (carré recommandé, max 2 Mo). Redimensionné automatiquement.
                </p>

                {logoError && (
                  <div className="text-xs text-red-600 font-semibold flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{logoError}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mode Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
              Mécanique du programme
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setProgramType('STAMPS')}
                className={`p-4 rounded-2xl border text-left rtl:text-right transition-all ${
                  programType === 'STAMPS'
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-sm ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-sm text-slate-900">{t('mode_stamps')}</span>
                  {programType === 'STAMPS' && <Check className="w-4 h-4 text-emerald-600" />}
                </div>
                <p className="text-xs text-slate-500">1 passage = 1 tampon. Idéal pour cafés & snacks.</p>
              </button>

              <button
                type="button"
                onClick={() => setProgramType('POINTS')}
                className={`p-4 rounded-2xl border text-left rtl:text-right transition-all ${
                  programType === 'POINTS'
                    ? 'border-emerald-500 bg-emerald-50/50 shadow-sm ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-sm text-slate-900">{t('mode_points')}</span>
                  {programType === 'POINTS' && <Check className="w-4 h-4 text-emerald-600" />}
                </div>
                <p className="text-xs text-slate-500">Points cumulés selon le montant en DZD.</p>
              </button>
            </div>
          </div>

          {/* Stamps or Points Config */}
          {programType === 'STAMPS' ? (
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 block">
                Nombre total de tampons pour le Cadeau Final (Personnalisable de 3 à 30)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {[5, 6, 8, 10, 12, 15, 20].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setStampsRequired(num)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      stampsRequired === num
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {num} tampons
                  </button>
                ))}
                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
                  <span className="text-xs font-bold text-slate-600">Autre :</span>
                  <input
                    aria-label="Nombre de tampons personnalisé"
                    type="number"
                    min={3}
                    max={30}
                    value={stampsRequired}
                    onChange={(e) =>
                      setStampsRequired(Math.max(3, Math.min(30, parseInt(e.target.value || '10', 10))))
                    }
                    className="w-16 bg-white border border-slate-300 rounded-lg py-1 px-2 text-xs font-mono font-bold text-center"
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-700 block">
                Ratio de Points pour chaque 100 DZD dépensés (Personnalisable)
              </label>
              <div className="flex flex-wrap items-center gap-2">
                {[1, 2, 5, 10].map((pts) => (
                  <button
                    key={pts}
                    type="button"
                    onClick={() => setPointsRatio(pts)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all ${
                      pointsRatio === pts
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                        : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {pts} pt / 100 DZD
                  </button>
                ))}
                <input
                  aria-label="Ratio de points personnalisé"
                  type="number"
                  min={1}
                  max={100}
                  value={pointsRatio}
                  onChange={(e) => setPointsRatio(Math.max(1, parseInt(e.target.value || '1', 10)))}
                  className="w-20 bg-slate-50 border border-slate-200 rounded-xl py-2 px-2.5 text-xs font-mono font-bold"
                />
              </div>
            </div>
          )}

          {/* MULTI-CADEAUX SUR LA MÊME CARTE */}
          <div className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xs font-extrabold text-slate-900">
                  🎁 Paliers Multi-Cadeaux sur la même carte (Optionnel)
                </h3>
                <p className="text-[11px] text-slate-600">
                  Offrez plusieurs cadeaux intermédiaires (ex: 1 boisson au 6ème tampon + 1 menu au {stampsRequired}ème
                  tampon).
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setRewardTiers((prev) => [
                    ...prev,
                    {
                      threshold: programType === 'STAMPS' ? Math.max(2, Math.floor(stampsRequired / 2)) : 50,
                      title_fr: programType === 'STAMPS' ? 'Boisson ou Dessert Offert' : 'Réduction -200 DZD',
                    },
                  ])
                }
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs whitespace-nowrap"
              >
                + Ajouter un cadeau
              </button>
            </div>

            {rewardTiers.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-emerald-200/70">
                {rewardTiers.map((tier, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-white p-2.5 rounded-xl border border-emerald-200">
                    <div className="w-24 sm:w-28 flex-shrink-0">
                      <label className="text-[10px] font-bold text-slate-500 block">
                        Palier ({programType === 'STAMPS' ? 'Tampon N°' : 'Points'})
                      </label>
                      <input
                        aria-label="Seuil du palier"
                        type="number"
                        min={1}
                        value={tier.threshold}
                        onChange={(e) => {
                          const val = Math.max(1, parseInt(e.target.value || '1', 10));
                          setRewardTiers((prev) => prev.map((t, i) => (i === idx ? { ...t, threshold: val } : t)));
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1 px-2 text-xs font-mono font-bold"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <label className="text-[10px] font-bold text-slate-500 block">
                        Nom du cadeau (Français)
                      </label>
                      <input
                        aria-label="Nom du cadeau en français"
                        type="text"
                        value={tier.title_fr}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRewardTiers((prev) => prev.map((t, i) => (i === idx ? { ...t, title_fr: val } : t)));
                        }}
                        placeholder="Ex: Boisson ou Dessert Offert"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1 px-2.5 text-xs font-semibold"
                      />
                    </div>
                    <div className="flex-1 min-w-0 hidden sm:block">
                      <label className="text-[10px] font-bold text-slate-500 block font-arabic text-right">
                        اسم الهدية (بالعربية)
                      </label>
                      <input
                        aria-label="Nom du cadeau en arabe"
                        type="text"
                        dir="rtl"
                        value={tier.title_ar || ''}
                        onChange={(e) => {
                          const val = e.target.value;
                          setRewardTiers((prev) => prev.map((t, i) => (i === idx ? { ...t, title_ar: val } : t)));
                        }}
                        placeholder="مثال: مشروب أو تحلية مجانية"
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg py-1 px-2.5 text-xs font-arabic"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setRewardTiers((prev) => prev.filter((_, i) => i !== idx))}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg mt-3"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reward Titles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700 block">{t('reward_name_fr')}</label>
              <input
                aria-label="Titre de la récompense en français"
                type="text"
                required
                value={rewardTitleFr}
                onChange={(e) => setRewardTitleFr(e.target.value)}
                placeholder="Ex: 10ème Café Offert"
                className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl py-2.5 px-3.5 text-sm outline-none transition-all"
              />
            </div>
          </div>

          {/* Welcome Bonus */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700 block">{t('welcome_bonus_label')}</label>
            <input
              aria-label="Bonus de bienvenue"
              type="number"
              min="0"
              max="10"
              value={welcomeBonus}
              onChange={(e) => setWelcomeBonus(parseInt(e.target.value || '0', 10))}
              className="w-32 bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white rounded-xl py-2.5 px-3.5 text-sm font-mono outline-none"
            />
            <p className="text-[11px] text-slate-500">
              Offert automatiquement au client lors de sa première inscription par téléphone.
            </p>
          </div>

          {/* NOUVEAU : SÉCURITÉ CAISSE (CODE PIN CAISSIER & COOLDOWN ANTI-FRAUDE) */}
          <div className="p-5 rounded-2xl bg-slate-900 text-white border border-slate-800 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-white">
                  🔐 Sécurité Caisse : Code PIN Caissier & Protection Anti-Fraude
                </h3>
                <p className="text-[11px] text-slate-400">
                  Protégez votre commerce contre les erreurs ou abus en caisse et séparez l&apos;accès Gérant de l&apos;accès Caissier.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1.5 bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                <label className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Code PIN Caissier (4 à 6 chiffres)</span>
                </label>
                <input
                  aria-label="Code PIN Caissier"
                  type="text"
                  maxLength={8}
                  placeholder="Ex: 2580 (optionnel)"
                  value={cashierPin}
                  onChange={(e) => setCashierPin(e.target.value.replace(/\s+/g, ''))}
                  className="w-full bg-slate-900 border border-slate-700 focus:border-emerald-500 rounded-lg py-2 px-3 text-xs font-mono text-white outline-none"
                />
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Si renseigné, vos employés peuvent se connecter avec ce PIN pour ouvrir uniquement le Scanner Caisse sans accès au Dashboard.
                </p>
              </div>

              <div className="space-y-1.5 bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
                <label className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Cooldown Anti-Fraude entre 2 scans</span>
                </label>
                <select
                  aria-label="Délai Anti-Fraude entre 2 scans"
                  value={scanCooldownMinutes}
                  onChange={(e) => setScanCooldownMinutes(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-slate-700 focus:border-amber-400 rounded-lg py-2 px-3 text-xs font-bold text-white outline-none"
                >
                  <option value={0}>Désactivé (0 minute)</option>
                  <option value={5}>5 minutes entre 2 scans du même client</option>
                  <option value={15}>15 minutes (Recommandé anti-fraude)</option>
                  <option value={30}>30 minutes entre 2 scans</option>
                  <option value={60}>1 heure (60 min) entre 2 scans</option>
                </select>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Empêche un caissier de créditer plusieurs tampons fictifs de suite sur la même carte client.
                </p>
              </div>
            </div>
          </div>

          {/* Colors customization */}
          <div className="space-y-3 pt-2">
            <label className="text-xs font-bold text-slate-700 block">
              Couleurs de la carte (Thèmes rapides ou Couleur personnalisée au choix)
            </label>
            <div className="flex flex-wrap gap-2.5">
              {colorPresets.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setPrimaryColor(preset.primary);
                    setBackgroundColor(preset.bg);
                  }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all ${
                    primaryColor === preset.primary
                      ? 'border-emerald-500 bg-slate-50 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <span
                    className="w-4 h-4 rounded-full border border-black/10"
                    style={{ backgroundColor: preset.primary }}
                  ></span>
                  <span>{preset.name}</span>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <input
                  aria-label="Sélecteur de couleur principale"
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                />
                <div className="flex-1">
                  <label className="text-[11px] font-bold text-slate-700 block">Couleur des Tampons & Accents</label>
                  <input
                    aria-label="Code hexadécimal couleur principale"
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-mono mt-0.5"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                <input
                  aria-label="Sélecteur de couleur de fond"
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => setBackgroundColor(e.target.value)}
                  className="w-10 h-10 rounded-xl cursor-pointer border-0 bg-transparent"
                />
                <div className="flex-1">
                  <label className="text-[11px] font-bold text-slate-700 block">Couleur de Fond de la Carte</label>
                  <input
                    aria-label="Code hexadécimal couleur de fond"
                    type="text"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-mono mt-0.5"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Réseaux Sociaux & Avis Google Maps Récompensé */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <div>
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                {isAr ? 'روابط التواصل الاجتماعي وخرائط جوجل' : 'Réseaux Sociaux & Localisation du Commerce'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isAr
                  ? 'تظهر هذه الروابط كأزرار مباشرة في أسفل بطاقة الزبون الرقمية.'
                  : "Ces boutons s'affichent directement sur la carte de fidélité de vos clients."}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Instagram (Lien ou @pseudo)</label>
                <input
                  aria-label="https://instagram.com/mon_commerce"
                  type="text"
                  placeholder="https://instagram.com/mon_commerce"
                  value={socialInstagram}
                  onChange={(e) => setSocialInstagram(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">Facebook (Lien de la page)</label>
                <input
                  aria-label="https://facebook.com/mon_commerce"
                  type="text"
                  placeholder="https://facebook.com/mon_commerce"
                  value={socialFacebook}
                  onChange={(e) => setSocialFacebook(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">TikTok (Lien ou @pseudo)</label>
                <input
                  aria-label="https://tiktok.com/@mon_commerce"
                  type="text"
                  placeholder="https://tiktok.com/@mon_commerce"
                  value={socialTiktok}
                  onChange={(e) => setSocialTiktok(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700 block">
                  Google Maps (Lien itinéraire ou fiche)
                </label>
                <input
                  aria-label="https://maps.app.goo.gl/..."
                  type="text"
                  placeholder="https://maps.app.goo.gl/..."
                  value={socialMaps}
                  onChange={(e) => setSocialMaps(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2 px-3 text-xs outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Position GPS pour notifications de proximité Google Wallet */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold text-slate-900 block">
                      {isAr
                        ? 'الموقع الجغرافي GPS (إشعارات القرب Google Wallet)'
                        : 'Position GPS du commerce (Notifications de proximité Google Wallet)'}
                    </span>
                    <span className="text-[11px] text-slate-500 block">
                      {isAr
                        ? 'اختياري: ينبه الزبون تلقائياً على هاتفه عند الاقتراب من متجرك.'
                        : 'Optionnel : affiche la carte sur l’écran de verrouillage du client lorsqu’il passe près de votre boutique.'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleDetectLocation}
                  disabled={geoLoading}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors disabled:opacity-60 flex-shrink-0"
                >
                  <Crosshair className={`w-3.5 h-3.5 ${geoLoading ? 'animate-spin' : ''}`} />
                  <span>
                    {geoLoading
                      ? isAr
                        ? 'جاري التحديد...'
                        : 'Localisation...'
                      : isAr
                      ? 'استخدام موقعي الحالي'
                      : 'Utiliser ma position actuelle'}
                  </span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 block">Latitude</label>
                  <input
                    aria-label="Latitude GPS"
                    type="number"
                    step="any"
                    placeholder="Ex: 36.7538"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs font-mono outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-600 block">Longitude</label>
                  <input
                    aria-label="Longitude GPS"
                    type="number"
                    step="any"
                    placeholder="Ex: 3.0588"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs font-mono outline-none focus:border-emerald-500"
                  />
                </div>
              </div>

              {geoError && (
                <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>{geoError}</span>
                </p>
              )}

              {/* Message de notification de proximité personnalisable */}
              <div className="pt-3 border-t border-slate-200/80 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <label className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                    <BellRing className="w-3.5 h-3.5 text-emerald-600" />
                    <span>
                      {isAr
                        ? 'رسالة الإشعار عند اقتراب الزبون من المحل'
                        : 'Message de notification à l’approche du magasin'}
                    </span>
                  </label>
                  <button
                    type="button"
                    onClick={handleTestProximityNotification}
                    className="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold transition-colors"
                  >
                    <BellRing className="w-3 h-3 text-emerald-400" />
                    <span>{isAr ? 'تجربة الإشعار' : 'Tester la notification'}</span>
                  </button>
                </div>
                <textarea
                  aria-label="Message de notification de proximité"
                  rows={2}
                  maxLength={160}
                  placeholder={
                    isAr
                      ? 'مثال: أنت بالقرب من {commerce}! أظهر بطاقتك واكسب نقاطاً مجانية.'
                      : 'Ex: Vous passez près de {commerce} ! Présentez votre carte fidélité pour cumuler vos avantages.'
                  }
                  value={proximityNotificationMessage}
                  onChange={(e) => setProximityNotificationMessage(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-2 px-3 text-xs outline-none focus:border-emerald-500 resize-none"
                />
                <div className="flex items-center justify-between text-[10px] text-slate-500">
                  <span>
                    {isAr
                      ? 'استخدم {commerce} لإدراج اسم محلك تلقائياً.'
                      : 'Astuce : utilisez {commerce} pour insérer automatiquement le nom de votre boutique.'}
                  </span>
                  <span className="font-mono">{proximityNotificationMessage.length}/160</span>
                </div>
                {proximityTestNotice && (
                  <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
                    {proximityTestNotice}
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-lg">⭐</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {isAr
                          ? 'مكافأة الزبائن عند تقييم المحل على Google Maps'
                          : 'Récompenser les avis Google Maps (+ Tampons / Points)'}
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                          googleReviewRewardEnabled
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {googleReviewRewardEnabled
                          ? isAr
                            ? 'مفعّل'
                            : 'Activé'
                          : isAr
                          ? 'معطّل'
                          : 'Désactivé'}
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-600 block">
                      {isAr
                        ? 'يحصل الزبون على مكافأة فورية في بطاقته عند الضغط على زر تقييم محلك.'
                        : 'Le client clique pour noter votre établissement et reçoit un bonus instantané sur sa carte.'}
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={googleReviewRewardEnabled}
                  aria-label="Activer ou désactiver le bonus avis Google Maps"
                  onClick={() => setGoogleReviewRewardEnabled((prev) => !prev)}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                    googleReviewRewardEnabled ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      googleReviewRewardEnabled ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {googleReviewRewardEnabled && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-amber-200/60">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 block">Bonus offert au client</label>
                    <select
                      aria-label="Bonus Google Maps"
                      value={googleReviewRewardBonus}
                      onChange={(e) => setGoogleReviewRewardBonus(Number(e.target.value))}
                      className="w-full bg-white border border-amber-300 rounded-xl py-2 px-3 text-xs font-bold outline-none"
                    >
                      <option value={1}>+1 Tampon / +10 Points offert</option>
                      <option value={2}>+2 Tampons / +20 Points offerts</option>
                      <option value={3}>+3 Tampons / +30 Points offerts</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-700 block">
                      Lien direct pour laisser un avis Google Maps *
                    </label>
                    <input
                      aria-label="Ex: https://g.page/r/.../review"
                      type="text"
                      placeholder="Ex: https://g.page/r/.../review"
                      value={socialMaps}
                      onChange={(e) => setSocialMaps(e.target.value)}
                      className="w-full bg-white border border-amber-300 rounded-xl py-2 px-3 text-xs outline-none font-mono"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {saveError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{saveError}</span>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              disabled={isSaving}
              className={`px-6 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-2 ${
                isSaving ? 'opacity-70 cursor-not-allowed' : ''
              }`}
            >
              <Save className={`w-4 h-4 ${isSaving ? 'animate-spin' : ''}`} />
              <span>{isSaving ? (isAr ? 'جاري الحفظ...' : 'Enregistrement...') : t('save_changes')}</span>
            </button>
          </div>
        </form>

        {/* Right: Real-time Live Preview */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col items-center">
          <div className="w-full text-center pb-4 mb-4 border-b border-slate-100">
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/60">
              Aperçu Smartphone en direct
            </span>
          </div>

          <LoyaltyPassSimulator
            businessName={currentMerchant?.business_name}
            category={currentMerchant?.category}
            logoUrl={logoUrl}
            programType={programType}
            stampsCount={7}
            stampsRequired={stampsRequired}
            pointsCount={140}
            rewardTitleFr={rewardTitleFr}
            rewardTitleAr={rewardTitleAr}
            rewardTiers={rewardTiers}
            primaryColor={primaryColor}
            backgroundColor={backgroundColor}
            isArabic={isAr}
          />
        </div>
      </div>
    </div>
  );
}
