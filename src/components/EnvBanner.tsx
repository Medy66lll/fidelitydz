'use client';

import React from 'react';
import { ShieldAlert, FlaskConical } from 'lucide-react';

interface EnvBannerProps {
  compact?: boolean;
}

export default function EnvBanner({ compact = false }: EnvBannerProps) {
  const rawEnv = (process.env.NEXT_PUBLIC_APP_ENV || process.env.NODE_ENV || 'development').toLowerCase();
  const isProd = rawEnv === 'production' || rawEnv === 'prod';

  if (isProd) {
    return (
      <div
        role="status"
        className={`w-full bg-red-600/95 text-white border-b border-red-400/40 ${
          compact ? 'px-3 py-1 text-[11px]' : 'px-4 py-2 text-xs'
        } font-bold flex items-center justify-center gap-2 tracking-wide`}
      >
        <ShieldAlert className="w-4 h-4 shrink-0" />
        <span>PRODUCTION — BASE DE DONNÉES EN DIRECT (Actions irréversibles protégées)</span>
      </div>
    );
  }

  return (
    <div
      role="status"
      className={`w-full bg-emerald-700/90 text-emerald-50 border-b border-emerald-400/40 ${
        compact ? 'px-3 py-1 text-[11px]' : 'px-4 py-1.5 text-xs'
      } font-bold flex items-center justify-center gap-2 tracking-wide`}
    >
      <FlaskConical className="w-4 h-4 shrink-0" />
      <span>ENVIRONNEMENT {rawEnv.toUpperCase()} — BASE DE TEST ISOLÉE</span>
    </div>
  );
}
