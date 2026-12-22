import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { SectorIcon } from '@/components/landing/SectorsPreviewSection';
import { SECTORS_DATA } from '@/lib/sectorsData';
import { Breadcrumb } from '@/components/ui';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Solutions de fidélité par métier en Algérie | FidelityDZ',
  description:
    'Découvrez nos modèles de cartes de fidélité digitales adaptés aux cafés, restaurants, fast-foods, boulangeries, barbiers, instituts, boutiques, parfumeries, lavages auto, salles de sport et supérettes.',
  alternates: { canonical: '/solutions' },
};

export default function SolutionsIndexPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header />
      <main className="flex-1 fdz-container py-10 sm:py-14 space-y-8">
        <Breadcrumb
          items={[
            { label: 'Accueil', href: '/' },
            { label: 'Solutions par métier' },
          ]}
        />
        <div className="max-w-3xl space-y-3">
          <h1 className="fdz-page-h1 text-[#0F172A]">Solutions par métier</h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Choisissez votre secteur d’activité pour découvrir un exemple de carte personnalisée, des idées de récompenses, une démonstration dédiée et un simulateur de rentabilité préconfiguré.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTORS_DATA.map((sector) => (
            <Link
              key={sector.slug}
              href={`/solutions/${sector.slug}`}
              className="group bg-white border border-slate-200 rounded-[16px] p-6 hover:border-slate-300 hover:shadow-md transition-all flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-[12px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center">
                <SectorIcon iconKey={sector.iconKey} className="w-5 h-5" />
              </div>
              <div className="space-y-1 flex-1">
                <h2 className="text-lg font-semibold text-[#0F172A] group-hover:text-[#047857] transition-colors">
                  {sector.nameFr}
                </h2>
                <p className="text-xs font-medium text-slate-500">{sector.nameAr}</p>
                <p className="text-sm text-slate-600 pt-1 leading-relaxed">{sector.subheadlineFr}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#047857]">
                <span>Voir la solution</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
      <WhatsAppButton variant="floating" source="solutions_index" />
    </div>
  );
}
