import React from 'react';
import { BASE_PLAN_PRICE_DZD, TRIAL_DAYS } from '@/lib/pricingConfig';

export default function JsonLdSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.fidelitydz.com/#software',
        name: 'FidelityDZ',
        url: 'https://www.fidelitydz.com',
        email: 'fidelitydz.service@gmail.com',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Android, iOS',
        offers: [
          {
            '@type': 'Offer',
            name: `Essai gratuit ${TRIAL_DAYS} jours`,
            price: '0',
            priceCurrency: 'DZD',
            description: `Essai gratuit de ${TRIAL_DAYS} jours sans engagement ni moyen de paiement requis`,
          },
          {
            '@type': 'Offer',
            name: 'Abonnement Mensuel FidelityDZ (100 cartes actives incluses)',
            price: String(BASE_PLAN_PRICE_DZD),
            priceCurrency: 'DZD',
            description:
              'Jusqu’à 100 cartes clients actives, 100 notifications par semaine, 2 appareils simultanés, 3 offres actives et 1 établissement. Extensions mensuelles optionnelles disponibles.',
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: String(BASE_PLAN_PRICE_DZD),
              priceCurrency: 'DZD',
              unitText: 'MONTH',
            },
          },
        ],
        description:
          'Plateforme algérienne de carte de fidélité digitale pour commerces de proximité. Sans application à télécharger pour vos clients.',
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.fidelitydz.com/#faq',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Mes clients doivent-ils télécharger une application ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: "Non. La carte de fidélité digitale FidelityDZ s'ouvre directement dans le navigateur du téléphone par simple scan du QR code. Le client peut l'enregistrer sur son écran d'accueil.",
            },
          },
          {
            '@type': 'Question',
            name: 'Comment payer mon abonnement en Algérie ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Les règlements s’effectuent en dinars algériens (DZD) par virement BaridiMob (RIP) ou versement CCP Algérie Poste.',
            },
          },
          {
            '@type': 'Question',
            name: 'Combien dure l’essai gratuit ?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: `L’essai gratuit dure ${TRIAL_DAYS} jours, sans engagement et sans moyen de paiement requis.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
