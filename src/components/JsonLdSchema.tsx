import React from 'react';

export default function JsonLdSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        '@id': 'https://www.fidelitydz.com/#software',
        'name': 'FidelityDZ',
        'url': 'https://www.fidelitydz.com',
        'email': 'fidelitydz.service@gmail.com',
        'applicationCategory': 'BusinessApplication',
        'operatingSystem': 'Web, Android, iOS',
        'offers': [
          {
            '@type': 'Offer',
            'name': 'Essai Gratuit 14 Jours',
            'price': '0',
            'priceCurrency': 'DZD',
            'description': 'Essai gratuit 14 jours sans carte bancaire requise'
          },
          {
            '@type': 'Offer',
            'name': 'Abonnement Mensuel Tout Compris',
            'price': '3900',
            'priceCurrency': 'DZD',
            'description': '100 cartes fidélité actives, 100 notifications push/semaine, 2 appareils simultanés, 3 offres actives, 1 point de vente',
            'priceSpecification': {
              '@type': 'UnitPriceSpecification',
              'price': '3900',
              'priceCurrency': 'DZD',
              'unitText': 'MONTH'
            }
          }
        ],
        'description':
          "Plateforme SaaS algérienne de cartes de fidélité digitales pour commerces, restaurants et coffee shops. Zéro téléchargement d'application pour les clients.",
        'aggregateRating': {
          '@type': 'AggregateRating',
          'ratingValue': '4.9',
          'reviewCount': '148'
        }
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://www.fidelitydz.com/#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'Est-ce que mes clients doivent télécharger une application ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text':
                "Non, absolument pas. La carte de fidélité digitale FidelityDZ s'ouvre directement dans le navigateur du smartphone (iPhone ou Android) par simple scan du QR code. Le client peut l'ajouter à son écran d'accueil en 3 secondes."
            }
          },
          {
            '@type': 'Question',
            'name': 'Quels sont les modes de paiement acceptés en Algérie ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text':
                'Nous acceptons les paiements 100% algériens en Dinars (DZD) : virements directs BaridiMob (RIP) et versements CCP.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Quel matériel est nécessaire en caisse pour scanner ?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text':
                "Aucun matériel spécial n'est requis. Le commerçant ou le serveur utilise simplement son smartphone ou sa tablette ordinaire en se connectant à l'application scanner ultra-rapide FidelityDZ."
            }
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
