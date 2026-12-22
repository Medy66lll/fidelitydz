import Link from 'next/link';
import { QrCode, ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col items-center justify-center p-4 text-center">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-[20px] p-8 space-y-5 shadow-sm">
        <div className="w-12 h-12 rounded-[12px] bg-[#ECFDF5] text-[#047857] flex items-center justify-center mx-auto">
          <QrCode className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold">
          Page introuvable (404)
        </span>
        <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
          Cette page n’existe pas
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Le lien suivi n’existe pas ou a été déplacé. Retournez à l’accueil FidelityDZ ou connectez-vous à votre espace.
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <Link
            href="/"
            className="flex-1 h-11 px-4 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-white font-semibold text-sm flex items-center justify-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Accueil</span>
          </Link>
          <Link
            href="/login"
            className="flex-1 h-11 px-4 rounded-[12px] bg-white border border-slate-300 hover:bg-slate-50 text-[#0F172A] font-semibold text-sm flex items-center justify-center transition-colors"
          >
            Connexion
          </Link>
        </div>
      </div>
    </div>
  );
}
