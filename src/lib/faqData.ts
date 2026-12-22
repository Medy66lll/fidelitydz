// ============================================================================
// FidelityDZ — Base complète de FAQ (6 catégories, réponses 100% vérifiées)
// ============================================================================

export type FaqCategoryId =
  | 'all'
  | 'general'
  | 'customers'
  | 'merchants'
  | 'pricing'
  | 'security'
  | 'support';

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
  { id: 'general', labelFr: 'Fonctionnement général', labelAr: 'طريقة العمل' },
  { id: 'customers', labelFr: 'Clients', labelAr: 'الزبائن' },
  { id: 'merchants', labelFr: 'Commerçants et employés', labelAr: 'التجار والموظفون' },
  { id: 'pricing', labelFr: 'Tarification et abonnement', labelAr: 'الأسعار والاشتراك' },
  { id: 'security', labelFr: 'Sécurité et confidentialité', labelAr: 'الأمان والخصوصية' },
  { id: 'support', labelFr: 'Assistance', labelAr: 'الدعم والمساعدة' },
];

export const FAQ_ITEMS: FaqItem[] = [
  // Fonctionnement général
  {
    id: 'g1',
    category: 'general',
    qFr: 'Qu’est-ce que FidelityDZ ?',
    qAr: 'ما هي منصة FidelityDZ؟',
    aFr: 'FidelityDZ est une solution de carte de fidélité digitale conçue pour les commerçants algériens. Elle remplace les cartes papier par une carte accessible sur le téléphone de vos clients, avec un espace de gestion simple pour le gérant et la caisse.',
    aAr: 'FidelityDZ هي منصة لبطاقات الولاء الرقمية موجهة للتجار في الجزائر. تعوّض البطاقات الورقية ببطاقة تفتح مباشرة على هاتف الزبون، مع لوحة تحكم بسيطة للمدير والكاشير.',
  },
  {
    id: 'g2',
    category: 'general',
    qFr: 'Comment fonctionne la carte de fidélité ?',
    qAr: 'كيف تعمل بطاقة الولاء؟',
    aFr: 'Vous placez votre affiche QR code au comptoir. Le client la scanne une seule fois et saisit son prénom et son numéro de téléphone (05/06/07). À chaque achat, le caissier scanne sa carte pour ajouter un tampon ou des points, et valide la récompense dès qu’elle est atteinte.',
    aAr: 'تضع ملصق رمز الاستجابة السريعة عند الكاونتر. يمسحه الزبون مرة واحدة ويدخل اسمه ورقم هاتفه (05/06/07). عند كل عملية شراء، يمسح الكاشير البطاقة لإضافة ختم أو نقاط ويسلم المكافأة عند بلوغ الهدف.',
  },
  {
    id: 'g3',
    category: 'general',
    qFr: 'Quelle est la différence entre les points et les tampons ?',
    qAr: 'ما الفرق بين نظام النقاط ونظام الأختام؟',
    aFr: 'Les tampons récompensent le nombre de visites (ex. : 9 cafés achetés, le 10e offert). La fidélité par points récompense le montant dépensé (ex. : 1 point pour 100 DZD d’achat), ce qui est idéal pour les restaurants, boutiques et parfumeries.',
    aAr: 'نظام الأختام يكافئ عدد الزيارات (مثل: 9 قهوة والـ10 مجاناً). نظام النقاط يكافئ قيمة المشتريات (مثل: نقطة لكل 100 دج)، وهو مناسب أكثر للمطاعم ومحلات الملابس والعطور.',
  },
  {
    id: 'g4',
    category: 'general',
    qFr: 'Quels commerces peuvent utiliser FidelityDZ ?',
    qAr: 'ما هي المحلات التي يمكنها استخدام FidelityDZ؟',
    aFr: 'Cafés, salons de thé, restaurants, fast-foods, boulangeries, pâtisseries, coiffeurs, barbiers, instituts de beauté, boutiques de vêtements, parfumeries, stations de lavage, salles de sport, supérettes et tout commerce de proximité.',
    aAr: 'المقاهي، قاعات الشاي، المطاعم، الأكل السريع، المخابز والحلويات، الحلاقين، مراكز التجميل، محلات الملابس، العطور، غسيل السيارات، قاعات الرياضة، السوبيرات وجميع المحلات التجارية.',
  },
  {
    id: 'g5',
    category: 'general',
    qFr: 'Combien de temps faut-il pour commencer ?',
    qAr: 'كم يستغرق البدء في استخدام المنصة؟',
    aFr: 'Quelques minutes suffisent pour créer votre compte, configurer votre récompense, personnaliser les couleurs de votre carte et télécharger votre affiche QR prête à imprimer.',
    aAr: 'بضع دقائق تكفي لإنشاء حسابك، ضبط المكافأة، تخصيص ألوان البطاقة وتحميل ملصق رمز الاستجابة السريعة الجاهز للطباعة.',
  },
  {
    id: 'g6',
    category: 'general',
    qFr: 'Dois-je avoir des connaissances informatiques ?',
    qAr: 'هل أحتاج إلى خبرة في الإعلام الآلي؟',
    aFr: 'Non. Toute l’interface a été pensée pour être simple, claire et utilisable depuis un téléphone ordinaire, en français ou en arabe.',
    aAr: 'لا. صُممت الواجهة لتكون بسيطة وواضحة وقابلة للاستعمال من هاتف عادي باللغتين العربية والفرنسية.',
  },

  // Clients
  {
    id: 'c1',
    category: 'customers',
    qFr: 'Mes clients doivent-ils télécharger une application ?',
    qAr: 'هل يجب على زبائني تحميل تطبيق؟',
    aFr: 'Non. La carte s’ouvre directement dans le navigateur du téléphone. Le client peut ensuite l’enregistrer sur son écran d’accueil en un geste s’il le souhaite.',
    aAr: 'لا. تفتح البطاقة مباشرة في متصفح الهاتف، ويمكن للزبون حفظها على الشاشة الرئيسية بنقرة واحدة إن أراد.',
  },
  {
    id: 'c2',
    category: 'customers',
    qFr: 'Comment créent-ils leur carte ?',
    qAr: 'كيف ينشئ الزبون بطاقته؟',
    aFr: 'En scannant votre affiche QR code au comptoir, puis en saisissant uniquement leur prénom et leur numéro de téléphone mobile algérien (05, 06 ou 07). Aucun mot de passe n’est demandé.',
    aAr: 'بمسح ملصق رمز الاستجابة السريعة في محلك ثم إدخال الاسم ورقم الهاتف الجزائري (05 أو 06 أو 07) فقط، دون أي كلمة مرور.',
  },
  {
    id: 'c3',
    category: 'customers',
    qFr: 'Que se passe-t-il s’ils changent de téléphone ?',
    qAr: 'ماذا يحدث إذا غيّر الزبون هاتفه؟',
    aFr: 'Leur solde reste associé à leur numéro de téléphone dans votre commerce. Ils peuvent rescanner votre affiche avec le même numéro (ou demander au caissier de les retrouver) pour rouvrir leur carte.',
    aAr: 'يبقى رصيدهم مرتبطاً برقم هاتفهم لدى متجرك. يمكنهم إعادة مسح الملصق بنفس الرقم أو طلب البحث عنهم من الكاشير لاسترجاع البطاقة.',
  },
  {
    id: 'c4',
    category: 'customers',
    qFr: 'Peuvent-ils récupérer leur carte ?',
    qAr: 'هل يمكنهم استرجاع بطاقتهم في أي وقت؟',
    aFr: 'Oui, tant qu’ils utilisent le même numéro de téléphone, aucun doublon n’est créé et leur progression (tampons, points, récompenses) est conservée.',
    aAr: 'نعم، طالما يستخدمون نفس رقم الهاتف، لا يتم إنشاء بطاقة مكررة ويبقى رصيدهم محفوظاً.',
  },
  {
    id: 'c5',
    category: 'customers',
    qFr: 'Que faire si un client n’a pas de smartphone ?',
    qAr: 'ماذا أفعل إذا لم يكن لدى الزبون هاتف ذكي؟',
    aFr: 'Le caissier peut inscrire directement le client et retrouver sa fiche à chaque visite grâce à son numéro de téléphone (05/06/07) depuis l’écran caisse.',
    aAr: 'يمكن للكاشير تسجيل الزبون مباشرة والبحث عنه في كل زيارة عبر رقم هاتفه (05/06/07) من شاشة الكاشير.',
  },
  {
    id: 'c6',
    category: 'customers',
    qFr: 'Peuvent-ils utiliser leur carte sans Internet ?',
    qAr: 'هل يمكن استعمال البطاقة بدون إنترنت؟',
    aFr: 'Même si le client n’a plus de connexion sur le moment, le caissier peut le retrouver par son numéro de téléphone. Si la caisse perd la connexion, les achats sont enregistrés en attente puis synchronisés automatiquement dès le retour d’Internet.',
    aAr: 'حتى لو لم يكن لدى الزبون إنترنت، يستطيع الكاشير العثور عليه برقم الهاتف. وإذا انقطع الإنترنت عن الكاشير، تُحفظ العمليات في الانتظار وتتم مزامنتها فور عودة الاتصال.',
  },

  // Commerçants et employés
  {
    id: 'm1',
    category: 'merchants',
    qFr: 'Ai-je besoin d’un équipement particulier ?',
    qAr: 'هل أحتاج إلى أجهزة خاصة؟',
    aFr: 'Non. Un smartphone, une tablette ou un ordinateur déjà présent dans votre commerce suffit pour ouvrir le tableau de bord et scanner les cartes.',
    aAr: 'لا. يكفي هاتف ذكي أو جهاز لوحي أو حاسوب موجود لديك بالفعل.',
  },
  {
    id: 'm2',
    category: 'merchants',
    qFr: 'Puis-je utiliser plusieurs caissiers ?',
    qAr: 'هل يمكنني تشغيل أكثر من كاشير؟',
    aFr: 'Oui. L’abonnement de base inclut 2 appareils connectés simultanément (par exemple le gérant et 1 caissier). Vous pouvez ajouter des appareils supplémentaires à +500 DZD/mois par appareil.',
    aAr: 'نعم. يشمل الاشتراك الأساسي جهازين متصلين في نفس الوقت (مثلاً المدير + كاشير واحد)، ويمكن إضافة أجهزة أخرى مقابل +500 دج شهرياً لكل جهاز.',
  },
  {
    id: 'm3',
    category: 'merchants',
    qFr: 'Puis-je utiliser plusieurs téléphones ?',
    qAr: 'هل يمكنني استعمال عدة هواتف؟',
    aFr: 'Oui, dans la limite du nombre d’appareils simultanés inclus ou ajoutés à votre abonnement. L’accès caissier dispose d’un code PIN distinct qui ne donne pas accès aux statistiques ni aux paramètres du gérant.',
    aAr: 'نعم، ضمن عدد الأجهزة المتصلة المسموح بها في اشتراكك. كما يملك الكاشير رمز PIN خاصاً لا يظهر له الإحصائيات أو الإعدادات.',
  },
  {
    id: 'm4',
    category: 'merchants',
    qFr: 'Comment éviter les doubles validations ?',
    qAr: 'كيف أتجنب تسجيل الشراء مرتين بالخطأ؟',
    aFr: 'Vous réglez une protection contre les doubles validations (en minutes) dans votre programme. Si la même carte est rescannée trop vite, le système bloque l’ajout et avertit le caissier.',
    aAr: 'يمكنك تفعيل الحماية ضد التسجيل المزدوج بتحديد مدة زمنية بالدقائق. إذا أعيد مسح نفس البطاقة بسرعة، يمنع النظام الإضافة وينبّه الكاشير.',
  },
  {
    id: 'm5',
    category: 'merchants',
    qFr: 'Comment limiter les fraudes des employés ?',
    qAr: 'كيف أقلل من الأخطاء أو التلاعب من طرف الموظفين؟',
    aFr: 'FidelityDZ propose trois garde-fous : un accès caissier séparé par code PIN, une protection temporelle contre les doubles validations et un QR code qui se renouvelle chaque minute sur le téléphone du client.',
    aAr: 'يوفر FidelityDZ ثلاث حمايات: دخول منفصل للكاشير برمز PIN، حماية زمنية ضد التسجيل المزدوج، ورمز QR يتجدد كل دقيقة على هاتف الزبون.',
  },
  {
    id: 'm6',
    category: 'merchants',
    qFr: 'Puis-je personnaliser ma carte ?',
    qAr: 'هل يمكنني تخصيص شكل بطاقتي؟',
    aFr: 'Oui : ajoutez votre logo, choisissez vos couleurs, le nom affiché, le titre de votre récompense en français et en arabe, ainsi que le bonus de bienvenue.',
    aAr: 'نعم: أضف شعارك، اختر ألوانك، اسم متجرك، عنوان المكافأة بالعربية والفرنسية ومكافأة الترحيب.',
  },
  {
    id: 'm7',
    category: 'merchants',
    qFr: 'Puis-je gérer plusieurs établissements ?',
    qAr: 'هل يمكنني إدارة عدة فروع؟',
    aFr: 'Oui. L’abonnement de base inclut 1 établissement. Chaque établissement supplémentaire est disponible en option à +1 500 DZD/mois avec son propre QR code et ses propres statistiques.',
    aAr: 'نعم. يشمل الاشتراك الأساسي فرعاً واحداً، ويمكن إضافة أي فرع إضافي مقابل +1500 دج شهرياً مع رمز QR وإحصائيات مستقلة.',
  },
  {
    id: 'm8',
    category: 'merchants',
    qFr: 'Puis-je connecter mon logiciel de caisse ?',
    qAr: 'هل يمكن ربط FidelityDZ ببرنامج الكاشير الخاص بي؟',
    aFr: 'Pas directement à ce jour : FidelityDZ fonctionne de manière autonome sur smartphone, tablette ou navigateur ordinateur, ce qui permet de démarrer sans modification technique de votre caisse.',
    aAr: 'ليس بشكل مباشر حالياً: يعمل FidelityDZ بشكل مستقل عبر الهاتف أو الجهاز اللوحي أو المتصفح دون الحاجة لتعديل برنامج الكاشير الحالي.',
  },

  // Tarification et abonnement
  {
    id: 'p1',
    category: 'pricing',
    qFr: 'Combien coûte FidelityDZ ?',
    qAr: 'كم يكلف اشتراك FidelityDZ؟',
    aFr: 'Après 30 jours d’essai gratuit, l’abonnement de base coûte 3 900 DZD par mois sans commission sur vos ventes. Des extensions mensuelles optionnelles sont disponibles si vos besoins dépassent les quotas inclus.',
    aAr: 'بعد 30 يوماً من التجربة المجانية، يبلغ الاشتراك الأساسي 3 900 دج شهرياً بدون عمولات على المبيعات، مع إضافات شهرية اختيارية عند تجاوز الحدود المشمولة.',
  },
  {
    id: 'p2',
    category: 'pricing',
    qFr: 'Que comprend l’abonnement ?',
    qAr: 'ماذا يشمل الاشتراك الأساسي؟',
    aFr: 'Il comprend jusqu’à 100 cartes clients actives, 100 notifications sur le téléphone par semaine, 2 appareils connectés simultanément (gérant + caissier), 3 offres promotionnelles actives et 1 établissement, plus la personnalisation de carte et l’affiche QR.',
    aAr: 'يشمل حتى 100 بطاقة زبون نشطة، 100 إشعار على الهاتف أسبوعياً، جهازين متصلين معاً (المدير + الكاشير)، 3 عروض ترويجية نشطة وفرعاً واحداً، بالإضافة لتخصيص البطاقة وملصق QR.',
  },
  {
    id: 'p3',
    category: 'pricing',
    qFr: 'Comment fonctionnent les 100 cartes actives ?',
    qAr: 'كيف تعمل قاعدة الـ100 بطاقة نشطة؟',
    aFr: 'Votre abonnement de base permet de gérer jusqu’à 100 cartes clients actives dans votre commerce. Chaque client inscrit occupe une place afin de vous garantir une maîtrise claire de votre coût mensuel.',
    aAr: 'يتيح لك الاشتراك الأساسي إدارة حتى 100 بطاقة زبون نشطة. يشغل كل زبون مسجّل مكاناً واحداً لضمان وضوح التكلفة الشهرية.',
  },
  {
    id: 'p4',
    category: 'pricing',
    qFr: 'Que se passe-t-il lorsque le quota est atteint ?',
    qAr: 'ماذا يحدث عند بلوغ حد الـ100 بطاقة؟',
    aFr: 'Vos 100 cartes existantes continuent de fonctionner normalement. Les nouveaux clients inscrits au-delà du quota ne sont pas perdus : ils sont placés en attente et se débloquent automatiquement dès que vous ajoutez une extension de cartes.',
    aAr: 'تستمر بطاقاتك الـ100 الحالية في العمل بشكل طبيعي. أما الزبائن الجدد فوق الحد فلا يضيعون، بل يوضعون في قائمة الانتظار وتُفعَّل بطاقاتهم تلقائياً بمجرد إضافة سعة جديدة.',
  },
  {
    id: 'p5',
    category: 'pricing',
    qFr: 'Combien coûtent les extensions ?',
    qAr: 'كم تكلف الإضافات الاختيارية؟',
    aFr: 'Extensions mensuelles transparentes : +100 cartes (+500 DZD/mois), +100 notifications/semaine (+400 DZD/mois), +1 offre active (+300 DZD/mois), +1 appareil connecté (+500 DZD/mois), +1 établissement (+1 500 DZD/mois).',
    aAr: 'الإضافات الشهرية واضحة: +100 بطاقة (+500 دج/شهر)، +100 إشعار/أسبوع (+400 دج/شهر)، +1 عرض نشط (+300 دج/شهر)، +1 جهاز متصل (+500 دج/شهر)، +1 فرع (+1 500 دج/شهر).',
  },
  {
    id: 'p6',
    category: 'pricing',
    qFr: 'Comment fonctionne l’essai gratuit de 30 jours ?',
    qAr: 'كيف تعمل التجربة المجانية لمدة 30 يوماً؟',
    aFr: 'Vous créez votre compte et testez votre programme dans votre commerce pendant 30 jours complets. Vous recevez des rappels visibles dans votre tableau de bord à 7 jours, 3 jours, 1 jour et le jour d’expiration.',
    aAr: 'تنشئ حسابك وتجرّب برنامجك فعلياً في محلك لمدة 30 يوماً كاملة، مع تنبيهات واضحة داخل لوحة التحكم قبل 7 أيام و3 أيام ويوم واحد وفي يوم الانتهاء.',
  },
  {
    id: 'p7',
    category: 'pricing',
    qFr: 'Dois-je fournir un moyen de paiement pour commencer ?',
    qAr: 'هل يجب تقديم وسيلة دفع للبدء؟',
    aFr: 'Non. Aucune carte bancaire ni paiement préalable n’est demandé pour ouvrir votre essai gratuit de 30 jours.',
    aAr: 'لا. لا يُطلب منك أي دفع مسبق أو بطاقة بنكية لبدء التجربة المجانية لمدة 30 يوماً.',
  },
  {
    id: 'p8',
    category: 'pricing',
    qFr: 'Comment payer mon abonnement ?',
    qAr: 'كيف أدفع اشتراكي؟',
    aFr: 'En dinars algériens (DZD), par virement BaridiMob (RIP 20 chiffres) ou par versement / mandat CCP Algérie Poste. Vous transmettez votre preuve de paiement depuis la page Mon abonnement.',
    aAr: 'بالدينار الجزائري عبر تحويل بريدي موب (RIP 20 رقماً) أو عبر بريد الجزائر (CCP)، ثم ترفع وصل الدفع من صفحة اشتراكي.',
  },
  {
    id: 'p9',
    category: 'pricing',
    qFr: 'Puis-je recevoir une facture ?',
    qAr: 'هل يمكنني الحصول على فاتورة؟',
    aFr: 'Oui. Un reçu / facture au format PDF peut être téléchargé directement depuis votre page Mon abonnement.',
    aAr: 'نعم. يمكنك تحميل الفاتورة أو وصل الدفع بصيغة PDF مباشرة من صفحة اشتراكي.',
  },
  {
    id: 'p10',
    category: 'pricing',
    qFr: 'Puis-je résilier mon abonnement ?',
    qAr: 'هل يمكنني إلغاء اشتراكي؟',
    aFr: 'Oui, FidelityDZ est sans engagement : vous êtes libre de ne pas renouveler votre abonnement à la fin du mois en cours.',
    aAr: 'نعم، FidelityDZ بدون التزام طويل: يمكنك عدم تجديد اشتراكك في نهاية الشهر الجاري بكل حرية.',
  },
  {
    id: 'p11',
    category: 'pricing',
    qFr: 'Que deviennent mes données après une résiliation ?',
    qAr: 'ماذا يحدث لبياناتي بعد إلغاء الاشتراك؟',
    aFr: 'Vos cartes clients restent consultables pour que vous puissiez télécharger votre liste de clients avant ou après la fin de la période. Vous pouvez aussi demander la suppression définitive de vos données par e-mail.',
    aAr: 'يمكنك تحميل قائمة زبائنك للاحتفاظ بها، كما يمكنك طلب الحذف النهائي لبياناتك عبر البريد الإلكتروني في أي وقت.',
  },

  // Sécurité et confidentialité
  {
    id: 's1',
    category: 'security',
    qFr: 'Mes données sont-elles protégées ?',
    qAr: 'هل بياناتي محمية؟',
    aFr: 'Oui. Les mots de passe et codes PIN sont hachés côté serveur, les sessions sont signées de façon sécurisée et l’accès à chaque commerce est cloisonné.',
    aAr: 'نعم. يتم تشفير كلمات المرور ورموز PIN على الخادم، وتُعزل بيانات كل متجر عن الآخرين بشكل آمن.',
  },
  {
    id: 's2',
    category: 'security',
    qFr: 'Qui peut accéder aux informations de mes clients ?',
    qAr: 'من يمكنه الاطلاع على بيانات زبائني؟',
    aFr: 'Uniquement vous en tant que gérant (et de manière limitée votre caissier lors d’une recherche ou validation). FidelityDZ ne revend jamais vos listes clients.',
    aAr: 'أنت فقط بصفتك المدير (وبشكل محدود الكاشير عند البحث أو التسجيل). لا تقوم FidelityDZ ببيع قوائم زبائنك أبداً.',
  },
  {
    id: 's3',
    category: 'security',
    qFr: 'Comment fonctionne la sécurité des QR codes ?',
    qAr: 'كيف تعمل حماية رموز QR؟',
    aFr: 'Le QR code de chaque carte client intègre un jeton renouvelé chaque minute afin de limiter le partage ou l’utilisation d’anciennes captures d’écran.',
    aAr: 'يتضمن رمز QR على بطاقة الزبون رمزاً يتجدد كل دقيقة للحد من استخدام لقطات الشاشة القديمة.',
  },
  {
    id: 's4',
    category: 'security',
    qFr: 'Puis-je récupérer ma liste de clients ?',
    qAr: 'هل يمكنني استرجاع قائمة زبائني؟',
    aFr: 'Oui. Depuis la page Mes clients, vous pouvez télécharger à tout moment votre liste de clients au format tableur (compatible Excel).',
    aAr: 'نعم. من صفحة زبائني يمكنك تحميل قائمة الزبائن كاملة بصيغة متوافقة مع Excel في أي وقت.',
  },
  {
    id: 's5',
    category: 'security',
    qFr: 'Mes données sont-elles sauvegardées ?',
    qAr: 'هل يتم حفظ بياناتي بشكل آمن؟',
    aFr: 'Oui, les données sont centralisées dans le cloud afin d’être synchronisées entre votre ordinateur et votre téléphone. Les suppressions sensibles sont protégées par une corbeille et une confirmation.',
    aAr: 'نعم، تُحفظ البيانات مركزياً في السحابة لتبقى متزامنة بين الحاسوب والهاتف، مع حماية ضد الحذف الخاطئ.',
  },

  // Assistance
  {
    id: 'a1',
    category: 'support',
    qFr: 'Comment contacter FidelityDZ ?',
    qAr: 'كيف أتواصل مع فريق FidelityDZ؟',
    aFr: 'Vous pouvez nous contacter par e-mail à fidelitydz.service@gmail.com, via Instagram @fidelity.dz, ou directement sur WhatsApp lorsque le numéro professionnel est activé sur le site.',
    aAr: 'يمكنك التواصل معنا عبر البريد الإلكتروني fidelitydz.service@gmail.com أو عبر إنستغرام @fidelity.dz أو مباشرة عبر واتساب عند تفعيله.',
  },
  {
    id: 'a2',
    category: 'support',
    qFr: 'Puis-je bénéficier d’une démonstration ?',
    qAr: 'هل يمكنني طلب عرض توضيحي؟',
    aFr: 'Oui. Vous pouvez déjà tester librement notre démonstration interactive sans inscription sur le site, ou demander une démonstration guidée via notre contact officiel.',
    aAr: 'نعم. يمكنك تجربة العرض التفاعلي مباشرة بدون تسجيل، أو طلب عرض توضيحي موجّه عبر وسائل التواصل الرسمية.',
  },
  {
    id: 'a3',
    category: 'support',
    qFr: 'Une formation est-elle disponible ?',
    qAr: 'هل تتوفر مساعدة للبدء؟',
    aFr: 'Oui, un guide de démarrage clair est intégré à l’activation du compte et notre assistance locale vous accompagne pour configurer votre première carte.',
    aAr: 'نعم، يتوفر دليل بدء واضح فور إنشاء الحساب كما يرافقك فريقنا المحلي لإعداد بطاقتك الأولى.',
  },
  {
    id: 'a4',
    category: 'support',
    qFr: 'Que faire en cas de problème technique ?',
    qAr: 'ماذا أفعل في حال وجود مشكلة تقنية؟',
    aFr: 'Essayez d’abord d’actualiser la page et de vérifier votre connexion Internet. Si le problème persiste, écrivez à notre assistance en indiquant le nom de votre commerce.',
    aAr: 'حاول تحديث الصفحة والتحقق من الاتصال بالإنترنت. إذا استمرت المشكلة، تواصل مع فريق الدعم مع ذكر اسم محلك.',
  },
  {
    id: 'a5',
    category: 'support',
    qFr: 'Comment signaler un dysfonctionnement ?',
    qAr: 'كيف أبلّغ عن خلل في المنصة؟',
    aFr: 'Envoyez une brève description (et éventuellement une capture d’écran) à fidelitydz.service@gmail.com ou via WhatsApp si actif.',
    aAr: 'أرسل وصفاً مختصراً (مع صورة للشاشة إن أمكن) إلى البريد fidelitydz.service@gmail.com أو عبر واتساب.',
  },
];
