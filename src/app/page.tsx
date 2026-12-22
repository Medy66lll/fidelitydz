'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import HeroSection from '@/components/landing/HeroSection';
import ProblemsSolutionsSection from '@/components/landing/ProblemsSolutionsSection';
import ExplainerVideoSection from '@/components/landing/ExplainerVideoSection';
import HowItWorksSection from '@/components/landing/HowItWorksSection';
import InteractiveSandboxDemo from '@/components/InteractiveSandboxDemo';
import SectorsPreviewSection from '@/components/landing/SectorsPreviewSection';
import FeaturesAndDashboardSection from '@/components/landing/FeaturesAndDashboardSection';
import ProfitabilitySimulator from '@/components/ProfitabilitySimulator';
import VerifiedSocialProofSection from '@/components/landing/VerifiedSocialProofSection';
import TransparentPricingSection from '@/components/landing/TransparentPricingSection';
import SecurityPrivacySection from '@/components/landing/SecurityPrivacySection';
import CompleteFaqSection from '@/components/landing/CompleteFaqSection';
import FinalCtaSection from '@/components/landing/FinalCtaSection';
import { useLanguage } from '@/context/LanguageContext';

export default function LandingPage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <div className="flex flex-col min-h-screen bg-white text-[#0F172A]">
      <Header />

      <main className="flex-1">
        {/* 1. Hero Section & Aperçu réel du produit */}
        <HeroSection />

        {/* 2. Problèmes / Solutions concrètes */}
        <ProblemsSolutionsSection />

        {/* 3. Vidéo explicative réelle 52s */}
        <ExplainerVideoSection />

        {/* 4. Fonctionnement en 3 étapes */}
        <HowItWorksSection />

        {/* 5. Démonstration interactive sans inscription (3 rôles) */}
        <section id="demo" className="fdz-section bg-[#F8FAFC] border-b border-slate-200">
          <div className="fdz-container space-y-8">
            <div className="max-w-3xl mx-auto text-center space-y-3">
              <p className="text-sm font-semibold text-[#047857]">
                {isAr ? 'جرّب بنفسك بدون تسجيل' : 'Testez sans créer de compte'}
              </p>
              <h2 className="fdz-h2 text-[#0F172A]">
                {isAr
                  ? 'ديمو تفاعلي: المدير، الكاشير والزبون'
                  : 'Essayez FidelityDZ dans la peau du gérant, du caissier et du client'}
              </h2>
              <p className="text-base text-slate-600">
                {isAr
                  ? 'انتقل بين الأدوار الثلاثة وشاهد كيف تتحدث بطاقة الولاء مباشرة.'
                  : 'Passez librement d’un rôle à l’autre pour comprendre le fonctionnement réel avant de vous inscrire.'}
              </p>
            </div>
            <InteractiveSandboxDemo />
          </div>
        </section>

        {/* 6. Solutions adaptées aux 12 métiers */}
        <SectorsPreviewSection />

        {/* 7. Fonctionnalités principales & Présentation du tableau de bord */}
        <FeaturesAndDashboardSection />

        {/* 8. Simulateur de rentabilité interactif */}
        <section id="simulateur" className="fdz-section bg-white border-t border-slate-200">
          <div className="fdz-container space-y-8">
            <div className="max-w-3xl mx-auto text-center space-y-3">
              <p className="text-sm font-semibold text-[#047857]">
                {isAr ? 'حاسبة المردودية التفاعلية' : 'Simulateur de rentabilité'}
              </p>
              <h2 className="fdz-h2 text-[#0F172A]">
                {isAr
                  ? 'قدّر مردودية برنامج الولاء في محلك'
                  : 'Estimez l’impact potentiel sur vos ventes'}
              </h2>
              <p className="text-base text-slate-600">
                {isAr
                  ? 'اختر سيناريو أو عدّل الأرقام حسب نشاطك لمعرفة عدد المشتريات اللازمة لتغطية الاشتراك.'
                  : 'Choisissez un scénario ou ajustez les curseurs avec vos propres chiffres pour visualiser le seuil de rentabilité.'}
              </p>
            </div>
            <ProfitabilitySimulator />
          </div>
        </section>

        {/* 9. Preuves sociales vérifiées (masquée automatiquement si aucune preuve autorisée) */}
        <VerifiedSocialProofSection />

        {/* 10. Tarification transparente & Clarification des 100 cartes actives */}
        <TransparentPricingSection />

        {/* 11. Sécurité et confidentialité */}
        <SecurityPrivacySection />

        {/* 12. FAQ complète catégorisée et recherchable */}
        <CompleteFaqSection />

        {/* 13. Appel final à l'action */}
        <FinalCtaSection />
      </main>

      <Footer />
      <WhatsAppButton variant="floating" source="landing" />
    </div>
  );
}
