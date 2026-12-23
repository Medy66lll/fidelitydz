'use client';

import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { db } from '@/lib/db';
import {
  buildWhatsappUrl,
  WHATSAPP_DEFAULT_MESSAGE_FR,
  WHATSAPP_DEFAULT_MESSAGE_AR,
  WHATSAPP_DEMO_MESSAGE_FR,
  WHATSAPP_DEMO_MESSAGE_AR,
} from '@/lib/pricingConfig';
import { trackEvent } from '@/lib/analytics';
import { useLanguage } from '@/context/LanguageContext';
import { useMerchant } from '@/context/MerchantContext';

export function usePublicWhatsapp() {
  const [waNumber, setWaNumber] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    db.fetchPublicConfigAsync().then((cfg) => {
      if (!active) return;
      setWaNumber(cfg.owner_whatsapp);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return { waNumber, isConfigured: Boolean(waNumber), loaded };
}

export interface WhatsAppButtonProps {
  variant?: 'floating' | 'inline' | 'demo' | 'subtle';
  label?: string;
  customMessage?: string;
  source?: string;
  className?: string;
  fullWidth?: boolean;
}

export default function WhatsAppButton({
  variant = 'inline',
  label,
  customMessage,
  source = 'site',
  className = '',
  fullWidth = false,
}: WhatsAppButtonProps) {
  const { language } = useLanguage();
  const { isAuthenticated } = useMerchant();
  const isAr = language === 'ar';
  const { waNumber, isConfigured, loaded } = usePublicWhatsapp();

  // Support WhatsApp strictement réservé aux commerçants inscrits
  if (!isAuthenticated) {
    return null;
  }

  const message =
    customMessage ||
    (variant === 'demo'
      ? isAr
        ? WHATSAPP_DEMO_MESSAGE_AR
        : WHATSAPP_DEMO_MESSAGE_FR
      : isAr
      ? WHATSAPP_DEFAULT_MESSAGE_AR
      : WHATSAPP_DEFAULT_MESSAGE_FR);

  const href = buildWhatsappUrl(waNumber, message);

  const defaultLabel =
    variant === 'demo'
      ? isAr
        ? 'اطلب عرضاً مخصصاً عبر واتساب'
        : 'Demander une démonstration'
      : isAr
      ? 'تواصل معنا عبر واتساب'
      : 'Nous contacter sur WhatsApp';

  if (variant === 'floating') {
    if (!loaded || !isConfigured || !href) return null;
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isAr ? 'تواصل عبر واتساب' : 'Discuter avec FidelityDZ sur WhatsApp'}
        onClick={() => trackEvent('whatsapp_click', { source: `floating_${source}` })}
        className="fixed bottom-4 end-4 z-40 inline-flex items-center gap-2 min-h-[48px] px-4 rounded-full bg-[#047857] hover:bg-[#065F46] text-white text-sm font-semibold shadow-lg border border-white/15 transition-colors mb-[env(safe-area-inset-bottom)]"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{isAr ? 'واتساب' : 'WhatsApp'}</span>
      </a>
    );
  }

  if (!isConfigured || !href) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title={
          isAr
            ? 'رقم واتساب قيد التفعيل حالياً. راسلنا عبر البريد الإلكتروني.'
            : 'Numéro WhatsApp professionnel non encore configuré. Contactez-nous par e-mail.'
        }
        className={`inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[12px] text-sm font-semibold border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>{label || (isAr ? 'واتساب غير مفعّل حالياً' : 'WhatsApp bientôt disponible')}</span>
      </button>
    );
  }

  const variantClasses =
    variant === 'subtle'
      ? 'bg-transparent hover:bg-[#ECFDF5] text-[#047857] border border-emerald-200'
      : 'bg-[#047857] hover:bg-[#065F46] text-white border border-transparent shadow-sm';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { source: `${variant}_${source}` })}
      className={`inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[12px] text-sm font-semibold transition-colors ${variantClasses} ${
        fullWidth ? 'w-full' : ''
      } ${className}`}
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>{label || defaultLabel}</span>
    </a>
  );
}
