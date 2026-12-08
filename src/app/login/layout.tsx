import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Connexion Commerçant & Caissier | FidelityDZ',
  description:
    'Accédez à votre tableau de bord commerçant ou au scanner caisse FidelityDZ pour gérer vos cartes de fidélité en Algérie.',
  alternates: { canonical: '/login' },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
