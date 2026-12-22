'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header />
      <main className="flex-1 fdz-container max-w-4xl py-10 sm:py-14 space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-[#047857] hover:underline">
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>{isAr ? 'العودة إلى الرئيسية' : 'Retour à l’accueil'}</span>
        </Link>
        <div className="bg-white rounded-[20px] p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
            <div className="w-10 h-10 rounded-[12px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                {isAr ? 'سياسة الخصوصية' : 'Politique de confidentialité'}
              </h1>
              <p className="text-xs text-slate-500">
                {isAr ? 'حماية البيانات الشخصية — FidelityDZ (القانون 18-07)' : 'Protection des données personnelles — FidelityDZ (Loi 18-07)'}
              </p>
            </div>
          </div>

          {isAr ? (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <h2 className="text-base font-semibold text-[#0F172A]">1. جمع الحد الأدنى من البيانات</h2>
              <p>
                نجمع فقط المعلومات الضرورية لتشغيل برنامج الولاء: اسم الزبون ورقم هاتفه عند التسجيل الطوعي، بالإضافة إلى البيانات المهنية للتجار المشتركين.
              </p>
              <h2 className="text-base font-semibold text-[#0F172A]">2. ملفات تعريف الارتباط وقياس الاستخدام</h2>
              <p>
                تستخدم المنصة ملفات تقنية ضرورية لتأمين الجلسة فقط، وقياسات استخدام مجهولة الهوية لتحسين الواجهة دون جمع كلمات مرور أو أرقام هواتف أو بيانات شخصية.
              </p>
              <h2 className="text-base font-semibold text-[#0F172A]">3. حقوق الاطلاع والحذف</h2>
              <p>
                وفقاً للقانون 18-07، يمكنك طلب الاطلاع على بياناتك أو تعديلها أو حذفها نهائياً في أي وقت بمراسلتنا على:{' '}
                <a href="mailto:fidelitydz.service@gmail.com" className="text-[#047857] font-semibold hover:underline" dir="ltr">
                  fidelitydz.service@gmail.com
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <h2 className="text-base font-semibold text-[#0F172A]">1. Collecte minimale des données</h2>
              <p>
                FidelityDZ collecte uniquement les informations strictement nécessaires au fonctionnement du programme de fidélité : le prénom et le numéro de téléphone des clients inscrits volontairement, ainsi que les coordonnées professionnelles des commerçants.
              </p>
              <h2 className="text-base font-semibold text-[#0F172A]">2. Cookies techniques et mesure d’audience anonyme</h2>
              <p>
                Notre plateforme utilise exclusivement des cookies de session nécessaires à la sécurité et à l’authentification, ainsi que des compteurs d’événements anonymes (sans mot de passe, ni e-mail, ni numéro de téléphone) destinés à améliorer le parcours utilisateur.
              </p>
              <h2 className="text-base font-semibold text-[#0F172A]">3. Droits d’accès et de suppression</h2>
              <p>
                Conformément à la Loi 18-07 relative à la protection des données personnelles, chaque utilisateur ou commerçant peut demander la consultation, la modification ou la suppression intégrale de ses données à tout moment à l’adresse :{' '}
                <a href="mailto:fidelitydz.service@gmail.com" className="text-[#047857] font-semibold hover:underline" dir="ltr">
                  fidelitydz.service@gmail.com
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
