import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Essai Gratuit 14 Jours — Créer ma Carte de Fidélité | FidelityDZ',
  description:
    'Créez votre programme de fidélité digital en 2 minutes sans carte bancaire. 14 jours d’essai gratuit pour commerces, cafés et boutiques en Algérie.',
  alternates: { canonical: '/register' },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
