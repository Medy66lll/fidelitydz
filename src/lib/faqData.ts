// ============================================================================
// FidelityDZ — FAQ essentielle (6 questions clés, réponses 100% vérifiées)
// ============================================================================

export type FaqCategoryId = 'all' | 'general' | 'pricing';

export interface FaqCategory {
  id: FaqCategoryId;
  labelFr: string;
  labelAr: string;
}

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategoryId, 'all'>;
  qFr: string;
  qAr: string;
  aFr: string;
  aAr: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  { id: 'all', labelFr: 'Toutes', labelAr: 'الكل' },
  { id: 'general', labelFr: 'Fonctionnement', labelAr: 'طريقة العمل' },
  { id: 'pricing', labelFr: 'Tarifs & Essai', labelAr: 'الأسعار والتجربة' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'q1',
    category: 'general',
    qFr: 'Mes clients doivent-ils télécharger une application ?',
    qAr: 'هل يجب على زبائني تحميل تطبيق؟',
    aFr: 'Non. Votre client scanne simplement le QR code au comptoir avec l’appareil photo de son téléphone et obtient sa carte digitale en 5 secondes.',
    aAr: 'لا أبداً. يمسح الزبون رمز QR في الكاونتر بكاميرا هاتفه ويحصل على بطاقته الرقمية في 5 ثوانٍ فقط.',
  },
  {
    id: 'q2',
    category: 'general',
    qFr: 'Ai-je besoin d’un matériel spécial ou d’un logiciel de caisse ?',
    qAr: 'هل أحتاج إلى أجهزة خاصة أو برنامج كاشير؟',
    aFr: 'Non. Un simple smartphone ou ordinateur suffit pour gérer votre commerce et scanner les cartes clients en caisse.',
    aAr: 'لا. يكفي هاتف ذكي عادي أو حاسوب لتسيير برنامج الوفاء ومسح بطاقات الزبائن عند الدفع.',
  },
  {
    id: 'q3',
    category: 'general',
    qFr: 'Comment éviter les fraudes ou doubles validations en caisse ?',
    qAr: 'كيف أتجنب الغش أو المسح المزدوج عند الكاشير؟',
    aFr: 'Votre caissier utilise un accès séparé protégé par code PIN, chaque carte dispose d’un QR code renouvelé chaque minute, et un délai anti-doublon empêche deux validations trop rapprochées.',
    aAr: 'يستعمل الكاشير دخولاً خاصاً برمز PIN، وكل بطاقة تحتوي على رمز QR يتجدد كل دقيقة مع حماية تلقائية ضد التسجيل المزدوج.',
  },
  {
    id: 'q4',
    category: 'pricing',
    qFr: 'Comment fonctionne l’essai gratuit de 30 jours et l’offre de lancement ?',
    qAr: 'كيف تعمل التجربة المجانية لمدة 30 يوماً وعرض الإطلاق؟',
    aFr: 'Vous testez FidelityDZ gratuitement pendant 30 jours sans moyen de paiement. Ensuite, les 35 premiers commerçants bénéficient d’un prix total de 2 450 DZD pour les 3 premiers mois, puis 3 900 DZD/mois sans engagement.',
    aAr: 'تجرّب المنصة مجاناً لمدة 30 يوماً بدون أي وسيلة دفع. بعدها يستفيد أول 35 تاجراً من سعر إجمالي 2 450 دج للأشهر الثلاثة الأولى، ثم 3 900 دج شهرياً بدون التزام.',
  },
  {
    id: 'q5',
    category: 'pricing',
    qFr: 'Que se passe-t-il si je dépasse 100 cartes clients actives ?',
    qAr: 'ماذا يحدث إذا تجاوزت 100 بطاقة زبون نشطة؟',
    aFr: 'Vos 100 cartes restent pleinement actives et les nouveaux clients sont mis en attente sans perte. Vous pouvez ajouter +100 cartes à tout moment pour +300 DZD/mois seulement.',
    aAr: 'تبقى بطاقاتك الـ 100 تعمل بشكل طبيعي، ويمكنك إضافة +100 بطاقة في أي وقت مقابل +300 دج فقط في الشهر.',
  },
  {
    id: 'q6',
    category: 'pricing',
    qFr: 'Comment payer et est-ce que mes données clients restent ma propriété ?',
    qAr: 'كيف أدفع وهل تبقى قائمة زبائني ملكاً لي؟',
    aFr: 'Le paiement se fait en dinars algériens via BaridiMob, CCP ou espèces. Votre base clients vous appartient exclusivement et peut être téléchargée à tout moment.',
    aAr: 'الدفع بالدينار الجزائري عبر بريدي موب أو CCP. قائمة زبائنك ملك لك وحدك ويمكنك تحميلها في أي وقت.',
  },
];
