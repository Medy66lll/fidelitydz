import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Connexion gérant & caissier | FidelityDZ',
  description: 'Connectez-vous à votre tableau de bord gérant ou à votre écran caissier FidelityDZ.',
  alternates: { canonical: '/login' },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
