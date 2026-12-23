'use client';

import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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

        {/* 5. Démonstration interactive simplifiée sans inscription */}
        <InteractiveSandboxDemo />

        {/* 6. Solutions adaptées aux 5 métiers tendance */}
        <SectorsPreviewSection />

        {/* 7. Fonctionnalités principales & Présentation du tableau de bord */}
        <FeaturesAndDashboardSection />

        {/* 8. Simulateur de chiffre d'affaires simplifié */}
        <ProfitabilitySimulator />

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
    </div>
  );
}
