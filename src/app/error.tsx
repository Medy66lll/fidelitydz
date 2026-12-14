'use client';

import React from 'react';

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6">
      <div className="max-w-md w-full rounded-2xl border border-white/10 bg-slate-900 p-8 text-center space-y-4">
        <h2 className="text-xl font-bold">Une erreur inattendue est survenue</h2>
        <p className="text-sm text-slate-400">
          Notre équipe technique a été informée. Aucune donnée sensible n&apos;a été exposée.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition"
        >
          Réessayer
        </button>
      </div>
    </div>
  );
}
