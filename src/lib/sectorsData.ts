// ============================================================================
// FidelityDZ — Configuration des 12 secteurs d'activité (FR & AR)
// ============================================================================

export interface SectorFaqItem {
  qFr: string;
  qAr: string;
  aFr: string;
  aAr: string;
}

export interface SectorConfig {
  slug: string;
  iconKey:
    | 'Coffee'
    | 'Utensils'
    | 'Flame'
    | 'Croissant'
    | 'Scissors'
    | 'Sparkles'
    | 'Shirt'
    | 'Droplets'
    | 'Car'
    | 'Dumbbell'
    | 'ShoppingBasket'
    | 'Store';
  nameFr: string;
  nameAr: string;
  categoryValue: string;
  headlineFr: string;
  headlineAr: string;
  subheadlineFr: string;
  subheadlineAr: string;
  problemsFr: string[];
  problemsAr: string[];
  solutionsFr: string[];
  solutionsAr: string[];
  programType: 'STAMPS' | 'POINTS';
  stampsRequired: number;
  pointsPer100Dzd: number;
  sampleBusinessFr: string;
  sampleBusinessAr: string;
  sampleRewardFr: string;
  sampleRewardAr: string;
  exampleRewardsFr: string[];
  exampleRewardsAr: string[];
  primaryColor: string;
  backgroundColor: string;
  relevantFeaturesFr: string[];
  relevantFeaturesAr: string[];
  roiDefaults: {
    registeredCustomers: number;
    averageBasketDzd: number;
    extraPurchaseRatePct: number;
    grossMarginPct: number;
    rewardsCostDzd: number;
  };
  faq: SectorFaqItem[];
}

const ALL_SECTORS_DATA: SectorConfig[] = [
  {
    slug: 'cafes-salons-de-the',
    iconKey: 'Coffee',
    nameFr: 'Cafés et salons de thé',
    nameAr: 'المقاهي وقاعات الشاي',
    categoryValue: 'Cafés et salons de thé',
    headlineFr: 'Transformez vos clients de passage en habitués du matin',
    headlineAr: 'حوّل زبائنك العابرين إلى زبائن أوفياء كل يوم',
    subheadlineFr:
      'Avec une carte à tampons sur téléphone, offrez par exemple le 10e café et gardez vos clients réguliers même face à la concurrence du quartier.',
    subheadlineAr:
      'ببطاقة أختام رقمية على الهاتف، امنح القهوة العاشرة مجاناً وحافظ على زبائنك اليوميين أمام المنافسة.',
    problemsFr: [
      'Les cartes en carton finissent froissées, oubliées à la maison ou perdues.',
      'Difficile de savoir quels clients habitués ne viennent plus depuis un mois.',
      'En heure de pointe le matin, personne n’a le temps pour une procédure lente.',
    ],
    problemsAr: [
      'البطاقات الورقية تضيع أو تُنسى في البيت أو تتلف بسرعة.',
      'يصعب معرفة الزبائن المعتادين الذين توقفوا عن الزيارة منذ شهر.',
      'في وقت الذروة صباحاً، لا يوجد وقت لإجراءات بطيئة أو معقدة.',
    ],
    solutionsFr: [
      'Validation d’un tampon en quelques secondes par scan ou numéro de téléphone.',
      'La carte reste toujours dans le téléphone du client, sans application à installer.',
      'Repérez facilement les clients absents depuis 30 jours et invitez-les à revenir.',
    ],
    solutionsAr: [
      'تسجيل الختم في ثوانٍ عبر المسح أو برقم الهاتف.',
      'تبقى البطاقة دائماً في هاتف الزبون بدون تحميل أي تطبيق.',
      'تعرّف بسهولة على الزبائن الغائبين منذ 30 يوماً وشجعهم على العودة.',
    ],
    programType: 'STAMPS',
    stampsRequired: 9,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Café Exemple',
    sampleBusinessAr: 'مقهى تجريبي',
    sampleRewardFr: '10e café ou thé offert',
    sampleRewardAr: 'القهوة أو الشاي العاشر مجاناً',
    exampleRewardsFr: [
      '9 cafés achetés, le 10e offert',
      'Viennoiserie offerte au 5e passage',
      'Réduction sur un petit-déjeuner pour les clients réguliers',
    ],
    exampleRewardsAr: [
      '9 قهوة مشتراة والـ10 مجاناً',
      'كرواسون مجاني في الزيارة الخامسة',
      'تخفيض على فطور الصباح للزبائن الدائمين',
    ],
    primaryColor: '#059669',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Validation rapide adaptée au rush du matin',
      'Carte à tampons claire (9 + 1 offert)',
      'Relance des clients inactifs depuis 30 jours',
      'Protection contre les doubles validations',
    ],
    relevantFeaturesAr: [
      'تسجيل سريع مناسب لضغط الصباح',
      'بطاقة أختام واضحة (9 + 1 مجاناً)',
      'إعادة تذكير الزبائن الغائبين منذ 30 يوماً',
      'حماية ضد التسجيل المزدوج',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 250,
      extraPurchaseRatePct: 25,
      grossMarginPct: 65,
      rewardsCostDzd: 1500,
    },
    faq: [
      {
        qFr: 'Le serveur peut-il valider un café pendant le rush ?',
        qAr: 'هل يمكن للنادل تسجيل القهوة بسرعة وقت الذروة؟',
        aFr: 'Oui. Avec le code caissier, votre employé scanne la carte ou saisit le numéro et ajoute un tampon en quelques secondes.',
        aAr: 'نعم. باستخدام رمز الكاشير، يمسح الموظف البطاقة أو يكتب الرقم ويضيف الختم في ثوانٍ.',
      },
    ],
  },
  {
    slug: 'restaurants',
    iconKey: 'Utensils',
    nameFr: 'Restaurants',
    nameAr: 'المطاعم',
    categoryValue: 'Restaurants',
    headlineFr: 'Remplissez vos tables plus souvent grâce à des clients fidèles',
    headlineAr: 'املأ طاولاتك أكثر بفضل الزبائن الأوفياء',
    subheadlineFr:
      'Récompensez les familles et groupes réguliers avec une carte digitale personnalisée à l’image de votre restaurant.',
    subheadlineAr:
      'كافئ العائلات والزبائن الدائمين ببطاقة رقمية مخصصة بهوية مطعمك.',
    problemsFr: [
      'Les clients découvrent un plat une fois puis testent d’autres adresses.',
      'Les périodes calmes en semaine sont difficiles à remplir.',
      'Les promotions classiques attirent des chasseurs de prix sans les fidéliser.',
    ],
    problemsAr: [
      'يجرّب الزبون مطعمك مرة واحدة ثم يذهب لتجربة أماكن أخرى.',
      'أيام الأسبوع الهادئة يصعب فيها الحفاظ على حركة الزبائن.',
      'العروض العامة تجذب الزبون العابر دون بناء ولاء دائم.',
    ],
    solutionsFr: [
      'Points proportionnels à l’addition ou tampons par repas.',
      'Offres ciblées pour les clients absents ou vos meilleurs habitués.',
      'Suivi clair du nombre de visites et des récompenses utilisées.',
    ],
    solutionsAr: [
      'نقاط حسب قيمة الفاتورة أو أختام لكل وجبة.',
      'عروض موجهة للزبائن الغائبين أو لأفضل زبائنك.',
      'متابعة واضحة لعدد الزيارات والمكافآت المستعملة.',
    ],
    programType: 'POINTS',
    stampsRequired: 10,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Restaurant Exemple',
    sampleBusinessAr: 'مطعم تجريبي',
    sampleRewardFr: 'Dessert ou remise de 500 DZD',
    sampleRewardAr: 'تحلية أو تخفيض 500 دج',
    exampleRewardsFr: [
      'Dessert offert dès 50 points',
      'Boisson offerte au 3e repas',
      'Remise de 500 DZD ou 1 000 DZD selon l’addition cumulée',
    ],
    exampleRewardsAr: [
      'تحلية مجانية عند 50 نقطة',
      'مشروب مجاني في الوجبة الثالثة',
      'تخفيض 500 دج أو 1000 دج حسب المشتريات المتراكمة',
    ],
    primaryColor: '#047857',
    backgroundColor: '#1E293B',
    relevantFeaturesFr: [
      'Fidélité par points selon le montant de l’addition',
      'Paliers de récompenses intermédiaires',
      'Identification simple des clients VIP',
      'Lien direct vers votre fiche d’avis Google',
    ],
    relevantFeaturesAr: [
      'نقاط ولاء حسب قيمة الفاتورة',
      'مستويات متعددة من الهدايا',
      'التعرف السهل على الزبائن المميزين',
      'رابط مباشر لتقييم متجرك على خرائط جوجل',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 1800,
      extraPurchaseRatePct: 12,
      grossMarginPct: 45,
      rewardsCostDzd: 3000,
    },
    faq: [
      {
        qFr: 'Est-il préférable d’utiliser les points ou les tampons en restaurant ?',
        qAr: 'هل نظام النقاط أفضل أم الأختام في المطاعم؟',
        aFr: 'Si vos additions varient fortement (solo vs famille), la fidélité par points est idéale car elle récompense le montant réellement dépensé.',
        aAr: 'إذا كانت الفواتير متفاوتة (فردي مقابل عائلي)، فنظام النقاط مثالي لأنه يكافئ قيمة الإنفاق الفعلي.',
      },
    ],
  },
  {
    slug: 'fast-foods',
    iconKey: 'Flame',
    nameFr: 'Fast-foods',
    nameAr: 'محلات الأكل السريع',
    categoryValue: 'Fast-foods',
    headlineFr: 'Faites revenir vos amateurs de burgers, tacos et pizzas plus vite',
    headlineAr: 'اجعل زبائن البرغر والطاكوس والبيتزا يعودون إليك أكثر',
    subheadlineFr:
      'Dans un quartier où les fast-foods sont nombreux, une récompense claire après quelques commandes fait toute la différence.',
    subheadlineAr:
      'مع كثرة محلات الأكل السريع، مكافأة واضحة بعد عدة طلبات تصنع الفرق الحقيقي.',
    problemsFr: [
      'Concurrence très forte sur les mêmes rues et sur les réseaux sociaux.',
      'Les clients jeunes changent vite d’adresse sans raison particulière.',
      'Les tickets papier et cartes de fidélité sont systématiquement jetés.',
    ],
    problemsAr: [
      'منافسة كبيرة في نفس الشارع وعلى مواقع التواصل.',
      'الزبائن يغيرون المحل بسرعة دون سبب واضح.',
      'البطاقات الورقية تُرمى أو تُنسى بعد أول طلب.',
    ],
    solutionsFr: [
      'Carte accessible directement sur le téléphone en scannant l’affiche au comptoir.',
      'Récompense simple après 6, 8 ou 10 commandes.',
      'Envoi de promotions rapides pour relancer les clients calmes.',
    ],
    solutionsAr: [
      'بطاقة متاحة مباشرة على الهاتف بمسح الملصق عند الكاونتر.',
      'مكافأة واضحة بعد 6 أو 8 أو 10 طلبات.',
      'إرسال عروض سريعة لتنشيط الزبائن الغائبين.',
    ],
    programType: 'STAMPS',
    stampsRequired: 8,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Fast-Food Exemple',
    sampleBusinessAr: 'فاست فود تجريبي',
    sampleRewardFr: '1 menu ou sandwich offert',
    sampleRewardAr: 'وجبة أو ساندويتش مجاناً',
    exampleRewardsFr: [
      'Boisson offerte à la 4e commande',
      'Sandwich ou pizza offerte après 8 commandes',
      'Supplément gratuit pour vos clients réguliers',
    ],
    exampleRewardsAr: [
      'مشروب مجاني في الطلب الرابع',
      'ساندويتش أو بيتزا مجانية بعد 8 طلبات',
      'إضافة مجانية للزبائن المعتادين',
    ],
    primaryColor: '#059669',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Inscription rapide par numéro 05/06/07',
      'Accès caissier dédié sans accès aux statistiques',
      'Synchronisation des achats si la connexion coupe',
      'Offres ciblées pour les soirs calmes',
    ],
    relevantFeaturesAr: [
      'تسجيل سريع برقم الهاتف 05/06/07',
      'حساب كاشير مخصص دون إظهار الإحصائيات',
      'مزامنة المشتريات عند انقطاع الإنترنت',
      'عروض موجهة للأوقات الهادئة',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 750,
      extraPurchaseRatePct: 18,
      grossMarginPct: 48,
      rewardsCostDzd: 2500,
    },
    faq: [
      {
        qFr: 'Mes caissiers peuvent-ils utiliser leur propre téléphone ?',
        qAr: 'هل يمكن للعمال استعمال هواتفهم الخاصة؟',
        aFr: 'Oui, votre abonnement inclut 2 appareils simultanés (gérant + caisse) et vous pouvez en ajouter selon vos besoins.',
        aAr: 'نعم، يشمل اشتراكك جهازين في نفس الوقت (المدير + الكاشير) مع إمكانية إضافة أجهزة أخرى عند الحاجة.',
      },
    ],
  },
  {
    slug: 'boulangeries-patisseries',
    iconKey: 'Croissant',
    nameFr: 'Boulangeries et pâtisseries',
    nameAr: 'المخابز ومحلات الحلويات',
    categoryValue: 'Boulangeries et pâtisseries',
    headlineFr: 'Fidélisez vos clients sur les pâtisseries, gâteaux et viennoiseries',
    headlineAr: 'حافظ على زبائنك في الحلويات والمرطبات والمخبوزات',
    subheadlineFr:
      'Incitez vos clients à choisir votre boutique aussi bien pour le quotidien que pour les commandes d’événements et fêtes.',
    subheadlineAr:
      'شجّع زبائنك على اختيار محلك في المشتريات اليومية ومناسبات الأفراح والأعياد.',
    problemsFr: [
      'Marges serrées nécessitant des achats réguliers plutôt que des remises massives.',
      'Les clients achètent du pain mais vont parfois ailleurs pour les gâteaux.',
    ],
    problemsAr: [
      'هوامش الربح تحتاج إلى تكرار الشراء وليس تخفيضات عشوائية كبيرة.',
      'قد يشتري الزبون الخبز يومياً لكنه يتوجه لمحل آخر لشراء الحلويات.',
    ],
    solutionsFr: [
      'Points sur les gâteaux et boîtes de pâtisserie.',
      'Récompense gourmande simple qui encourage le retour.',
      'Base clients utile avant les fêtes et saisons fortes.',
    ],
    solutionsAr: [
      'نقاط على الحلويات والعلب والمرطبات.',
      'مكافأة شهية بسيطة تشجع على العودة.',
      'قاعدة زبائن جاهزة قبل الأعياد والمناسبات.',
    ],
    programType: 'STAMPS',
    stampsRequired: 10,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Pâtisserie Exemple',
    sampleBusinessAr: 'محل حلويات تجريبي',
    sampleRewardFr: '1 gâteau individuel offert',
    sampleRewardAr: 'قطعة حلوى مجاناً',
    exampleRewardsFr: [
      '9 achats de viennoiseries, le 10e offert',
      'Points doublés ou bonus sur les commandes de plateaux',
      'Petite boîte offerte selon un seuil de points',
    ],
    exampleRewardsAr: [
      '9 مشتريات مخبوزات والعاشرة مجاناً',
      'نقاط مضاعفة على طلبات المناسبات',
      'علبة صغيرة هدية عند بلوغ عدد نقاط معين',
    ],
    primaryColor: '#047857',
    backgroundColor: '#1E293B',
    relevantFeaturesFr: [
      'Mode tampons ou points au choix',
      'Affiche QR prête à poser près du comptoir',
      'Notifications sur téléphone avant les fêtes',
    ],
    relevantFeaturesAr: [
      'خيار الأختام أو النقاط حسب اختيارك',
      'ملصق QR جاهز للوضع بجانب الكاونتر',
      'إشعارات على الهاتف قبل الأعياد',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 650,
      extraPurchaseRatePct: 16,
      grossMarginPct: 50,
      rewardsCostDzd: 2000,
    },
    faq: [
      {
        qFr: 'Puis-je exclure les produits de base à faible marge ?',
        qAr: 'هل يمكنني استثناء المنتجات ذات الهامش الصغير؟',
        aFr: 'Oui, vous définissez librement la règle avec vos employés (par exemple : 1 tampon dès 300 DZD de pâtisserie).',
        aAr: 'نعم، تحدد القاعدة بكل حرية مع موظفيك (مثلاً: ختم واحد ابتداءً من 300 دج من الحلويات).',
      },
    ],
  },
  {
    slug: 'coiffeurs-barbiers',
    iconKey: 'Scissors',
    nameFr: 'Coiffeurs et barbiers',
    nameAr: 'صالونات الحلاقة الرجالية والنسائية',
    categoryValue: 'Coiffeurs et barbiers',
    headlineFr: 'Gardez vos clients fidèles d’une coupe à l’autre',
    headlineAr: 'حافظ على عودة زبائنك في كل موعد حلاقة',
    subheadlineFr:
      'Évitez que vos clients n’oublient votre salon après 3 semaines. Récompensez leur régularité simplement sur leur téléphone.',
    subheadlineAr:
      'لا تدع الزبائن يتجهون لصالون آخر بعد 3 أسابيع. كافئ انتظامهم بكل بساطة على هواتفهم.',
    problemsFr: [
      'Un client satisfait peut aller chez le barbier le plus proche par simple habitude.',
      'Beaucoup d’attente ou de périodes creuses en début de semaine.',
    ],
    problemsAr: [
      'حتى الزبون الراضي قد يذهب لأقرب حلاق في الحي بحكم العادة.',
      'أوقات هدوء في بداية الأسبوع يصعب تعويضها.',
    ],
    solutionsFr: [
      'Réduction ou soin offert après plusieurs coupes.',
      'Relance des clients qui ne sont pas revenus depuis plus d’un mois.',
      'Affiche élégante près du miroir ou de la caisse.',
    ],
    solutionsAr: [
      'تخفيض أو عناية مجانية بعد عدة قصات.',
      'تذكير الزبائن الذين لم يعودوا منذ أكثر من شهر.',
      'ملصق أنيق بجانب المرآة أو الكاونتر.',
    ],
    programType: 'STAMPS',
    stampsRequired: 6,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Salon Exemple',
    sampleBusinessAr: 'صالون حلاقة تجريبي',
    sampleRewardFr: 'Coupe à -50% ou soin offert',
    sampleRewardAr: 'تخفيض 50% على القصة أو عناية مجانية',
    exampleRewardsFr: [
      '5 coupes réalisées, réduction sur la 6e',
      'Barbe ou soin visage offert après 5 visites',
      'Points sur la vente de produits coiffants',
    ],
    exampleRewardsAr: [
      '5 قصات، تخفيض على السادسة',
      'حلاقة لحية أو عناية بالوجه مجانية بعد 5 زيارات',
      'نقاط على شراء مستحضرات العناية بالشعر',
    ],
    primaryColor: '#059669',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Validation en 1 scan après la coupe',
      'Suivi des clients inactifs depuis 30 jours',
      'Lien vers vos avis Google Maps',
    ],
    relevantFeaturesAr: [
      'تسجيل سريع بمسحة واحدة بعد القصة',
      'متابعة الزبائن الغائبين منذ 30 يوماً',
      'رابط لتقييم صالونك على خرائط جوجل',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 600,
      extraPurchaseRatePct: 18,
      grossMarginPct: 75,
      rewardsCostDzd: 1800,
    },
    faq: [
      {
        qFr: 'Combien de tampons choisir pour un barbier ?',
        qAr: 'كم ختماً ينصح به لصالون حلاقة؟',
        aFr: 'Entre 5 et 6 visites est généralement idéal car cela correspond à un objectif atteignable en 2 à 3 mois.',
        aAr: 'بين 5 إلى 6 زيارات يعتبر مثالياً لأن الزبون يستطيع الوصول إليه خلال شهرين إلى ثلاثة.',
      },
    ],
  },
  {
    slug: 'instituts-de-beaute',
    iconKey: 'Sparkles',
    nameFr: 'Instituts de beauté',
    nameAr: 'مراكز التجميل والعناية',
    categoryValue: 'Instituts de beauté',
    headlineFr: 'Encouragez vos clientes à réserver régulièrement leurs soins',
    headlineAr: 'شجّعي زبوناتك على حجز جلسات العناية بانتظام',
    subheadlineFr:
      'Offrez une expérience soignée avec une carte de fidélité digitale élégante, à la hauteur de l’image de votre institut.',
    subheadlineAr:
      'قدّمي تجربة راقية ببطاقة ولاء رقمية أنيقة تعكس مستوى مركزك.',
    problemsFr: [
      'Les clientes reviennent pour une occasion puis espacent trop leurs séances.',
      'Les offres sur Instagram touchent surtout des inconnues.',
    ],
    problemsAr: [
      'تعود الزبونة في مناسبة ثم تتباعد زياراتها كثيراً.',
      'الإعلانات على إنستغرام تصل غالباً إلى غير المسجلات في المركز.',
    ],
    solutionsFr: [
      'Carte personnalisée avec votre logo et vos couleurs.',
      'Système de points adapté aux prestations de montants variés.',
      'Offres privilégiées pour les clientes régulières ou absentes.',
    ],
    solutionsAr: [
      'بطاقة مخصصة بشعارك وألوان مركزك.',
      'نظام نقاط يناسب الخدمات ذات الأسعار المتنوعة.',
      'عروض مميزة للزبونات الدائمات أو الغائبات.',
    ],
    programType: 'POINTS',
    stampsRequired: 8,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Institut Exemple',
    sampleBusinessAr: 'مركز تجميل تجريبي',
    sampleRewardFr: '1 soin express offert ou remise',
    sampleRewardAr: 'جلسة عناية سريعة أو تخفيض',
    exampleRewardsFr: [
      'Remise de 1 000 DZD cumulée grâce aux points',
      'Soin offert après plusieurs rendez-vous',
      'Avantage dédié aux clientes VIP',
    ],
    exampleRewardsAr: [
      'تخفيض 1000 دج يُجمع بالنقاط',
      'جلسة عناية مجانية بعد عدة مواعيد',
      'ميزة خاصة للزبونات الدائمات',
    ],
    primaryColor: '#047857',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Design sobre personnalisable',
      'Fidélité par points à paliers',
      'Contrôle automatique de lisibilité des couleurs',
    ],
    relevantFeaturesAr: [
      'تصميم أنيق قابل للتخصيص',
      'نظام نقاط بمستويات متعددة',
      'تعديل تلقائي لوضوح الألوان',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 2500,
      extraPurchaseRatePct: 10,
      grossMarginPct: 60,
      rewardsCostDzd: 3000,
    },
    faq: [
      {
        qFr: 'Mes clientes doivent-elles installer une application ?',
        qAr: 'هل يجب على الزبونات تحميل تطبيق؟',
        aFr: 'Non. La carte s’ouvre dans le navigateur de leur téléphone et peut être enregistrée sur l’écran d’accueil.',
        aAr: 'لا. تفتح البطاقة في متصفح الهاتف ويمكن حفظها على الشاشة الرئيسية.',
      },
    ],
  },
  {
    slug: 'boutiques-de-vetements',
    iconKey: 'Shirt',
    nameFr: 'Boutiques de vêtements',
    nameAr: 'محلات الملابس والأزياء',
    categoryValue: 'Boutiques de vêtements',
    headlineFr: 'Transformez un acheteur occasionnel en client de chaque saison',
    headlineAr: 'حوّل المشتري العابر إلى زبون دائم في كل موسم',
    subheadlineFr:
      'Avec la fidélité par points, chaque dinar dépensé rapproche vos clients d’une remise sur leur prochain achat.',
    subheadlineAr:
      'مع نظام النقاط، كل دينار ينفقه الزبون يقرّبه من تخفيض في مشترياته القادمة.',
    problemsFr: [
      'Les clients achètent une pièce sans forcément revenir à la nouvelle collection.',
      'Les soldes réduisent les marges si vous ne pouvez pas cibler vos fidèles.',
    ],
    problemsAr: [
      'يشتري الزبون قطعة واحدة ولا يعود عند وصول التشكيلة الجديدة.',
      'التخفيضات العامة تقلل الأرباح إذا لم تتمكّن من مخاطبة زبائنك الأوفياء مباشرة.',
    ],
    solutionsFr: [
      'Points proportionnels au montant de chaque achat.',
      'Annonce des nouvelles collections aux clients déjà inscrits.',
      'Liste clients téléchargeable à tout moment.',
    ],
    solutionsAr: [
      'نقاط متناسبة مع قيمة كل عملية شراء.',
      'إبلاغ الزبائن المسجلين بوصول التشكيلة الجديدة.',
      'تحميل قائمة الزبائن في أي وقت.',
    ],
    programType: 'POINTS',
    stampsRequired: 10,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Boutique Exemple',
    sampleBusinessAr: 'محل ملابس تجريبي',
    sampleRewardFr: 'Bon de réduction de 1 000 DZD',
    sampleRewardAr: 'قسيمة تخفيض بقيمة 1000 دج',
    exampleRewardsFr: [
      '1 point gagné pour 100 DZD d’achat',
      '1 000 DZD de réduction dès 150 points',
      'Accès prioritaire aux offres saisonnières',
    ],
    exampleRewardsAr: [
      'نقطة واحدة مقابل كل 100 دج مشتريات',
      'تخفيض 1000 دج عند جمع 150 نقطة',
      'أولوية الاستفادة من العروض الموسمية',
    ],
    primaryColor: '#059669',
    backgroundColor: '#1E293B',
    relevantFeaturesFr: [
      'Calcul automatique des points selon le montant en DZD',
      'Paliers de récompenses multiples',
      'Export simple de la liste clients',
    ],
    relevantFeaturesAr: [
      'حساب تلقائي للنقاط حسب المبلغ بالدينار',
      'مستويات متعددة من المكافآت',
      'تحميل سهل لقائمة الزبائن',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 4200,
      extraPurchaseRatePct: 8,
      grossMarginPct: 42,
      rewardsCostDzd: 3500,
    },
    faq: [
      {
        qFr: 'Comment calcule-t-on les points sur un achat de 4 500 DZD ?',
        qAr: 'كيف تُحسب النقاط على فاتورة بقيمة 4500 دج؟',
        aFr: 'Le caissier saisit simplement le montant (4 500) et FidelityDZ calcule automatiquement le nombre de points selon votre règle.',
        aAr: 'يكتب الكاشير المبلغ فقط (4500) ويحسب النظام عدد النقاط تلقائياً حسب قاعدتك.',
      },
    ],
  },
  {
    slug: 'parfumeries-cosmetiques',
    iconKey: 'Droplets',
    nameFr: 'Parfumeries et cosmétiques',
    nameAr: 'محلات العطور ومستحضرات التجميل',
    categoryValue: 'Parfumeries et cosmétiques',
    headlineFr: 'Créez un vrai réflexe de fidélité sur les parfums et soins',
    headlineAr: 'ابنِ علاقة ولاء دائمة في العطور ومستحضرات التجميل',
    subheadlineFr:
      'Quand un flacon ou une crème se termine, vos clients pensent d’abord à la boutique où leurs points les attendent.',
    subheadlineAr:
      'عندما ينفد العطر أو الكريم، يتذكر الزبون أولاً المحل الذي تنتظره فيه نقاطه.',
    problemsFr: [
      'Les clients comparent facilement les prix d’une boutique à l’autre.',
      'Difficile de déclencher le rachat avant qu’ils ne commandent en ligne.',
    ],
    problemsAr: [
      'يقارن الزبائن الأسعار بسهولة بين المحلات.',
      'صعوبة تشجيع إعادة الشراء قبل توجههم للشراء عبر الإنترنت.',
    ],
    solutionsFr: [
      'Points cumulables à chaque flacon ou produit acheté.',
      'Échantillons ou remises réservés aux membres fidèles.',
      'Rappel simple des clients absents depuis plus de 30 jours.',
    ],
    solutionsAr: [
      'نقاط تتجمع مع كل عطر أو منتج.',
      'عينات أو تخفيضات خاصة بالأعضاء الأوفياء.',
      'تذكير الزبائن الغائبين منذ أكثر من 30 يوماً.',
    ],
    programType: 'POINTS',
    stampsRequired: 10,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Parfumerie Exemple',
    sampleBusinessAr: 'محل عطور تجريبي',
    sampleRewardFr: 'Remise ou format voyage offert',
    sampleRewardAr: 'تخفيض أو عطر بحجم صغير مجاناً',
    exampleRewardsFr: [
      'Format voyage ou accessoire offert dès 80 points',
      'Remise fidélité dès 150 points',
      'Bonus pour les clients VIP',
    ],
    exampleRewardsAr: [
      'عطر صغير أو إكسسوار مجاني عند 80 نقطة',
      'تخفيض وفاء عند 150 نقطة',
      'ميزة خاصة للزبائن الدائمين',
    ],
    primaryColor: '#047857',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Fidélité par points sur panier variable',
      'Offres ciblées (Tous, VIP, Inactifs)',
      'Carte soignée avec logo personnalisé',
    ],
    relevantFeaturesAr: [
      'نقاط ولاء تناسب السلات المتفاوتة',
      'عروض موجهة (الجميع، المميزون، الغائبون)',
      'بطاقة أنيقة بشعارك الخاص',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 3200,
      extraPurchaseRatePct: 9,
      grossMarginPct: 45,
      rewardsCostDzd: 2800,
    },
    faq: [
      {
        qFr: 'Puis-je proposer plusieurs paliers de cadeaux ?',
        qAr: 'هل يمكنني وضع عدة مستويات من الهدايا؟',
        aFr: 'Oui, vous pouvez configurer des paliers intermédiaires ainsi qu’une récompense principale.',
        aAr: 'نعم، يمكنك إعداد هدايا وسيطة بالإضافة إلى المكافأة الرئيسية.',
      },
    ],
  },
  {
    slug: 'stations-lavage-auto',
    iconKey: 'Car',
    nameFr: 'Stations de lavage automobile',
    nameAr: 'محطات غسيل السيارات',
    categoryValue: 'Stations de lavage automobile',
    headlineFr: 'Un lavage offert après plusieurs passages, sans carte perdue',
    headlineAr: 'غسلة مجانية بعد عدة زيارات بدون ضياع البطاقة',
    subheadlineFr:
      'Les automobilistes apprécient de suivre leurs passages directement sur leur téléphone plutôt que de chercher une carte dans la boîte à gants.',
    subheadlineAr:
      'يفضّل أصحاب السيارات متابعة عدد الغسلات على هواتفهم بدلاً من البحث عن بطاقة ورقية في السيارة.',
    problemsFr: [
      'Les cartes papier restent au fond de la boîte à gants ou se mouillent.',
      'Beaucoup de clients lavent leur voiture au premier lavage disponible.',
    ],
    problemsAr: [
      'تضيع البطاقات الورقية داخل السيارة أو تتلف بسبب الماء.',
      'يغسل كثير من السائقين سياراتهم في أقرب محطة يمرّون بها.',
    ],
    solutionsFr: [
      'Carte à tampons résistante à l’eau puisque tout est sur le téléphone.',
      'Validation ultra-rapide par scan ou par numéro 05/06/07.',
      'Protection contre les doubles validations par les employés.',
    ],
    solutionsAr: [
      'بطاقة أختام رقمية لا تتلف بالماء أبداً.',
      'تسجيل سريع للغاية عبر المسح أو برقم الهاتف 05/06/07.',
      'حماية ضد التسجيل المزدوج أو التلاعب.',
    ],
    programType: 'STAMPS',
    stampsRequired: 7,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Lavage Auto Exemple',
    sampleBusinessAr: 'محطة غسيل تجريبية',
    sampleRewardFr: '1 lavage extérieur offert',
    sampleRewardAr: 'غسيل خارجي مجاناً',
    exampleRewardsFr: [
      '7 lavages effectués, le 8e offert',
      'Finition cire ou intérieur à tarif réduit au 5e passage',
      'Offre spéciale les jours de semaine calmes',
    ],
    exampleRewardsAr: [
      '7 غسلات والثامنة مجاناً',
      'تلميع أو تنظيف داخلي بسعر مخفض في الزيارة الخامسة',
      'عرض خاص أيام الأسبوع الهادئة',
    ],
    primaryColor: '#059669',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Mode tampons simple et visible',
      'Mode hors ligne avec synchronisation ultérieure',
      'Code PIN dédié à l’équipe de lavage',
    ],
    relevantFeaturesAr: [
      'نظام أختام بسيط وواضح',
      'يعمل عند ضعف الشبكة مع مزامنة لاحقة',
      'رمز سري مخصص لفريق الغسيل',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 800,
      extraPurchaseRatePct: 16,
      grossMarginPct: 68,
      rewardsCostDzd: 2200,
    },
    faq: [
      {
        qFr: 'Que faire si le réseau mobile est faible à la station ?',
        qAr: 'ماذا أفعل إذا كانت شبكة الإنترنت ضعيفة في المحطة؟',
        aFr: 'FidelityDZ enregistre les passages en attente sur l’appareil et les synchronise automatiquement dès le retour de la connexion.',
        aAr: 'يحفظ FidelityDZ العمليات في قائمة الانتظار ويزامنها تلقائياً بمجرد عودة الاتصال.',
      },
    ],
  },
  {
    slug: 'salles-de-sport',
    iconKey: 'Dumbbell',
    nameFr: 'Salles de sport',
    nameAr: 'قاعات الرياضة',
    categoryValue: 'Salles de sport',
    headlineFr: 'Motivez vos adhérents à rester assidus et à renouveler',
    headlineAr: 'حفّز المشتركين على المواظبة وتجديد اشتراكهم',
    subheadlineFr:
      'Récompensez les séances régulières et les achats au comptoir (boissons, accessoires) avec une carte digitale motivante.',
    subheadlineAr:
      'كافئ الحضور المنتظم ومشتريات الكاونتر (مشروبات، مستلزمات) ببطاقة رقمية محفزة.',
    problemsFr: [
      'Baisse de motivation des adhérents après les premières semaines.',
      'Difficulté à garder le contact avec ceux qui ne renouvellent pas.',
    ],
    problemsAr: [
      'تراجع حماس المشتركين بعد الأسابيع الأولى.',
      'صعوبة التواصل مع الذين لم يجددوا اشتراكهم.',
    ],
    solutionsFr: [
      'Progression visuelle par tampons ou points à chaque passage.',
      'Identification des adhérents inactifs depuis 30 jours.',
      'Récompenses simples sur les renouvellements ou produits.',
    ],
    solutionsAr: [
      'تقدم واضح بالأختام أو النقاط في كل حضور.',
      'معرفة المشتركين الغائبين منذ 30 يوماً.',
      'مكافآت بسيطة على التجديد أو المنتجات.',
    ],
    programType: 'STAMPS',
    stampsRequired: 10,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Salle Exemple',
    sampleBusinessAr: 'قاعة رياضة تجريبية',
    sampleRewardFr: '1 semaine offerte ou boisson',
    sampleRewardAr: 'أسبوع مجاني أو مشروب',
    exampleRewardsFr: [
      'Boisson énergétique offerte après 10 passages',
      'Points sur les achats de compléments et accessoires',
      'Avantage lors du renouvellement d’abonnement',
    ],
    exampleRewardsAr: [
      'مشروب مجاني بعد 10 زيارات',
      'نقاط على شراء المكملات والإكسسوارات',
      'تخفيض بسيط عند تجديد الاشتراك',
    ],
    primaryColor: '#047857',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Suivi clair des visites et présences',
      'Détection des clients inactifs',
      'Offres ciblées pour le renouvellement',
    ],
    relevantFeaturesAr: [
      'متابعة واضحة للزيارات والحضور',
      'رصد المشتركين الغائبين',
      'عروض موجهة لتجديد الاشتراك',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 2500,
      extraPurchaseRatePct: 10,
      grossMarginPct: 70,
      rewardsCostDzd: 2500,
    },
    faq: [
      {
        qFr: 'Peut-on éviter qu’un adhérent valide 2 fois le même jour ?',
        qAr: 'هل يمكن منع تسجيل الزيارة مرتين في نفس اليوم؟',
        aFr: 'Oui, la protection contre les doubles validations vous permet de fixer un délai minimum configurable.',
        aAr: 'نعم، تتيح لك الحماية ضد التسجيل المزدوج تحديد مدة زمنية دنيا بين عمليتي تسجيل.',
      },
    ],
  },
  {
    slug: 'superettes-alimentaire',
    iconKey: 'ShoppingBasket',
    nameFr: 'Supérettes et commerces alimentaires',
    nameAr: 'السوبيرات والمواد الغذائية',
    categoryValue: 'Supérettes et commerces alimentaires',
    headlineFr: 'Devenez le commerce de quartier que vos clients choisissent en premier',
    headlineAr: 'كن محل الحي الذي يختاره الزبائن أولاً دائماً',
    subheadlineFr:
      'Avec un programme de points simple, récompensez les paniers réguliers des familles du quartier sans logiciel lourd.',
    subheadlineAr:
      'بنظام نقاط بسيط، كافئ المشتريات الدورية لعائلات الحي دون الحاجة لأجهزة أو برامج معقدة.',
    problemsFr: [
      'Les clients font leurs petits achats chez vous et leurs gros paniers ailleurs.',
      'Beaucoup de concurrence entre supérettes à quelques rues d’intervalle.',
    ],
    problemsAr: [
      'يشتري الزبون المستلزمات الصغيرة منك ويتجه لغيرك في المشتريات الكبيرة.',
      'منافسة كبيرة بين محلات السوبيرات المتقاربة.',
    ],
    solutionsFr: [
      'Points cumulés sur le montant total des courses.',
      'Validation rapide par téléphone pour les clients moins à l’aise avec le QR code.',
      'Promotions locales pour faire revenir les habitants.',
    ],
    solutionsAr: [
      'نقاط تُجمع حسب قيمة سلة المشتريات.',
      'إمكانية التسجيل برقم الهاتف لمن لا يفضل مسح الرمز.',
      'عروض بسيطة تشجع أهل الحي على العودة.',
    ],
    programType: 'POINTS',
    stampsRequired: 10,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Supérette Exemple',
    sampleBusinessAr: 'سوبيريت تجريبية',
    sampleRewardFr: 'Bon d’achat de 500 DZD',
    sampleRewardAr: 'قسيمة شراء بقيمة 500 دج',
    exampleRewardsFr: [
      '1 point par tranche de 100 DZD de courses',
      '500 DZD offerts sur le panier dès 200 points',
      'Cadeau saisonnier pour les familles fidèles',
    ],
    exampleRewardsAr: [
      'نقطة واحدة مقابل كل 100 دج مشتريات',
      'تخفيض 500 دج على السلة عند 200 نقطة',
      'هدية موسمية للعائلات الوفية',
    ],
    primaryColor: '#047857',
    backgroundColor: '#1E293B',
    relevantFeaturesFr: [
      'Recherche client par numéro 05/06/07',
      'Fonctionne sur un simple smartphone ou tablette',
      'Mode hors ligne en cas de coupure réseau',
    ],
    relevantFeaturesAr: [
      'بحث عن الزبون برقم الهاتف 05/06/07',
      'يعمل على هاتف عادي أو جهاز لوحي',
      'يعمل حتى عند انقطاع الشبكة مؤقتاً',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 1600,
      extraPurchaseRatePct: 14,
      grossMarginPct: 22,
      rewardsCostDzd: 1800,
    },
    faq: [
      {
        qFr: 'Dois-je connecter FidelityDZ à mon logiciel de caisse ?',
        qAr: 'هل يجب ربط FidelityDZ ببرنامج الكاشير الخاص بي؟',
        aFr: 'Non. FidelityDZ fonctionne de façon indépendante sur téléphone ou tablette. Il n’existe pas de connexion automatique directe aux logiciels de caisse tiers.',
        aAr: 'لا. يعمل FidelityDZ بشكل مستقل على الهاتف أو الجهاز اللوحي دون الحاجة للربط المباشر ببرنامج الكاشير.',
      },
    ],
  },
  {
    slug: 'commerces-de-proximite',
    iconKey: 'Store',
    nameFr: 'Autres commerces de proximité',
    nameAr: 'محلات تجارية أخرى',
    categoryValue: 'Autres commerces de proximité',
    headlineFr: 'Un programme de fidélité simple, adaptable à votre commerce',
    headlineAr: 'برنامج ولاء بسيط يتكيف مع طبيعة محلك التجاري',
    subheadlineFr:
      'Opticien, librairie, boutique de téléphonie, fleuriste, pressing ou pharmacie : adaptez les tampons ou les points à votre métier en quelques minutes.',
    subheadlineAr:
      'محل نظارات، مكتبة، هواتف، زهور أو مصبغة: اضبط نظام الأختام أو النقاط بما يناسب تجارتك في دقائق.',
    problemsFr: [
      'Difficile de mesurer quels clients reviennent réellement.',
      'Les solutions étrangères sont facturées en devises et compliquées.',
    ],
    problemsAr: [
      'صعوبة معرفة الزبائن الذين يعودون فعلياً.',
      'البرامج الأجنبية معقدة وتُدفع بالعملة الصعبة.',
    ],
    solutionsFr: [
      'Configuration souple en tampons ou en points.',
      'Paiement simple en dinars algériens (BaridiMob / CCP).',
      'Interface disponible en français et en arabe.',
    ],
    solutionsAr: [
      'إعداد مرن بنظام الأختام أو النقاط.',
      'دفع سهل بالدينار الجزائري (بريدي موب / CCP).',
      'واجهة باللغتين العربية والفرنسية.',
    ],
    programType: 'STAMPS',
    stampsRequired: 8,
    pointsPer100Dzd: 1,
    sampleBusinessFr: 'Commerce Exemple',
    sampleBusinessAr: 'متجر تجريبي',
    sampleRewardFr: 'Récompense ou remise fidélité',
    sampleRewardAr: 'مكافأة أو تخفيض للزبائن الأوفياء',
    exampleRewardsFr: [
      'Tampons par visite ou points selon le montant',
      'Remise personnalisée dès le seuil atteint',
      'Cadeau de bienvenue dès la première inscription',
    ],
    exampleRewardsAr: [
      'أختام حسب الزيارة أو نقاط حسب المبلغ',
      'تخفيض مخصص عند بلوغ الهدف',
      'مكافأة ترحيبية عند أول تسجيل',
    ],
    primaryColor: '#059669',
    backgroundColor: '#0F172A',
    relevantFeaturesFr: [
      'Entièrement configurable en quelques minutes',
      'Accessible sans matériel supplémentaire',
      'Assistance locale en Algérie',
    ],
    relevantFeaturesAr: [
      'إعداد كامل في دقائق معدودة',
      'لا يتطلب أي أجهزة إضافية',
      'دعم محلي داخل الجزائر',
    ],
    roiDefaults: {
      registeredCustomers: 100,
      averageBasketDzd: 1500,
      extraPurchaseRatePct: 12,
      grossMarginPct: 40,
      rewardsCostDzd: 2000,
    },
    faq: [
      {
        qFr: 'Puis-je changer entre tampons et points plus tard ?',
        qAr: 'هل يمكنني التغيير بين الأختام والنقاط لاحقاً؟',
        aFr: 'Oui, vous pouvez adapter les règles de votre programme depuis la page Mon programme dans votre tableau de bord.',
        aAr: 'نعم، يمكنك تعديل قواعد برنامجك من صفحة برنامجي داخل لوحة التحكم.',
      },
    ],
  },
];

const TRENDING_SECTOR_SLUGS = new Set([
  'restaurants',
  'coiffeurs-barbiers',
  'instituts-de-beaute',
  'boutiques-de-vetements',
  'parfumeries-cosmetiques',
]);

export const SECTORS_DATA: SectorConfig[] = ALL_SECTORS_DATA.filter((s) =>
  TRENDING_SECTOR_SLUGS.has(s.slug)
);

export function getSectorBySlug(slug: string): SectorConfig | undefined {
  return SECTORS_DATA.find((s) => s.slug === slug);
}
