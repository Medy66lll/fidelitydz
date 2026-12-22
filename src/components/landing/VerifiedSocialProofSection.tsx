'use client';

import React, { useEffect, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { db } from '@/lib/db';
import { SocialProofEntry } from '@/lib/types';
import { Card, Badge } from '@/components/ui';
import { CheckCircle2 } from 'lucide-react';

export default function VerifiedSocialProofSection({ sectorFilter }: { sectorFilter?: string }) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [entries, setEntries] = useState<SocialProofEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    db.fetchPublicConfigAsync().then((cfg) => {
      if (!active) return;
      const authorized = (cfg.social_proof || []).filter(
        (entry) => entry.publication_authorized === true && entry.is_published === true
      );
      const filtered = sectorFilter
        ? authorized.filter(
            (e) => !e.sector || e.sector.toLowerCase().includes(sectorFilter.toLowerCase())
          )
        : authorized;
      setEntries(filtered);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, [sectorFilter]);

  // Règle stricte : aucune preuve sociale artificielle affichée si aucune donnée vérifiée n'est publiée
  if (!loaded || entries.length === 0) {
    return null;
  }

  const testimonials = entries.filter((e) => e.entry_type === 'TESTIMONIAL' || e.entry_type === 'CASE_STUDY');
  const partnerLogos = entries.filter((e) => e.entry_type === 'PARTNER_LOGO');
  const verifiedStats = entries.filter((e) => e.entry_type === 'VERIFIED_STAT');

  return (
    <section className="fdz-section bg-white border-t border-slate-200">
      <div className="fdz-container space-y-10">
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <p className="text-sm font-semibold text-[#047857]">
            {isAr ? 'آراء موثقة' : 'Preuves vérifiées'}
          </p>
          <h2 className="fdz-h2 text-[#0F172A]">
            {isAr ? 'تجارب حقيقية لتجار شركاء' : 'Retours authentiques de commerçants partenaires'}
          </h2>
        </div>

        {verifiedStats.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {verifiedStats.map((stat) => (
              <Card key={stat.id} className="text-center p-5 space-y-1">
                <p className="text-3xl font-bold text-[#0F172A] tabular-nums" dir="ltr">
                  {stat.stat_value}
                </p>
                <p className="text-xs text-slate-600">
                  {isAr ? stat.observed_results_ar || stat.quote_ar : stat.observed_results_fr || stat.quote_fr}
                </p>
              </Card>
            ))}
          </div>
        )}

        {testimonials.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <Badge tone="success">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isAr ? 'شهادة مرخصة للنشر' : 'Publication autorisée'}</span>
                  </Badge>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    « {isAr ? item.quote_ar || item.quote_fr : item.quote_fr || item.quote_ar} »
                  </p>
                  {(item.observed_results_fr || item.observed_results_ar) && (
                    <p className="text-xs font-medium text-[#047857] bg-[#ECFDF5] rounded-[10px] p-2.5">
                      {isAr
                        ? item.observed_results_ar || item.observed_results_fr
                        : item.observed_results_fr || item.observed_results_ar}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                  {item.photo_or_logo_url && (
                    <img
                      src={item.photo_or_logo_url}
                      alt={item.business_name}
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">
                      {item.merchant_person_name || item.business_name}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.business_name}
                      {item.sector ? ` • ${item.sector}` : ''}
                      {item.wilaya ? ` • ${item.wilaya}` : ''}
                    </p>
                    {item.display_date && (
                      <p className="text-[11px] text-slate-400 mt-0.5">{item.display_date}</p>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {partnerLogos.length > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-6 pt-4">
            {partnerLogos.map((logo) => (
              <div
                key={logo.id}
                className="flex items-center gap-2 px-4 py-2 rounded-[12px] border border-slate-200 bg-[#F8FAFC]"
              >
                {logo.photo_or_logo_url && (
                  <img
                    src={logo.photo_or_logo_url}
                    alt={logo.business_name}
                    className="h-7 w-7 rounded object-cover"
                  />
                )}
                <span className="text-sm font-semibold text-slate-700">{logo.business_name}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
