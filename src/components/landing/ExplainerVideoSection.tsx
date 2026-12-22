'use client';

import React, { useState, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Play, Subtitles } from 'lucide-react';

const VIDEO_CHAPTERS = [
  { tFr: '0:00', tAr: '0:00', fr: 'Objectif & inscription', ar: 'الهدف والتسجيل' },
  { tFr: '0:15', tAr: '0:15', fr: 'Tableau de bord & carte', ar: 'لوحة التحكم والبطاقة' },
  { tFr: '0:33', tAr: '0:32', fr: 'Affiche QR & scan client', ar: 'ملصق QR ومسح الزبون' },
  { tFr: '0:51', tAr: '0:49', fr: 'Scan caissier & cadeau', ar: 'الكاشير والمكافأة' },
  { tFr: '1:03', tAr: '1:01', fr: 'Clients, relances & offres', ar: 'الزبائن والعروض' },
];

export default function ExplainerVideoSection() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [videoLang, setVideoLang] = useState<'ar' | 'fr'>('ar');
  const [activated, setActivated] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isVideoDarja = videoLang === 'ar';
  const videoSrc = isVideoDarja ? '/videos/fidelitydz-explainer-ar.mp4' : '/videos/fidelitydz-explainer.mp4';

  const handlePlay = () => {
    setActivated(true);
    setTimeout(() => {
      videoRef.current?.play().catch(() => {});
    }, 50);
  };

  const handleVideoLangChange = (nextLang: 'ar' | 'fr') => {
    setVideoLang(nextLang);
    if (activated) {
      setTimeout(() => {
        videoRef.current?.play().catch(() => {});
      }, 60);
    }
  };

  return (
    <section id="video" className="fdz-section bg-[#F8FAFC] border-y border-slate-200">
      <div className="fdz-container">
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-8">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'شاهد المنتج على أرض الواقع' : 'Découvrez le parcours complet'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr
              ? 'كيف يعمل FidelityDZ في دقيقة و15 ثانية'
              : 'Comment fonctionne FidelityDZ en 1 min 15'}
          </h2>
          <p className="text-base text-slate-600">
            {isAr
              ? 'من إعداد البرنامج وتخصيص البطاقة إلى مسح الكاشير، تسليم المكافأة وإعادة تذكير الزبائن الغائبين.'
              : 'De la configuration de votre carte jusqu’à la validation en caisse, l’utilisation d’une récompense et la relance des clients inactifs.'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-5">
          <div className="flex justify-center">
            <div
              role="group"
              aria-label={isAr ? 'اختر لغة صوت الفيديو' : 'Choisir la langue audio de la vidéo'}
              className="inline-flex items-center p-1 rounded-xl bg-white border border-slate-200 shadow-sm"
            >
              <button
                type="button"
                onClick={() => handleVideoLangChange('ar')}
                aria-pressed={isVideoDarja}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  isVideoDarja
                    ? 'bg-[#047857] text-white'
                    : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                {isAr ? 'بالدارجة الجزائرية' : 'Darja algérienne (الدارجة)'}
              </button>
              <button
                type="button"
                onClick={() => handleVideoLangChange('fr')}
                aria-pressed={!isVideoDarja}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  !isVideoDarja
                    ? 'bg-[#047857] text-white'
                    : 'text-slate-600 hover:text-[#0F172A] hover:bg-slate-50'
                }`}
              >
                {isAr ? 'بالفرنسية (Français)' : 'Français'}
              </button>
            </div>
          </div>

          <div className="relative aspect-video w-full rounded-[20px] overflow-hidden border border-slate-200 bg-[#0F172A] shadow-lg">
            {!activated ? (
              <button
                type="button"
                onClick={handlePlay}
                aria-label={isAr ? 'تشغيل الفيديو التوضيحي' : 'Lire la vidéo explicative FidelityDZ'}
                className="group relative w-full h-full flex items-center justify-center focus:outline-none"
              >
                <img
                  src="/videos/fidelitydz-explainer-poster.jpg"
                  alt={
                    isAr
                      ? 'صورة غلاف الفيديو التوضيحي لمنصة FidelityDZ'
                      : 'Aperçu de la vidéo explicative FidelityDZ montrant le tableau de bord et la carte client'
                  }
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                />
                <div className="relative z-10 flex flex-col items-center gap-3 p-6">
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#047857] group-hover:bg-[#065F46] text-white flex items-center justify-center shadow-xl border-4 border-white/90 transition-transform group-hover:scale-105">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white ms-1" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0F172A]/85 text-white text-xs font-semibold">
                    <Subtitles className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                    <span>
                      {isVideoDarja
                        ? isAr
                          ? '1 د 15 ث • بالدارجة الجزائرية + ترجمة'
                          : '1 min 15 • Voix off Darja + sous-titres'
                        : isAr
                          ? '1 د 16 ث • بالفرنسية + ترجمة'
                          : '1 min 16 • Voix off Français + sous-titres'}
                    </span>
                  </span>
                </div>
              </button>
            ) : (
              <video
                key={videoSrc}
                ref={videoRef}
                controls
                playsInline
                preload="metadata"
                poster="/videos/fidelitydz-explainer-poster.jpg"
                className="w-full h-full object-contain bg-[#0F172A]"
              >
                <source src={videoSrc} type="video/mp4" />
                <track
                  kind="subtitles"
                  src="/videos/subtitles-ar.vtt"
                  srcLang="ar"
                  label="العربية / الدارجة"
                  default={isVideoDarja}
                />
                <track
                  kind="subtitles"
                  src="/videos/subtitles-fr.vtt"
                  srcLang="fr"
                  label="Français"
                  default={!isVideoDarja}
                />
              </video>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-600">
            {VIDEO_CHAPTERS.map((chap) => (
              <span
                key={chap.tFr}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-slate-200"
              >
                <span className="font-semibold text-[#047857] tabular-nums" dir="ltr">
                  {isVideoDarja ? chap.tAr : chap.tFr}
                </span>
                <span>{isAr ? chap.ar : chap.fr}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
