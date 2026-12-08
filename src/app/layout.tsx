import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, Cairo } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { MerchantProvider } from '@/context/MerchantContext';
import JsonLdSchema from '@/components/JsonLdSchema';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-cairo',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#10b981',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.fidelitydz.com'),
  alternates: {
    canonical: '/',
  },
  title: 'FidelityDZ — N°1 de la Carte de Fidélité Digitale en Algérie',
  description:
    'Créez votre programme de fidélité digital en 2 minutes. Sans application à télécharger pour vos clients. QR Code, Tampons, Points, Offres VIP et Paiement sécurisé BaridiMob / CCP.',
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
    statusBarStyle: 'black-translucent',
    title: 'FidelityDZ',
  },
  openGraph: {
    title: 'FidelityDZ — Carte de Fidélité Digitale en Algérie',
    description:
      'Fidélisez vos clients en Algérie sur leur téléphone (05/06/07) par simple scan QR Code en caisse.',
    type: 'website',
    locale: 'fr_DZ',
    url: 'https://www.fidelitydz.com',
    siteName: 'FidelityDZ',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'FidelityDZ — Carte de Fidélité Digitale en Algérie',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FidelityDZ — Carte de Fidélité Digitale en Algérie',
    description:
      'La solution N°1 de fidélisation digitale pour commerces, cafés, restaurants et boutiques en Algérie.',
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
    <html lang="fr" dir="ltr" className={`${plusJakarta.variable} ${cairo.variable}`}>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <JsonLdSchema />
        <LanguageProvider>
          <MerchantProvider>{children}</MerchantProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
