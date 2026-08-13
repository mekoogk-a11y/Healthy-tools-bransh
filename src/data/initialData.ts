import { Product, CategoryItem, ServiceItem, GalleryProject, BrandPartner, FAQItem, SudaneseAdScript } from '../types';

export const INITIAL_CATEGORIES: CategoryItem[] = [
  {
    id: 'toilets',
    name: 'المراحيض',
    nameEn: 'Toilets & Smart WCs',
    description: 'مراحيض معلقة وذكية، وأنظمة شطف مدمجة موفرة للمياه',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    itemCount: 24,
    iconName: 'Sparkles'
  },
  {
    id: 'basins',
    name: 'المغاسل',
    nameEn: 'Basins & Vanities',
    description: 'مغاسل ديكورية فوق الرخام، مغاسل ساقطة ورخام طبيعي',
    image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=800&q=80',
    itemCount: 32,
    iconName: 'Droplet'
  },
  {
    id: 'mixers',
    name: 'الخلاطات',
    nameEn: 'Faucets & Mixers',
    description: 'خلاطات ذهبية، كروم، أسود مطفي وأنظمة استشعار ذكية',
    image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80',
    itemCount: 45,
    iconName: 'Layers'
  },
  {
    id: 'showers',
    name: 'الدش وأنظمة الاستحمام',
    nameEn: 'Shower Systems & Columns',
    description: 'شاور مطري مخفي، أعمدة استحمام ذكية مع تحكم حراري',
    image: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=800&q=80',
    itemCount: 28,
    iconName: 'CloudRain'
  },
  {
    id: 'bathtubs',
    name: 'أحواض الحمامات',
    nameEn: 'Bathtubs & Jacuzzis',
    description: 'أحواض استرخاء قائمة بذاتها وجاكوزي مساج فاخر',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80',
    itemCount: 16,
    iconName: 'Shield'
  },
  {
    id: 'cabins',
    name: 'كبائن وأبواب الدش',
    nameEn: 'Shower Enclosures & Glass',
    description: 'زجاج سيكوريت 10 مم، فريمات ذهبية وسوداء مانعة للتسريب',
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=800&q=80',
    itemCount: 19,
    iconName: 'Maximize2'
  },
  {
    id: 'accessories',
    name: 'إكسسوارات الحمامات',
    nameEn: 'Bathroom Accessories',
    description: 'مجموعات نحاسية فاخرة، مرايا مضيئة LED وحوامل ديكورية',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=800&q=80',
    itemCount: 50,
    iconName: 'Grid'
  },
  {
    id: 'pipes',
    name: 'مواسير السباكة',
    nameEn: 'Plumbing Pipes',
    description: 'مواسير PPR بوليمرية مقاومة للحرارة والضغط العالي وPVC',
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=800&q=80',
    itemCount: 38,
    iconName: 'Zap'
  },
  {
    id: 'fittings',
    name: 'وصلات السباكة',
    nameEn: 'Plumbing Fittings',
    description: 'أكواع، تيهات، جلّب ونحاسيات معتمدة بأعلى معايير الأمان',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
    itemCount: 65,
    iconName: 'Sliders'
  },
  {
    id: 'valves',
    name: 'محابس المياه',
    nameEn: 'Water Valves & Stopcocks',
    description: 'محابس زاوية إيطالية، صمامات كروية وردادات أمان',
    image: 'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=800&q=80',
    itemCount: 42,
    iconName: 'Compass'
  },
  {
    id: 'drainage',
    name: 'صرف المياه',
    nameEn: 'Drainage & Floor Drains',
    description: 'صفايات ستانلس ستيل مخفية وشبكات تصريف مانعة للروائح',
    image: 'https://images.unsplash.com/photo-1585750868846-95ff84ef5cb0?auto=format&fit=crop&w=800&q=80',
    itemCount: 30,
    iconName: 'Minimize2'
  },
  {
    id: 'tools',
    name: 'أدوات السباكة الحديثة',
    nameEn: 'Modern Plumbing Tools',
    description: 'مكائن لحام PPR، أجهزة كشف التسربات ومعدات الضغط',
    image: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=800&q=80',
    itemCount: 22,
    iconName: 'Wrench'
  },
  {
    id: 'heaters',
    name: 'سخانات المياه',
    nameEn: 'Water Heaters',
    description: 'سخانات فورية مركزية وسخانات طاقة شمسية عالية الكفاءة',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    itemCount: 15,
    iconName: 'Sun'
  },
  {
    id: 'installation',
    name: 'مستلزمات تركيب الحمامات',
    nameEn: 'Installation Supplies',
    description: 'شاسيهات دفن، سيليكون مقاوم للعفن، وصلات وفلانشات',
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=800&q=80',
    itemCount: 35,
    iconName: 'Tool'
  },
  {
    id: 'residential_plumbing',
    name: 'منتجات السباكة المنزلية',
    nameEn: 'Residential Plumbing',
    description: 'مضخات تقوية ذكية، فلاتر تنقية مركزية وخزانات معتمدة',
    image: 'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=800&q=80',
    itemCount: 26,
    iconName: 'Home'
  },
  {
    id: 'luxury_suites',
    name: 'منتجات الحمامات الفاخرة',
    nameEn: 'Luxury Signature Suites',
    description: 'أطقم حمام ملكية مطلية بالذهب، رخام إيطالي وتصاميم حصرية',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    itemCount: 14,
    iconName: 'Crown'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'مرحاض ذكي إلكتروني فاخر مدمج مع نظام شطف ذاتي وتحكم عن بعد',
    nameEn: 'Royal Smart Intelligent Toilet Suite',
    category: 'toilets',
    categoryNameAr: 'المراحيض',
    price: 3450,
    originalPrice: 4200,
    isSpecialOffer: true,
    offerDiscountPercent: 18,
    isFeatured: true,
    isNew: true,
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'مرحاض ذكي عالي التقنية مزود بخاصية تدفئة المقعد، شطف مائي متعدد الدرجات، تجفيف بالهواء الدافئ، تعقيم بالأشعة فوق البنفسجية وحساس فتح وقفل أوتوماتيكي.',
    fullSpecs: {
      'نوع التثبيت': 'أرضي مخفي الوصلات',
      'نظام التدفق': 'إعصاري Tornado 3.8 لتر موفر للمياه',
      'التحكم': 'شاشة لمس لاسلكية + حساس قدم',
      'مادة التصنيع': 'بورسلين نانو سيراميك عالي الكثافة مقاوم للبقع',
      'الكهرباء': '220V / 50Hz مع حماية ضد تسرب التيار IPX4',
      'الضمان': '5 سنوات شامل'
    },
    material: 'نانو سيراميك مقاوم للبكتيريا',
    dimensions: '68 × 39 × 52 سم',
    color: 'أبيض لؤلؤي مع إطار ذهبي',
    finish: 'لامع عالي الصقل',
    brand: 'TOTO / رويال آرتيزان',
    inStock: true,
    stockCount: 12,
    warranty: '5 سنوات معتمدة',
    rating: 4.9,
    reviewsCount: 38,
    viewCount: 1420,
    sku: 'SAN-WC-901',
    applications: ['الفلل الفاخرة', 'أجنحة الفنادق 5 نجوم', 'الحمامات الرئيسية']
  },
  {
    id: 'prod-2',
    name: 'مغسلة رخامية حرة مع حوض بيضاوي وخلاط عامودي ذهبي مصقول',
    nameEn: 'Calacatta Gold Freestanding Marble Basin',
    category: 'basins',
    categoryNameAr: 'المغاسل',
    price: 2850,
    originalPrice: 3300,
    isSpecialOffer: false,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'مغسلة تحفة فنية منحوتة من كتلة رخام كالاكاتا الطبيعي، مدمجة بقاعدة أسطوانية وتصريف سفلي مخفي لتمنح الحمام مظهرًا ملكيًا.',
    fullSpecs: {
      'الخامة': 'رخام كالاكاتا إيطالي طبيعي 100%',
      'نوع التثبيت': 'واقف على الأرض قائم بذاته',
      'فتحة الخلاط': 'قياسية 35 مم',
      'الصرف': 'نظام Click-Clack نحاسي مطلي بالذهب',
      'الوزن': '65 كجم'
    },
    material: 'رخام طبيعي نقي',
    dimensions: '50 × 50 × 85 سم',
    color: 'أبيض مع عروق ذهبية ورمادية',
    finish: 'مصقول حريري مع طبقة حماية ضد الرطوبة',
    brand: 'Duravit Signature',
    inStock: true,
    stockCount: 7,
    warranty: '10 سنوات',
    rating: 5.0,
    reviewsCount: 22,
    viewCount: 980,
    sku: 'SAN-BSN-442',
    applications: ['مغاسل الضيوف', 'الحمامات الماستر', 'القصور']
  },
  {
    id: 'prod-3',
    name: 'طقم خلاط مغسلة شلالي فاخر بلون ذهبي فرنسي مع قلب نحاسي إيطالي',
    nameEn: 'French Gold Waterfall Basin Mixer Tap',
    category: 'mixers',
    categoryNameAr: 'الخلاطات',
    price: 790,
    originalPrice: 1050,
    isSpecialOffer: true,
    offerDiscountPercent: 25,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'خلاط فخم بتقنية تدفق الشلال الطبيعي، هيكل صلب من النحاس الخالص عيار 59 المقاوم للأملاح والتكلس، مزود بقلب سيراميك ألماني يعتمد لأكثر من 500,000 دورة استخدام.',
    fullSpecs: {
      'سبيكة الجسم': 'نحاس أصفر CW617N نقي',
      'طلاء السطح': 'PVD ذهبي مقاوم للخدوش والتآكل',
      'القلب الداخلي': 'خرطوشة سيراميك Sedal قياس 35 مم',
      'ضغط التشغيل': '0.5 إلى 8 بار',
      'التوصيلات': 'ليات ستانلس ستيل مرنة 1/2 إنش معتمدة'
    },
    material: 'نحاس إيطالي عالي النقاوة PVD',
    dimensions: 'ارتفاع 28 سم - طول الفوهة 16 سم',
    color: 'ذهب فرنسي مطفي (Brushed Gold)',
    finish: 'مقاوم لبصمات الأصابع PVD',
    brand: 'GROHE / أرتيزان بريميوم',
    inStock: true,
    stockCount: 45,
    warranty: '7 سنوات استبدال فوري',
    rating: 4.8,
    reviewsCount: 64,
    viewCount: 2150,
    sku: 'SAN-MIX-108',
    applications: ['خلاطات المغاسل المرتفعة', 'حمامات الفلل']
  },
  {
    id: 'prod-4',
    name: 'نظام شاور مطري مخفي متعدد الوظائف مع شاشة تحكم ديجيتال وإضاءة LED',
    nameEn: 'Concealed Thermostatic Luxury Rain Shower Set',
    category: 'showers',
    categoryNameAr: 'الدش وأنظمة الاستحمام',
    price: 2400,
    originalPrice: 2900,
    isSpecialOffer: true,
    offerDiscountPercent: 17,
    isFeatured: true,
    isNew: true,
    images: [
      'https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'شاور دفن سقف مقاس 50×50 سم يوفر 3 أوضاع استرخاء: المطر الغزير، الشلال المتدفق، والرذاذ المنعش، مع سماعة يد تدليك ومحبس ثيرموستاتيك يحافظ على حرارة الماء ثابتة عند 38°C.',
    fullSpecs: {
      'رأس الدش': 'ستانلس ستيل 304 مقاس 500×500 مم',
      'شاشة العرض': 'تعمل بضغط الماء دون الحاجة لبطارية (Hydro-power LED)',
      'صمام الأمان': 'ثيرموستاتيك لمنع الحروق المفاجئة',
      'نفاثات الجسم': '4 نفاثات مساج جدارية مدمجة',
      'سماعة اليد': 'نحاسية بتصميم عصري مع لي معزول مانع للالتواء'
    },
    material: 'ستانلس ستيل 304 ونحاس معالج',
    dimensions: 'رأس سقف 50 × 50 سم',
    color: 'أسود مطفي ملوكي مع لمسات ذهبية',
    finish: 'طلاء إلكتروستاتيكي عالي المتانة',
    brand: 'Hansgrohe Raindance Series',
    inStock: true,
    stockCount: 18,
    warranty: '5 سنوات شاملة القطع والتركيب',
    rating: 4.9,
    reviewsCount: 41,
    viewCount: 1890,
    sku: 'SAN-SHW-733',
    applications: ['كبائن الشاور الحديثة', 'المنتجعات الصحية', 'الفلل الحديثة']
  },
  {
    id: 'prod-5',
    name: 'حوض استحمام بانيو ديكوري فري ستاندينج أكريليك مقوى بتصميم انسيابي',
    nameEn: 'Modern Freestanding Oval Acrylic Bathtub',
    category: 'bathtubs',
    categoryNameAr: 'أحواض الحمامات',
    price: 3600,
    originalPrice: 4400,
    isSpecialOffer: false,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'بانيو مريح للجسم مدعم بألياف زجاجية وطبقة أكريليك بيور Lucite 100% غير قابلة للاصفرار، يحافظ على حرارة الماء لفترات طويلة مع تصريف مخفي مقاوم للفيضان.',
    fullSpecs: {
      'السعة المائية': '280 لتر',
      'مادة البناء': 'أكريليك نقي مع طبقة ألياف زجاجية ثلاثية',
      'العزل الحراري': 'تقنية الجدار المزدوج المفرغ للحفاظ على السخونة',
      'التحمل': 'حتى 400 كجم',
      'الصرف': 'طقم تصريف نحاسي مدمج مع حماية Over-flow'
    },
    material: 'أكريليك ناصع البياض عالي الكثافة',
    dimensions: '170 × 80 × 60 سم',
    color: 'أبيض ناصع',
    finish: 'أملس عاكس للضوء سهل التنظيف',
    brand: 'Kohler Artifacts',
    inStock: true,
    stockCount: 9,
    warranty: '10 سنوات ضد تغير اللون والتسريب',
    rating: 4.9,
    reviewsCount: 19,
    viewCount: 1120,
    sku: 'SAN-TUB-550',
    applications: ['الحمامات الفسيحة', 'أجنحة النوم الرئيسية']
  },
  {
    id: 'prod-6',
    name: 'كابينة شاور سيكوريت 10 مم مفصلية مع قطاعات ستانلس ستيل ذهبي',
    nameEn: 'Tempered Glass Shower Enclosure with Gold Hardware',
    category: 'cabins',
    categoryNameAr: 'كبائن وأبواب الدش',
    price: 1950,
    originalPrice: 2300,
    isSpecialOffer: false,
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1604709177225-055f99402ea3?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'كابينة زجاجية مقواة ومعالجة حرارياً بتقنية النانو لمنع التصاق قطرات الماء والأملاح، مزودة بمسكات ومفصلات ستانلس ستيل 304 هيفي ديوتي.',
    fullSpecs: {
      'سماكة الزجاج': '10 مم معالج كيميائياً ضد الكسر (Safety Glass)',
      'المفصلات': 'ستانلس ستيل 304 هيدروليك تغلق بسلاسة',
      'الجوانات': 'سليكون مغناطيسي مانع تماماً لخروج الرذاذ',
      'المقاسات': 'متوفر بمقاسات جاهزة وتفصيل مخصص حسب المقاس'
    },
    material: 'زجاج سيكوريت معتمد + ستانلس ستيل 304',
    dimensions: '120 × 90 × 200 سم',
    color: 'زجاج كريستال شفاف فائق النقاء + إطار ذهبي',
    finish: 'معالجة Nano-EasyClean',
    brand: 'Artisan Glass Tech',
    inStock: true,
    stockCount: 15,
    warranty: '5 سنوات على الإكسسوارات والمفصلات',
    rating: 4.7,
    reviewsCount: 33,
    viewCount: 840,
    sku: 'SAN-CAB-210',
    applications: ['حمامات الشقق الفاخرة', 'الفنادق']
  },
  {
    id: 'prod-7',
    name: 'طقم إكسسوارات حمام ملكي 6 قطع نحاس مطلي بالذهب عيار 24',
    nameEn: 'Royal Gold 6-Piece Brass Bathroom Accessory Set',
    category: 'accessories',
    categoryNameAr: 'إكسسوارات الحمامات',
    price: 680,
    originalPrice: 850,
    isSpecialOffer: true,
    offerDiscountPercent: 20,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'طقم متكامل يضم: رف مناشف فندقي مزدوج، حامل ورق رول مع غطاء واقي، علاقة روب ثنائية، حامل صابون كريستال، حامل فرشاة أسنان وموزع صابون سائل نحاسي.',
    fullSpecs: {
      'القطع': '6 قطع متناسقة بالكامل',
      'المعدن': 'نحاس نقي صلب عالي المقاومة للرطوبة',
      'طريقة التثبيت': 'براغي تثبيت مخفية مع شناكل أمان',
      'الطلاء': 'ذهب عيار 24 بتقنية الترسيب الكهربائي PVD'
    },
    material: 'نحاس طبيعي + كريستال منقوش',
    dimensions: 'مقاسات فندقية متناسقة',
    color: 'ذهبي كلاسيكي ملوكي',
    finish: 'مقاوم للرطوبة والتآكل',
    brand: 'Artisan Brass Collection',
    inStock: true,
    stockCount: 30,
    warranty: '10 سنوات ضد الصدأ وتغير اللون',
    rating: 4.9,
    reviewsCount: 52,
    viewCount: 1670,
    sku: 'SAN-ACC-306',
    applications: ['الحمامات الفاخرة', 'المجالس والمغاسل الخارجية']
  },
  {
    id: 'prod-8',
    name: 'مواسير حرارية خضراء PPR طبقة الألياف الزجاجية المقواة PN25 (حزمة مشاريع)',
    nameEn: 'Fiber Reinforced PPR Hot & Cold Water Pipes PN25',
    category: 'pipes',
    categoryNameAr: 'مواسير السباكة',
    price: 185,
    originalPrice: 220,
    isSpecialOffer: false,
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'مواسير PPR ألمانية معتمدة ثلاثية الطبقات مدعمة بالفايبر جلاس، لا تتمدد بالحرارة، تتحمل ضغوط تصل إلى 25 بار ودرجات حرارة حتى 95°C، مخصصة لشبكات التغذية المركزية.',
    fullSpecs: {
      'القطر': 'متوفر من 20 مم إلى 110 مم',
      'ضغط التشغيل': 'PN 25 (25 بار)',
      'الطبقات': '3 طبقات مع طبقة وسطى فايبر جلاس لمنع التمدد الطولي',
      'المعيار': 'DIN 8077 / 8078 & ISO 15874',
      'طول الحبة': '4 أمتار معتمدة'
    },
    material: 'Polypropylene Random Copolymer Type 3 (PPR-100)',
    dimensions: 'قطر 25 مم × 4 متر (حزمة 10 قطع)',
    color: 'أخضر مع خطوط تعريفية حمراء وزرقاء',
    finish: 'سطح داخلي ناعم للغاية يمنع تراكم التكلسات',
    brand: 'Aquatherm / أرتيزان بايب',
    inStock: true,
    stockCount: 150,
    warranty: '50 سنة عمر افتراضي معتمد',
    rating: 5.0,
    reviewsCount: 88,
    viewCount: 3100,
    sku: 'SAN-PIP-025',
    applications: ['شبكات المياه الساخنة والباردة', 'شبكات التكييف المركزي', 'تغذية الفلل']
  },
  {
    id: 'prod-9',
    name: 'مجموعة وصلات ونحاسيات سباكة معتمدة عالية التحمل (كوع، تيه، جلبه بسن)',
    nameEn: 'Master Brass Insert PPR Fittings Assortment',
    category: 'fittings',
    categoryNameAr: 'وصلات السباكة',
    price: 320,
    originalPrice: 380,
    isSpecialOffer: false,
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'وصلات PPR مدمجة بأسنان نحاسية إيطالية مانعة للتسريب والاهتراء، معالجة ضد تفاعل المياه وتضمن إحكاماً بنسبة 100%.',
    fullSpecs: {
      'السن النحاسي': 'نحاس CW617N مع سنون مخروطة بدقة فائقة',
      'المقاومة': 'تتحمل عزم شد عالي دون تلف أو دوران',
      'التطبيق': 'وصل الخلاطات والمحابس وشبكات التغذية'
    },
    material: 'PPR عالي الجودة مع قلب نحاسي صلب',
    dimensions: 'مقاسات 1/2 إنش و 3/4 إنش و 1 إنش',
    color: 'أخضر + نحاسي ذهبي',
    finish: 'مختوم ومطابق للمواصفات القياسية',
    brand: 'Artisan ProFit',
    inStock: true,
    stockCount: 220,
    warranty: '25 سنة ضمان سلامة اللحام',
    rating: 4.8,
    reviewsCount: 45,
    viewCount: 1300,
    sku: 'SAN-FIT-880',
    applications: ['تأسيس السباكة الداخلية', 'ربط خلاطات الدفن']
  },
  {
    id: 'prod-10',
    name: 'محبس زاوية إيطالي نحاسي فاخر سيراميك ربع دورة مع فلتر ترشيح',
    nameEn: 'Heavy Duty Italian Ceramic Angle Stopcock Valve',
    category: 'valves',
    categoryNameAr: 'محابس المياه',
    price: 65,
    originalPrice: 85,
    isSpecialOffer: true,
    offerDiscountPercent: 23,
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1504917599217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'محبس زاوية شديد التحمل مصنع في إيطاليا بقلب سيراميك ربع دورة سلس يمنع التصلب مع مرور الوقت، ومزود بشبك داخلي لحماية الخلاطات وسخانات المياه من الرواسب.',
    fullSpecs: {
      'البلد المصنع': 'إيطاليا',
      'المدخل / المخرج': '1/2 إنش × 1/2 إنش (ومتوفر 1/2 × 3/8)',
      'القلب': 'سيراميك 90 درجة معزول',
      'الغطاء التجميلي': 'روزيتا ستانلس ستيل عريضة لإخفاء فتحات الجدار'
    },
    material: 'نحاس مطروق مطلي كروم لامع أو ذهبي',
    dimensions: 'طول 8 سم',
    color: 'كروم لامع فضي / ذهبي',
    finish: 'مقاوم للترسبات الجيرية',
    brand: 'Giacomini Italy',
    inStock: true,
    stockCount: 300,
    warranty: '10 سنوات',
    rating: 5.0,
    reviewsCount: 97,
    viewCount: 2600,
    sku: 'SAN-VLV-112',
    applications: ['تغذية السيفونات والمغاسل', 'الشطافات وسخانات المياه']
  },
  {
    id: 'prod-11',
    name: 'صفاية صرف حمام خطية ستانلس ستيل 304 مخفية مع رداد مانع للروائح والحشرات',
    nameEn: 'Concealed Tile-In Linear Floor Drain with Odor Trap',
    category: 'drainage',
    categoryNameAr: 'صرف المياه',
    price: 340,
    originalPrice: 420,
    isSpecialOffer: false,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1585750868846-95ff84ef5cb0?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'مجرى صرف خطي حديث يتيح تركيب البلاط أو الرخام في الوجه العلوي ليختفي كلياً داخل أرضية الشاور، مزود بفلتر شعر ستانلس ورداد سيليكون جاذبي يغلق تلقائياً لمنع الروائح والحشرات بنسبة 100%.',
    fullSpecs: {
      'الطول': '80 سم (متوفر 60، 90، 100، 120 سم)',
      'معدل التصريف': '45 لتر / دقيقة لمنع تجمع المياه في الشاور',
      'مخرج الصرف': '2 إنش (50 مم) قياسي سريع السريان',
      'الخامة': 'ستانلس ستيل SS304 المقاوم للصدأ ومواد التنظيف الكيميائية'
    },
    material: 'ستانلس ستيل 304 غير قابل للصدأ',
    dimensions: '80 × 10 × 7 سم',
    color: 'ستانلس أسود مطفي / ذهبي / ستيل ناعم',
    finish: 'مخفي لبلاط الأرضيات (Tile Insert)',
    brand: 'Artisan Drainage Pro',
    inStock: true,
    stockCount: 40,
    warranty: '15 سنة ضد الصدأ والتسريب',
    rating: 4.9,
    reviewsCount: 36,
    viewCount: 1450,
    sku: 'SAN-DRN-080',
    applications: ['أرضيات كبائن الشاور الحديثة', 'حمامات الفلل والمسابح']
  },
  {
    id: 'prod-12',
    name: 'ماكينة لحام مواسير PPR رقمية احترافية 1500 واط مع طقم لقم حرارية تفلون',
    nameEn: 'Professional Digital PPR Pipe Fusion Welding Machine Kit',
    category: 'tools',
    categoryNameAr: 'أدوات السباكة الحديثة',
    price: 490,
    originalPrice: 600,
    isSpecialOffer: false,
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'عدة متكاملة للحرفيين والمهندسين مزودة بشاشة تحكم إلكترونية بالحرارة حتى 300°C، لقم لحام مطلية بطبقة التفلون الياباني مانع الالتصاق مقاسات من 20 إلى 63 مم مع مقص أنابيب هيدروليكي وقاعدة تثبيت.',
    fullSpecs: {
      'القدرة': '1500 واط تسخين سريع مزدوج',
      'نطاق الحرارة': '0 - 300 درجة مئوية مع دقة تحكم ±1°C',
      'الملحقات': 'حقيبة معدنية، 6 لقم تفلونية، مقص مواسير، ميزان ماء، قفازات حرارية'
    },
    material: 'ألمنيوم ثقيل مع عزل حراري فائق',
    dimensions: 'حقيبة 45 × 25 × 12 سم',
    color: 'أحمر داكن مع أسود',
    finish: 'طلاء بودرة صناعي مقاوم للصدمات',
    brand: 'Artisan MasterCraft',
    inStock: true,
    stockCount: 25,
    warranty: 'سنتان صيانة واستبدال قطع',
    rating: 4.9,
    reviewsCount: 58,
    viewCount: 1720,
    sku: 'SAN-TLS-150',
    applications: ['الحرفيين وشركات المقاولات', 'ورش السباكة الاحترافية']
  },
  {
    id: 'prod-13',
    name: 'سخان مياه فوري ذكي ديجيتال موفر للطاقة بتقنية الحماية الثلاثية',
    nameEn: 'Smart Instant Digital Tankless Water Heater',
    category: 'heaters',
    categoryNameAr: 'سخانات المياه',
    price: 890,
    originalPrice: 1100,
    isSpecialOffer: true,
    offerDiscountPercent: 19,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'سخان فوري مدمج يسخن المياه خلال 3 ثوانٍ فقط، يوفر 60% من استهلاك الكهرباء مقارنة بالسخانات التقليدية، مزود بعزل كهربائي كامل ونظام أمان ذكي.',
    fullSpecs: {
      'القدرة': '7.5 - 9.5 كيلوواط متغير حسب الطلب',
      'معدل التدفق': 'حتى 7 لتر / دقيقة بدرجة حرارة ثابتة',
      'نظام الأمان': 'فصل أوتوماتيكي عند انقطاع الماء أو زيادة الحرارة عن 55°C',
      'شاشة التحكم': 'شاشة لمس LED تظهر درجة الحرارة ومعدل الاستهلاك'
    },
    material: 'هيكل زجاجي مقسى مع مبادل حراري من النحاس الخالص',
    dimensions: '38 × 24 × 8 سم',
    color: 'أسود زجاجي أنيق مع أرقام LED بيضاء',
    finish: 'زجاج كريستالي مقاوم للماء IPX4',
    brand: 'Ariston / أرتيزان تيرمو',
    inStock: true,
    stockCount: 35,
    warranty: '5 سنوات على المبادل الحراري',
    rating: 4.8,
    reviewsCount: 76,
    viewCount: 2400,
    sku: 'SAN-HTR-950',
    applications: ['الحمامات الفاخرة', 'المطابخ العصرية', 'المباني الموفرة للطاقة']
  },
  {
    id: 'prod-14',
    name: 'شاسيه سيفون دفن ألماني معلق للجدران مع ضغاطة ميكانيكية ذهبية',
    nameEn: 'Geberit Concealed Cistern Frame with Luxury Flush Plate',
    category: 'installation',
    categoryNameAr: 'مستلزمات تركيب الحمامات',
    price: 850,
    originalPrice: 1000,
    isSpecialOffer: false,
    isFeatured: false,
    images: [
      'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'شاسيه حديدي قوي يتحمل وزن حتى 400 كجم لتعليق المراحيض الجدارية، خزان معزول تماماً ضد التكثيف الصوتي والصدمات مع ضغاطة مزدوجة موفرة للمياه.',
    fullSpecs: {
      'التحمل الإنشائي': '400 كجم وزن معتمد',
      'سعة الخزان': 'شطف مزدوج 3 / 6 لتر قابلة للمعايرة',
      'العزل الصوتي': 'تقنية Silent Flush هادئة للغاية',
      'الارتفاع': 'قابل للتعديل من 112 إلى 130 سم حسب تشطيب الأرضية'
    },
    material: 'هيكل حديد مجلفن مع خزان HDPE غير قابل للثقب',
    dimensions: '112 × 50 × 12 سم',
    color: 'أزرق صناعي + ضغاطة ذهب مصقول',
    finish: 'مطلي بمسحوق الإيبوكسي المقاوم للرطوبة',
    brand: 'Geberit Duofix Sigma',
    inStock: true,
    stockCount: 60,
    warranty: '10 سنوات مع توفر قطع الغيار لـ 25 سنة',
    rating: 5.0,
    reviewsCount: 110,
    viewCount: 3500,
    sku: 'SAN-INS-112',
    applications: ['تركيب المراحيض المعلقة', 'الفلل والمباني الحديثة']
  },
  {
    id: 'prod-15',
    name: 'مضخة تقوية مياه ذكية صامتة إنفيرتر مع حساس ضغط رقمي',
    nameEn: 'Smart Inverter Silent Water Booster Pump',
    category: 'residential_plumbing',
    categoryNameAr: 'منتجات السباكة المنزلية',
    price: 1450,
    originalPrice: 1750,
    isSpecialOffer: true,
    offerDiscountPercent: 17,
    isFeatured: true,
    images: [
      'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'مضخة مياه فائقة الهدوء بمستوى صوت أقل من 45 ديسيبل، تحافظ على ضغط مياه ثابت لجميع أدوار الفيلا بفضل محرك الإنفيرتر الموفر للطاقة، مقاومة للصدأ والتآكل.',
    fullSpecs: {
      'القدرة': '0.75 حصان (تخدم حتى 5 حمامات في وقت واحد)',
      'الضغط الأقصى': '4.5 بار ثابت',
      'مستوى الصوت': '43 ديسيبل (أهدأ من همس الحديث)',
      'الحماية': 'حماية من التشغيل الجاف وحماية من ارتفاع الجهد'
    },
    material: 'ستانلس ستيل 304 ونحاس مقاوم للأملاح',
    dimensions: '32 × 22 × 28 سم',
    color: 'رمادي تيتانيوم مع أسود',
    finish: 'مقاوم للظروف الجوية IP55',
    brand: 'Grundfos / أرتيزان بوست',
    inStock: true,
    stockCount: 20,
    warranty: '3 سنوات ضمان استبدال',
    rating: 4.9,
    reviewsCount: 48,
    viewCount: 1980,
    sku: 'SAN-PMP-750',
    applications: ['تقوية مياه الفلل والعمائر', 'أنظمة الشاور المطري']
  },
  {
    id: 'prod-16',
    name: 'جناح الحمام الملكي المتكامل مطلي بالذهب عيار 24 مع كابينة رخام حصرية',
    nameEn: 'Imperial 24K Gold Signature Bathroom Suite',
    category: 'luxury_suites',
    categoryNameAr: 'منتجات الحمامات الفاخرة',
    price: 14800,
    originalPrice: 17500,
    isSpecialOffer: true,
    offerDiscountPercent: 15,
    isFeatured: true,
    isNew: true,
    images: [
      'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=900&q=80'
    ],
    description: 'جناح حمام أسطوري يضم مرحاضاً ذكياً بإطار ذهبي، مغسلة رخام كالاكاتا فاخرة مع خلاط ذهبي شلالي، دش مطري سقف عملاق، إكسسوارات ذهبية متكاملة وبانيو استرخاء قائم بذاته.',
    fullSpecs: {
      'المكونات': 'مرحاض ذكي + مغسلة رخام + خلاطات ذهب عيار 24 + شاور مطري + بانيو ملكي + طقم إكسسوارات كامل 8 قطع',
      'الضمان': 'ضمان ملكي شامل 10 سنوات مع خدمة صيانة VIP دورية مجانية',
      'التوريد': 'يشمل فحص الموقع، التصميم ثلاثي الأبعاد والتركيب بإشراف كبار المهندسين'
    },
    material: 'رخام طبيعي + نحاس مطلي بذهب عيار 24 + بورسلين نانو فاخر',
    dimensions: 'مخصص حسب أبعاد الحمام',
    color: 'أبيض كالاكاتا مع ذهب ملكي عيار 24',
    finish: 'حرفية يدوية مخصصة للقصور',
    brand: 'Artisan Imperial Elite',
    inStock: true,
    stockCount: 3,
    warranty: '10 سنوات صيانة وتلميع دوري VIP',
    rating: 5.0,
    reviewsCount: 14,
    viewCount: 4200,
    sku: 'SAN-ROYAL-001',
    applications: ['قصور الأمراء ورجال الأعمال', 'الأجنحة الرئاسية الفندقية', 'الفلل الملكية']
  }
];

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'تركيب الأدوات الصحية الفاخرة',
    icon: 'Sparkles',
    description: 'تركيب احترافي للأطقم الصحية، المراحيض المعلقة، المغاسل الرخامية والجاكوزي بأعلى معايير الدقة الهندسية.',
    features: ['طاقم فني معتمد', 'استخدام موازين ليزر دقيقة', 'حماية الرخام والأرضيات أثناء العمل', 'اختبار الضغط والعزل قبل التسليم'],
    timeEstimate: 'خلال 24-48 ساعة من الحجز',
    warranty: 'ضمان سنة كاملة على أعمال التركيب'
  },
  {
    id: 'srv-2',
    title: 'تركيب وصيانة المراحيض والأنظمة الذكية',
    icon: 'Shield',
    description: 'تثبيت شاسيهات الدفن المعلقة Geberit وربط المراحيض الإلكترونية الذكية مع التوصيلات الكهربائية والسباكة بأمان تام.',
    features: ['برمجة أنظمة التحكم والحساسات', 'ضبط معدلات تدفق الشطف الاقتصادي', 'عزل صوتي متطور لخزانات السيفون'],
    timeEstimate: '2 - 4 ساعات للوحدة',
    warranty: 'ضمان عامين على التثبيت'
  },
  {
    id: 'srv-3',
    title: 'تركيب المغاسل والخلاطات الديكورية',
    icon: 'Droplet',
    description: 'تجميع وتثبيت مغاسل الرخام الطبيعي وخلاطات الشلال والخلاطات المخفية داخل الجدران دون أي تشويه للبلاط.',
    features: ['تركيب سيفونات Click-Clack مانعة للروائح', 'تثبيت خلاطات الدفن PVD بعناية لمنع الخدوش', 'عزل سيليكون ألماني مضاد للبكتيريا'],
    timeEstimate: 'نفس اليوم',
    warranty: 'ضمان شامل لمنع التسريب'
  },
  {
    id: 'srv-4',
    title: 'تأسيس وصيانة شبكات السباكة الحديثة',
    icon: 'Zap',
    description: 'تنفيذ شبكات التغذية والصرف للفلل والمشاريع السكنية بمواسير PPR المعزولة واختبارها تحت ضغط 20 بار.',
    features: ['مخططات سباكة معتمدة', 'لحام حراري إلكتروني بمعايير DIN', 'فصل شبكات التغذية الحارة والباردة بحرفية'],
    timeEstimate: 'حسب مساحة المشروع',
    warranty: 'ضمان 25 سنة على شبكة التأسيس'
  },
  {
    id: 'srv-5',
    title: 'كشف تسريبات المياه إلكترونياً بدون تكسير',
    icon: 'Search',
    description: 'استخدام أحدث أجهزة الموجات فوق الصوتية والكاميرات الحرارية لتحديد موقع التسريب بدقة مليمترية وإصلاحه فوراً.',
    features: ['توفير تكاليف التكسير العشوائي', 'تقرير هندسي معتمد لشركات التأمين والمياه', 'إصلاح فوري بقطع أصلية'],
    timeEstimate: 'فحص فوري خلال ساعة',
    warranty: 'تقرير وضمان سلامة العزل'
  },
  {
    id: 'srv-6',
    title: 'تجهيز وتجديد الحمامات بالكامل (Turnkey)',
    icon: 'Layout',
    description: 'تحويل الحمام القديم إلى واحة استرخاء فندقية متكاملة تشمل السباكة، العزل، الرخام، الكبائن، والإنارة المخفية.',
    features: ['تصميم 3D قبل التنفيذ', 'إشراف هندسي يومي', 'تسليم مفتاح في وقت قياسي وبأعلى تشطيب'],
    timeEstimate: '7 - 14 يوم عمل',
    warranty: 'ضمان 5 سنوات على الحمام بالكامل'
  },
  {
    id: 'srv-7',
    title: 'توريد مستلزمات المشاريع والعمائر والفلل',
    icon: 'Truck',
    description: 'توريد مباشر بكميات جملة ومشاريع للأدوات الصحية، المواسير، الخلاطات والمحابس بأفضل الأسعار التنافسية وبشهادات اعتماد.',
    features: ['أسعار خاصة للمقاولين والمهندسين', 'توصيل سريع لموقع المشروع', 'توفر شهادات الجودة والمطابقة SASO / ISO'],
    timeEstimate: 'جدول توريد منتظم حسب مراحل البناء',
    warranty: 'ضمان المصنع المعتمد'
  },
  {
    id: 'srv-8',
    title: 'استشارات وتجهيزات السباكة المعمارية',
    icon: 'FileText',
    description: 'تقديم استشارات فنية لاختيار أنظمة الضغط، أقطار المواسير، وتوزيع نقاط التغذية والصرف لتفادي المشاكل المستقبلية.',
    features: ['حساب الأحمال الهيدروليكية', 'اقتراح أفضل العلامات التجارية حسب الميزانية', 'دعم فني مستمر طوال فترة البناء'],
    timeEstimate: 'جلسات استشارية فورية',
    warranty: 'استشارات معتمدة من خبراء الشُعبة'
  }
];

export const INITIAL_GALLERY: GalleryProject[] = [
  {
    id: 'gal-1',
    title: 'تجهيز حمام ماستر فيلا ملكية في حي النخيل',
    category: 'حمامات فاخرة',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=80',
    location: 'الرياض',
    description: 'تنفيذ كامل لحمام ماستر مع رخام كالاكاتا، خلاطات ذهب عيار 24، شاور مطري سقف 60 سم وبانيو استرخاء فري ستاندينج.',
    clientType: 'فيلا خاصة',
    year: '2025'
  },
  {
    id: 'gal-2',
    title: 'مشروع أجنحة فندق الروضة بلازا (48 جناح فندقي)',
    category: 'مشاريع تجارية',
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=1000&q=80',
    location: 'جدة',
    description: 'توريد وتركيب أطقم صحية معلقة، كبائن شاور سيكوريت 10 مم، وأنظمة صرف خطية مقاومة للتسريب بنسبة 100%.',
    clientType: 'فندق فاخر',
    year: '2024'
  },
  {
    id: 'gal-3',
    title: 'تأسيس شبكة سباكة متطورة لبرج سكني 14 طابق',
    category: 'أعمال سباكة',
    image: 'https://images.unsplash.com/photo-1542013936693-884638332954?auto=format&fit=crop&w=1000&q=80',
    location: 'الدمام',
    description: 'تنفيذ صواعد مياه PPR ثلاثية الطبقات مدعمة بالفايبر جلاس ومضخات إنفيرتر ذكية مع محابس زاوية إيطالية معتمدة.',
    clientType: 'برج سكني',
    year: '2025'
  },
  {
    id: 'gal-4',
    title: 'تجهيز مغاسل ضيوف حجر طبيعي مع مرايا LED تفصيلية',
    category: 'مغاسل',
    image: 'https://images.unsplash.com/photo-1595846519845-68e298c2edd8?auto=format&fit=crop&w=1000&q=80',
    location: 'الخبر',
    description: 'تصميم وتركيب مغاسل ساقطة من حجر الترافرتين مع خلاطات جدارية دفن بلون أسود مطفي وإضاءة مخفية محيطية.',
    clientType: 'فيلا خاصة',
    year: '2025'
  }
];

export const INITIAL_BRANDS: BrandPartner[] = [
  {
    id: 'br-1',
    name: 'GROHE',
    country: 'ألمانيا',
    logo: 'GROHE Pure Freude an Wasser',
    specialty: 'الخلاطات الفاخرة وأنظمة الشاور الحراري',
    featured: true
  },
  {
    id: 'br-2',
    name: 'GEBERIT',
    country: 'سويسرا',
    logo: 'GEBERIT Know-How Installed',
    specialty: 'شاسيهات السيفون المعلقة وأنظمة الصرف المخفية',
    featured: true
  },
  {
    id: 'br-3',
    name: 'DURAVIT',
    country: 'ألمانيا',
    logo: 'DURAVIT Living Bathrooms',
    specialty: 'السيراميك الصحي وتصاميم فيليب ستارك العالمية',
    featured: true
  },
  {
    id: 'br-4',
    name: 'HANSGROHE',
    country: 'ألمانيا',
    logo: 'HANSGROHE Raindance & Axor',
    specialty: 'أنظمة الاستحمام المطرية وتكنولوجيا توفير المياه',
    featured: true
  },
  {
    id: 'br-5',
    name: 'TOTO',
    country: 'اليابان',
    logo: 'TOTO Washlet & Neorest',
    specialty: 'المراحيض الذكية وتكنولوجيا النانو سيراميك',
    featured: true
  },
  {
    id: 'br-6',
    name: 'KOHLER',
    country: 'الولايات المتحدة',
    logo: 'KOHLER Bold Look',
    specialty: 'أحواض الاستحمام الفاخرة والتجهيزات الملكية',
    featured: true
  },
  {
    id: 'br-7',
    name: 'ROCA',
    country: 'إسبانيا',
    logo: 'ROCA Sanitario',
    specialty: 'أطقم الحمامات العصرية والمغاسل الديكورية',
    featured: true
  },
  {
    id: 'br-8',
    name: 'AQUATHERM',
    country: 'ألمانيا',
    logo: 'AQUATHERM Piping Systems',
    specialty: 'مواسير PPR الفايبر جلاس لشبكات المياه المضغوطة',
    featured: true
  }
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'ما أنواع الأدوات الصحية والسباكة المتوفرة في شُعبة حرفي؟',
    answer: 'نوفر تشكيلة شاملة تغطي كل ما يحتاجه الحمام وشبكة السباكة: المراحيض الذكية والمعلقة، المغاسل الرخامية والسيراميك، خلاطات الذهب والكروم، أنظمة الدش المطري، كبائن الزجاج، مواسير الـ PPR المعتمدة، الوصلات والمحابس الإيطالية، سخانات المياه الفورية، ومضخات التقوية الذكية.',
    category: 'منتجات'
  },
  {
    id: 'faq-2',
    question: 'هل تتوفر لديكم خدمات التوريد مع التركيب وضمان العمل؟',
    answer: 'نعم بكل تأكيد! نمتلك طاقماً فنياً وهندسياً معتمداً ومتخصصاً في تركيب كافة الأدوات الصحية، شاسيهات الدفن، تمديد شبكات المواسير، وعزل الحمامات مع تقديم شهادات ضمان معتمدة تصل حتى 10 سنوات على التركيب و50 سنة على المواسير.',
    category: 'تركيب وصيانة'
  },
  {
    id: 'faq-3',
    question: 'هل يمكن طلب تجهيز حمام كامل (تسليم مفتاح) أو باقات متكاملة؟',
    answer: 'نعم، نقدم خدمة تجهيز وتجديد الحمامات بالكامل (Turnkey)، بدءاً من معاينة الموقع وتقديم التصور ثلاثي الأبعاد، وحتى توريد كافة المواد وتركيب السيراميك والسباكة والأطقم الفاخرة تحت إشراف هندسي متكامل.',
    category: 'عروض ومشاريع'
  },
  {
    id: 'faq-4',
    question: 'هل تقدمون أسعاراً خاصة وعروضاً لمشاريع الفلل والعمائر والمقاولين؟',
    answer: 'نعم، لدينا قسم مخصص للمشاريع والمقاولات يوفر عروض أسعار تفضيلية بكميات الجملة مع إمكانية التوريد على دفعات ومطابقة المواصفات الفنية المعتمدة للمشاريع السكنية والتجارية.',
    category: 'عروض ومشاريع'
  },
  {
    id: 'faq-5',
    question: 'هل يمكن طلب منتج بمواصفات خاصة أو قياسات غير متوفرة في الموقع؟',
    answer: 'بالتأكيد! يمكنك التواصل معنا عبر نموذج "طلب عرض سعر" أو صفحة التواصل وتحديد المواصفات أو إرفاق جدول الكميات، وسيقوم فريق المبيعات بتوفير طلبك الخاص بأعلى سرعة وجودة.',
    category: 'عام'
  }
];

export const INITIAL_SUDANESE_SCRIPTS: SudaneseAdScript[] = [
  {
    id: 'sud-1',
    title: 'الإعلان الرئيسي الحماسي: «شُعبة حرفي للأدوات الصحية.. شغل معلمين!»',
    hook: 'يا زول يا أصيل.. بتشطب في بيتك ولا بتجدد حمامك؟',
    fullScript: 'يا زول يا أصيل! بتشطب في بيتك ولا بتجدد في حمامك؟ ما تشيل هم ولا تضيع قروشك! مع «شُعبة حرفي الأدوات الصحية».. الشغل بكون شغل معلمين أصلي ومية المية! عندنا أرقى المغاسل الرخامية، خلاطات ذهبية بتسحر العين، مراحيض ذكية مريحة، وأمتن مواسير ومحابس إيطالية بتعيش معاك العمر كلو بدون تسريب ولا وجع راس! جودة مضمونة، تركيب احترافي، وتغطية لكل مدن الخرطوم وجميع ولايات السودان! اتصل هسة أو راسلنا واتساب على: 012 370 6484 وعيش الفخامة والراحة الحقيقية في بيتك!',
    targetCategory: 'حمامات كاملة وسباكة حديثة',
    tone: 'حماسي جداً',
    durationSeconds: 30
  },
  {
    id: 'sud-2',
    title: 'إعلان السباكة والتأسيس: «ما تخلي السباكة تغلبك.. التأسيس الصح بدوم دايماً»',
    hook: 'المواسير ضربت؟ الخلاطات بتسرب؟ الحل السريع والنهائي هنا!',
    fullScript: 'اسمع الكلام يا حبيبنا! السباكة لو ما اتأسست صاح من البداية بتعمل ليك حفرة ومصاريف ما ليها آخر! عشان كدة «شُعبة حرفي الأدوات الصحية» وفرت ليك مواسير PPR حرارية أصلية ومحابس ما بتخرب بالسنين، مع تركيب وضمان معتمد كلو تحت إيد أمهر الحرفيين في كل مدن الخرطوم والولايات! ريح بالك وخلي بيتك في أمان.. اتصل بنا أو راسلنا واتساب وموبايل على: 012 370 6484 واستلم حمامك جاهز ومسبوك على الفرازة!',
    targetCategory: 'مواسير السباكة والمحابس وأدوات التأسيس',
    tone: 'شعبي تجاري',
    durationSeconds: 28
  },
  {
    id: 'sud-3',
    title: 'إعلان عروض الخلاطات والدش الفندقي: «حمامك حيبقى زي أرقى الفنادق!»',
    hook: 'عايز شاور مطري ينسيك تعب اليوم كلو؟ اسمع العرض دا!',
    fullScript: 'يا سلام على الروقان والراحة! حول حمامك لواحة فندقية 5 نجوم مع عروض «شُعبة حرفي الأدوات الصحية» الحصرية! شاورات مطرية سقفية، خلاطات شلال ذهبية فخمة، وإكسسوارات بتلمع لمعان الملوك! تخفيضات نارية وضمان استبدال فوري! العرض لفترة محدودة، ما تفوت الفرصة واطلب عرض سعرك هسة عبر واتساب وموبايل: 012 370 6484 نصلك وين ما كنت في كل مدن الخرطوم وكافة ولايات السودان!',
    targetCategory: 'خلاطات ودشوش وإكسسوارات',
    tone: 'عرض خاص عاجل',
    durationSeconds: 25
  }
];
