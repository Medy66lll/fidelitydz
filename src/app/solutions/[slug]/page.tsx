import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SECTORS_DATA, getSectorBySlug } from '@/lib/sectorsData';
import SectorLandingView from '@/components/SectorLandingView';

export function generateStaticParams() {
  return SECTORS_DATA.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) {
    return { title: 'Solution introuvable | FidelityDZ' };
  }
  return {
    title: `Carte de fidélité pour ${sector.nameFr} | FidelityDZ`,
    description: `${sector.headlineFr}. ${sector.subheadlineFr}`,
    alternates: {
      canonical: `/solutions/${sector.slug}`,
      languages: {
        'fr-DZ': `/solutions/${sector.slug}`,
        'ar-DZ': `/solutions/${sector.slug}`,
      },
    },
    openGraph: {
      title: `FidelityDZ — ${sector.nameFr} (${sector.nameAr})`,
      description: sector.subheadlineFr,
      url: `https://www.fidelitydz.com/solutions/${sector.slug}`,
    },
  };
}

export default async function SectorSolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);
  if (!sector) {
    notFound();
  }
  return <SectorLandingView sector={sector} />;
}
