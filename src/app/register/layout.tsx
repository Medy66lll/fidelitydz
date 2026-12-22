import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Essai gratuit 30 jours — Créer votre carte de fidélité | FidelityDZ',
  description:
    'Créez votre compte FidelityDZ et configurez votre carte de fidélité digitale en quelques minutes. 30 jours d’essai gratuit sans engagement ni moyen de paiement requis.',
  alternates: { canonical: '/register' },
};

export default function RegisterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
