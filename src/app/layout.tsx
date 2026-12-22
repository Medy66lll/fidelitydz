import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Inter, IBM_Plex_Sans_Arabic } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { MerchantProvider } from '@/context/MerchantContext';
import JsonLdSchema from '@/components/JsonLdSchema';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-heading',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#047857',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.fidelitydz.com'),
  alternates: {
    canonical: '/',
    languages: {
      'fr-DZ': '/',
      'ar-DZ': '/',
    },
  },
  title: 'FidelityDZ — Faites revenir vos clients plus souvent | Carte de fidélité digitale en Algérie',
  description:
    'Créez votre carte de fidélité digitale en quelques minutes. Sans application à télécharger pour vos clients, sans matériel supplémentaire. 30 jours d’essai gratuit puis paiement en dinars algériens.',
  manifest: '/api/manifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/logo.png', type: 'image/png', sizes: '1024x1024' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'FidelityDZ',
  },
  openGraph: {
    title: 'FidelityDZ — Faites revenir vos clients plus souvent',
    description:
      'Carte de fidélité digitale simple pour les commerçants algériens. Sans application à télécharger, essai gratuit de 30 jours.',
    type: 'website',
    locale: 'fr_DZ',
    alternateLocale: ['ar_DZ'],
    url: 'https://www.fidelitydz.com',
    siteName: 'FidelityDZ',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FidelityDZ — Carte de fidélité digitale pour les commerces algériens',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FidelityDZ — Carte de fidélité digitale pour commerces algériens',
    description:
      'Récompensez vos clients fidèles, faites revenir ceux qui ne viennent plus et gérez votre programme depuis votre téléphone. Essai gratuit 30 jours.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      dir="ltr"
      className={`${plusJakarta.variable} ${inter.variable} ${ibmPlexArabic.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text-primary)] antialiased">
        <JsonLdSchema />
        <LanguageProvider>
          <MerchantProvider>{children}</MerchantProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
