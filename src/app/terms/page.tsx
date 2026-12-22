'use client';

import React from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { FileText, ArrowLeft } from 'lucide-react';

export default function TermsOfUsePage() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900">
      <Header />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-6 max-w-4xl mx-auto w-full space-y-6">
        <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 hover:underline">
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{isAr ? 'العودة إلى الرئيسية' : "Retour à l'accueil"}</span>
        </Link>

        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {isAr
                  ? 'شروط الاستخدام (Terms of Use)'
                  : "Conditions Générales d'Utilisation (Terms of Use)"}
              </h1>
              <p className="text-xs text-slate-500">
                {isAr
                  ? 'FidelityDZ SaaS — شروط الخدمة والاشتراك والاسترداد في الجزائر'
                  : 'FidelityDZ SaaS — Conditions de service, paiement, remboursement et litiges'}
              </p>
            </div>
          </div>

          {isAr ? (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">1. موضوع الخدمة</h2>
              <p>
                توفر منصة FidelityDZ حلاً رقمياً (SaaS) لبطاقات الولاء عبر رمز الاستجابة السريعة (QR Code) للتجار والمقاهي والمطاعم والمتاجر في الجزائر، دون الحاجة لتحميل أي تطبيق من طرف الزبائن.
              </p>

              <h2 className="text-base font-bold text-slate-900">2. التجربة المجانية والاشتراك</h2>
              <p>
                يستفيد كل تاجر جديد من فترة تجربة مجانية لمدة 30 يوماً بدون التزام وبدون بطاقة بنكية. بعد انتهاء الفترة التجريبية، تبلغ قيمة الاشتراك الأساسي 3900 دج شهرياً (يشمل 100 بطاقة نشطة) مع إضافات شهرية اختيارية وفق ما هو موضح في صفحة الأسعار.
              </p>

              <h2 className="text-base font-bold text-slate-900">3. طرق الدفع المعتمدة</h2>
              <p>
                يتم تسديد الاشتراكات بالدينار الجزائري عبر الوسائل الرسمية المعتمدة: التحويل عبر بريدي موب (BaridiMob RIP)، الدفع عبر بريد الجزائر (CCP)، أو الدفع الإلكتروني ببطاقة الذهبية وCIB عبر Chargily Pay.
              </p>

              <h2 className="text-base font-bold text-slate-900">4. سياسة الإلغاء والاسترداد</h2>
              <p>
                يمكن للتاجر إلغاء اشتراكه في أي وقت دون أي رسوم إضافية أو التزام طويل الأمد. في حالة حدوث خطأ في الفوترة (مثل الدفع المزدوج) أو عطل تقني جوهري يمنع استخدام الخدمة ولم يتم حله خلال 72 ساعة، يحق للتاجر طلب استرداد كامل المبلغ المدفوع لنفس الشهر خلال 7 أيام من تاريخ الدفع.
              </p>

              <h2 className="text-base font-bold text-slate-900">5. المسؤوليات وحل النزاعات</h2>
              <p>
                يلتزم التاجر باستخدام المنصة وفق القوانين الجزائرية المعمول بها واحترام خصوصية بيانات زبائنه. في حال نشوب أي نزاع، يتم السعي أولاً لحله ودياً عبر التواصل المباشر مع فريق الدعم على البريد الإلكتروني:{' '}
                <a href="mailto:fidelitydz.service@gmail.com" className="text-emerald-600 font-bold hover:underline">
                  fidelitydz.service@gmail.com
                </a>
                .
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm text-slate-600 leading-relaxed">
              <h2 className="text-base font-bold text-slate-900">1. Objet du service</h2>
              <p>
                FidelityDZ fournit une plateforme SaaS de cartes de fidélité digitales par QR Code destinée aux commerçants, cafés, restaurants et boutiques en Algérie, sans aucune application à télécharger pour les clients finaux.
              </p>

              <h2 className="text-base font-bold text-slate-900">2. Essai gratuit et abonnement</h2>
              <p>
                Chaque nouveau commerçant bénéficie d&apos;un essai gratuit de 30 jours sans engagement et sans carte bancaire requise. Au-delà de la période d&apos;essai, l&apos;abonnement de base est facturé 3 900 DZD / mois (100 cartes actives incluses) avec des extensions mensuelles optionnelles détaillées sur la page de tarification.
              </p>

              <h2 className="text-base font-bold text-slate-900">3. Modalités de paiement</h2>
              <p>
                Les règlements s&apos;effectuent en Dinars Algériens (DZD) via nos moyens de paiement officiels : virement BaridiMob (RIP), mandat ou versement CCP Algérie Poste, ainsi que le paiement en ligne par carte Edahabia et CIB via Chargily Pay.
              </p>

              <h2 className="text-base font-bold text-slate-900">4. Politique de résiliation et de remboursement</h2>
              <p>
                L&apos;abonnement est sans engagement : le commerçant peut résilier à tout moment avant le renouvellement suivant. En cas d&apos;erreur de facturation (double paiement) ou de dysfonctionnement technique majeur empêchant l&apos;utilisation normale du service et non résolu sous 72 heures, un remboursement intégral de la mensualité concernée peut être demandé dans un délai de 7 jours suivant le paiement.
              </p>

              <h2 className="text-base font-bold text-slate-900">5. Responsabilités et règlement des litiges</h2>
              <p>
                Le commerçant s&apos;engage à utiliser la plateforme conformément à la législation algérienne en vigueur et à respecter la confidentialité des données de ses clients (Loi 18-07). En cas de réclamation ou de litige, une solution amiable est privilégiée en priorité via notre support officiel à l&apos;adresse :{' '}
                <a href="mailto:fidelitydz.service@gmail.com" className="text-emerald-600 font-bold hover:underline">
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
