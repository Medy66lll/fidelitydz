'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F8FAFC] text-[#0F172A] p-6">
      <div className="max-w-md w-full rounded-[20px] border border-slate-200 bg-white p-8 text-center space-y-4 shadow-sm">
        <h2 className="text-xl font-bold">Une erreur inattendue est survenue</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Vous pouvez réessayer cette action en toute sécurité. Aucune donnée sensible n’a été exposée.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center h-12 px-6 rounded-[12px] bg-[#047857] hover:bg-[#065F46] text-sm font-semibold text-white transition-colors"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
