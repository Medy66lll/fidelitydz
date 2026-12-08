import type { Metadata } from 'next';
import { unpackLogoAndName } from '@/lib/pwa-server';

type Props = {
  params: Promise<{ merchantSlug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { merchantSlug } = await params;
  const cleanSlug = decodeURIComponent(merchantSlug || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  let businessName = cleanSlug || 'Votre Commerce';

  try {
    const supabaseUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '').replace(/\/+$/, '');
    const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '').trim();
    if (supabaseUrl && key && cleanSlug) {
      const res = await fetch(
        `${supabaseUrl}/rest/v1/merchants?slug=eq.${encodeURIComponent(cleanSlug)}&select=business_name,logo_url&limit=1`,
        { headers: { apikey: key, Authorization: `Bearer ${key}` }, next: { revalidate: 300 } }
      );
      if (res.ok) {
        const rows = await res.json();
        if (Array.isArray(rows) && rows[0]) {
          businessName = unpackLogoAndName(rows[0]).businessName || businessName;
        }
      }
    }
  } catch {}

  return {
    title: `Carte de Fidélité — ${businessName} | FidelityDZ`,
    description: `Rejoignez le programme de fidélité digital de ${businessName} en 5 secondes avec votre numéro 05/06/07. Sans application à télécharger.`,
    robots: { index: false, follow: false },
  };
}

export default function JoinLayout({ children }: { children: React.ReactNode }) {
  return children;
}
