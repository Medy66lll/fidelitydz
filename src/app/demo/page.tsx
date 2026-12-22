'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import InteractiveSandboxDemo from '@/components/InteractiveSandboxDemo';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Breadcrumb } from '@/components/ui';
import { useLanguage } from '@/context/LanguageContext';

function DemoContent() {
  const { language } = useLanguage();
  const searchParams = useSearchParams();
  const isAr = language === 'ar';
  const rawRole = searchParams?.get('role');
  const initialRole: 'manager' | 'cashier' | 'customer' =
    rawRole === 'manager' || rawRole === 'customer' || rawRole === 'cashier' ? rawRole : 'cashier';

  return (
    <main className="flex-1 fdz-container py-10 sm:py-14 space-y-6">
      <Breadcrumb
        items={[
          { label: isAr ? 'الرئيسية' : 'Accueil', href: '/' },
          { label: isAr ? 'تجربة تفاعلية' : 'Démonstration interactive' },
        ]}
      />
      <div className="max-w-3xl space-y-2">
        <h1 className="fdz-page-h1 text-[#0F172A]">
          {isAr ? 'جرّب FidelityDZ بدون إنشاء حساب' : 'Testez FidelityDZ sans inscription'}
        </h1>
        <p className="text-base text-slate-600">
          {isAr
            ? 'اكتشف تجربة المدير، الكاشير والزبون في بيئة معزولة بالكامل.'
            : 'Découvrez les trois expériences (gérant, caissier, client) dans un environnement totalement isolé.'}
        </p>
      </div>
      <InteractiveSandboxDemo initialRole={initialRole} />
    </main>
  );
}

export default function DemoPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header />
      <Suspense fallback={<div className="flex-1 fdz-container py-14 text-sm text-slate-500">Chargement...</div>}>
        <DemoContent />
      </Suspense>
      <Footer />
      <WhatsAppButton variant="floating" source="demo_page" />
    </div>
  );
}
