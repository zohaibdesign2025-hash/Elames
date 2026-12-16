export type Language = 'en' | 'ar';

export interface HeroSlide {
  id: string;
  image: string;
  alt: Record<Language, string>;
  eyebrow: Record<Language, string>;
  title: Record<Language, string>;
  caption: Record<Language, string>;
}

export interface ProductCategory {
  slug: string;
  title: Record<Language, string>;
  blurb: Record<Language, string>;
  description: Record<Language, string>;
  image: string;
}

export interface FeaturedProject {
  slug: string;
  title: Record<Language, string>;
  meta: Record<Language, string>;
  description: Record<Language, string>;
  image: string;
}

export interface StatItem {
  id: string;
  value: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
}

export interface NavLinkItem {
  id: string;
  label: Record<Language, string>;
  target: 'top' | 'about' | 'products' | 'design-support' | 'contact' | 'bcon' | 'projects' | 'news' | 'career';
}

export interface SocialLinkItem {
  network: 'instagram' | 'facebook' | 'linkedin' | 'tiktok' | 'x' | 'youtube';
  label: string;
  handle: string;
  url: string;
  path: string;
}

export const LOGOS = {
  light: '/assets/elames/elames-logo-dark.png',
  dark: '/assets/elames/elames-logo.png',
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'marble',
    image: '/assets/elames/hero-marble.jpg',
    alt: {
      en: 'Polished marble surfaces',
      ar: 'أسطح الرخام المصقولة',
    },
    eyebrow: {
      en: 'Marble',
      ar: 'الرخام',
    },
    title: {
      en: 'Natural stone. Considered finishes.',
      ar: 'حجر طبيعي. تشطيبات مدروسة.',
    },
    caption: {
      en: 'Natural stone selection and in-house fabrication, with installation support from BCON.',
      ar: 'اختيار الحجر الطبيعي وتصنيعه في مرافقنا، مع دعم التركيب من بي كون.',
    },
  },
  {
    id: 'bathrooms',
    image: '/assets/elames/hero-bathroom.jpg',
    alt: {
      en: 'Bathroom design with sanitary ware and stone finishes',
      ar: 'تصميم حمام مع الأدوات الصحية وتشطيبات الحجر',
    },
    eyebrow: {
      en: 'Bathrooms',
      ar: 'الحمامات',
    },
    title: {
      en: 'Crafted spaces. Timeless materials.',
      ar: 'مساحات متقنة. مواد خالدة.',
    },
    caption: {
      en: 'Premium finishing materials for Bahrain and Saudi Arabia since 1973.',
      ar: 'مواد تشطيب ممتازة للبحرين والمملكة العربية السعودية منذ عام 1973.',
    },
  },
  {
    id: 'kitchens',
    image: '/assets/elames/hero-kitchen.jpg',
    alt: {
      en: 'Contemporary kitchen design',
      ar: 'تصميم مطبخ معاصر',
    },
    eyebrow: {
      en: 'Kitchens',
      ar: 'المطابخ',
    },
    title: {
      en: 'European design, tailored to your home.',
      ar: 'تصميم أوروبي، مصمم لمنزلك.',
    },
    caption: {
      en: 'International kitchen collections alongside local manufacturing in Bahrain.',
      ar: 'مجموعات المطابخ العالمية إلى جانب التصنيع المحلي في البحرين.',
    },
  },
];

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: { en: 'Home', ar: 'الرئيسية' }, target: 'top' },
  { id: 'about', label: { en: 'About', ar: 'نبذة عنا' }, target: 'about' },
  { id: 'products', label: { en: 'Products & Services', ar: 'المنتجات والخدمات' }, target: 'products' },
  { id: 'projects', label: { en: 'Projects', ar: 'المشاريع' }, target: 'projects' },
  { id: 'bcon', label: { en: 'BCON', ar: 'بي كون' }, target: 'bcon' },
  { id: 'news', label: { en: 'News', ar: 'الأخبار' }, target: 'news' },
  { id: 'career', label: { en: 'Career', ar: 'الوظائف' }, target: 'career' },
  { id: 'contact', label: { en: 'Contact', ar: 'اتصل بنا' }, target: 'contact' },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    slug: 'bathrooms',
    title: { en: 'Bathroom', ar: 'الحمامات' },
    blurb: {
      en: 'Sanitary ware, brassware, and complete bathroom solutions.',
      ar: 'الأدوات الصحية والنحاسية وحلول الحمامات الكاملة.',
    },
    description: {
      en: 'From freestanding tubs to architectural brassware, our bathroom collections bring spa-grade comfort and timeless design to private and hospitality projects.',
      ar: 'من أحواض الاستحمام المستقلة إلى الخلاطات المعمارية، تضفي مجموعات الحمامات لدينا راحة استثنائية وتصميماً خالداً للمشاريع السكنية والفندقية.',
    },
    image: '/assets/elames/cat-bathroom.jpg',
  },
  {
    slug: 'kitchens',
    title: { en: 'Kitchen', ar: 'المطابخ' },
    blurb: {
      en: 'International kitchen collections and local manufacturing.',
      ar: 'تشكيلات مطابخ عالمية وتصنيع محلي.',
    },
    description: {
      en: 'Kitchens manufactured in the ELAMES factory in Bahrain, alongside SieMatic and Progetto collections, with premium finishes, integrated appliances and bespoke configurations.',
      ar: 'مطابخ مصنعة في مصنع إيلامس في البحرين، إلى جانب مجموعات سيماتيك وبروجيتو، بتشطيبات فاخرة وأجهزة مدمجة وتكوينات مخصصة.',
    },
    image: '/assets/elames/cat-kitchen.jpg',
  },
  {
    slug: 'marble',
    title: { en: 'Marble', ar: 'الرخام' },
    blurb: {
      en: 'Natural stone, fabricated in-house.',
      ar: 'حجر طبيعي مصنع داخلياً.',
    },
    description: {
      en: 'Natural stone selected for demanding projects, with cutting and polishing in our in-house facility and installation support from BCON.',
      ar: 'حجر طبيعي مختار للمشاريع الراقية، مع القص والتلميع في منشأتنا الداخلية ودعم التركيب من شركة بي كون.',
    },
    image: '/assets/elames/cat-marble.jpg',
  },
  {
    slug: 'closet-cabinet',
    title: { en: 'Closet & Cabinet', ar: 'الخزائن ووحدات التخزين' },
    blurb: {
      en: 'Walk-in wardrobes and custom cabinetry.',
      ar: 'خزائن ملابس وخزائن مخصصة.',
    },
    description: {
      en: 'Wardrobes and cabinetry manufactured in the ELAMES factory in Bahrain, with tailored configurations in veneers, glass and brushed metals.',
      ar: 'يتم تصنيع خزانات الملابس والخزائن في مصنع إيلامس في البحرين، بتكوينات مخصصة من القشرة الخشبية والزجاج والمعادن المصقولة.',
    },
    image: '/assets/elames/cat-closet.jpg',
  },
  {
    slug: 'surface-covering',
    title: { en: 'Surface Covering', ar: 'تكسية الأسطح' },
    blurb: {
      en: 'Porcelain, ceramic, vinyl, laminate and carpet.',
      ar: 'البورسلين والسيراميك والفينيل والصفائح والسجاد.',
    },
    description: {
      en: 'A complete library of floor and wall finishes, from large-format porcelain slabs to designer vinyl and acoustic carpets.',
      ar: 'مكتبة متكاملة من تشطيبات الأرضيات والجدران، من ألواح البورسلين كبيرة الحجم إلى الفينيل المصمم والسجاد الصوتي.',
    },
    image: '/assets/elames/cat-surfaces.jpg',
  },
  {
    slug: 'lighting',
    title: { en: 'Lighting', ar: 'الإضاءة' },
    blurb: {
      en: 'Architectural and decorative lighting.',
      ar: 'الإضاءة المعمارية والزخرفية.',
    },
    description: {
      en: 'Decorative chandeliers, architectural downlights and custom lighting design from leading European and Asian manufacturers.',
      ar: 'ثريات زخرفية وإضاءة معمارية وتصاميم إضاءة مخصصة من كبرى الشركات المصنعة الأوروبية والآسيوية.',
    },
    image: '/assets/elames/cat-lighting.jpg',
  },
  {
    slug: 'ironmongery',
    title: { en: 'Ironmongery', ar: 'الخردوات المعمارية' },
    blurb: {
      en: 'Architectural hardware and door fittings.',
      ar: 'الأجهزة المعمارية وتجهيزات الأبواب.',
    },
    description: {
      en: 'Premium door handles, locks, hinges and accessories in finishes that complement every architectural language.',
      ar: 'مقابض أبواب وأقفال ومفصلات وإكسسوارات فاخرة بتشطيبات تتناغم مع كل لغة معمارية.',
    },
    image: '/assets/elames/cat-ironmongery.jpg',
  },
  {
    slug: 'furniture',
    title: { en: 'Furniture', ar: 'الأثاث' },
    blurb: {
      en: 'Designer indoor and outdoor furniture.',
      ar: 'أثاث مصمم للمساحات الداخلية والخارجية.',
    },
    description: {
      en: 'Carefully curated furniture collections for residences, hotels and offices, from heritage Italian houses to contemporary studios.',
      ar: 'مجموعات أثاث منتقاة بعناية للمساكن والفنادق والمكاتب، من دور التصميم الإيطالية العريقة إلى الاستوديوهات المعاصرة.',
    },
    image: '/assets/elames/cat-furniture.jpg',
  },
  {
    slug: 'installation',
    title: { en: 'Installation by BCON', ar: 'التركيب بواسطة بي كون' },
    blurb: {
      en: 'Fixing, finishing and site supervision by BCON.',
      ar: 'أعمال التثبيت والتشطيب والإشراف على الموقع من قبل شركة بي كون.',
    },
    description: {
      en: 'BCON, an ELAMES company, provides installation for the materials ELAMES supplies, including marble and stone, tiling, joinery, sanitary ware, ironmongery and lighting, with site supervision from setting out to handover.',
      ar: 'تقدم شركة بي كون، إحدى شركات إيلامس، خدمات التركيب للمواد التي توفرها إيلامس، بما في ذلك الرخام والحجر والبلاط والنجارة والأدوات الصحية والخردوات والإضاءة، مع إشراف هندسي متكامل في الموقع حتى التسليم.',
    },
    image: '/assets/elames/cat-installation.jpg',
  },
];

export const PARTNER_BRANDS = [
  { name: 'SALVATORI', style: 'tracking-[0.22em] font-medium' },
  { name: 'kreoo', style: 'tracking-[0.04em] font-light text-2xl' },
  { name: 'antoniolupi', style: 'tracking-[-0.02em] font-medium' },
  { name: 'SieMatic', style: 'tracking-[0.06em] font-medium' },
  { name: 'FLORIM', style: 'tracking-[0.26em] font-semibold' },
  { name: 'VitrA', style: 'tracking-[0.04em] font-semibold' },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: 'marriott-residence-inn-juffair-bahrain',
    title: {
      en: 'Marriott Residence Inn',
      ar: 'ماريوت ريزيدنس إن، الجفير',
    },
    meta: {
      en: 'Hospitality, Juffair, Bahrain',
      ar: 'الضيافة، الجفير، البحرين',
    },
    description: {
      en: 'Hospitality finishing supply and execution in Juffair, Bahrain.',
      ar: 'توريد وتنفيذ مواد التشطيب الفندقية في الجفير، البحرين.',
    },
    image: '/assets/elames/proj-marriott.jpg',
  },
  {
    slug: 'mandarin-oriental-ksa',
    title: {
      en: 'Mandarin Oriental',
      ar: 'ماندارين أورينتال',
    },
    meta: {
      en: 'Hospitality, Saudi Arabia',
      ar: 'الضيافة، المملكة العربية السعودية',
    },
    description: {
      en: 'Luxury hospitality material specification and supply in the Kingdom of Saudi Arabia.',
      ar: 'مواصفات وتوريد مواد التشطيب للضيافة الفاخرة في المملكة العربية السعودية.',
    },
    image: '/assets/elames/proj-mandarin.jpg',
  },
  {
    slug: 'kimpton-hotel-kafd-riyadh-ksa',
    title: {
      en: 'Kimpton Hotel, KAFD',
      ar: 'فندق كيمبتون، مركز الملك عبدالله المالي',
    },
    meta: {
      en: 'Hospitality, Riyadh, Saudi Arabia',
      ar: 'الضيافة، الرياض، المملكة العربية السعودية',
    },
    description: {
      en: 'Supplied sanitary ware, outdoor furniture, and indoor seating in Riyadh, K.S.A.',
      ar: 'توريد الأدوات الصحية والأثاث الخارجي والأرائك الداخلية في الرياض، المملكة العربية السعودية.',
    },
    image: '/assets/elames/proj-kimpton.jpg',
  },
  {
    slug: 'rosewood-amaala-ksa',
    title: {
      en: 'Rosewood Amaala',
      ar: 'روزوود أمالا',
    },
    meta: {
      en: 'Hospitality, Red Sea, Saudi Arabia',
      ar: 'الضيافة، البحر الأحمر، المملكة العربية السعودية',
    },
    description: {
      en: 'Supplied bathroom sanitary ware and architectural accessories for Rosewood Amaala, K.S.A.',
      ar: 'توريد الأدوات الصحية والإكسسوارات المعمارية لمنتجع روزوود أمالا، المملكة العربية السعودية.',
    },
    image: '/assets/elames/proj-rosewood.jpg',
  },
];

export const CAPABILITY_STATS: StatItem[] = [
  {
    id: 'experience',
    value: '50+',
    title: { en: '50+ Years of Experience', ar: 'أكثر من 50 عاماً من الخبرة' },
    description: {
      en: 'Supplying finishing materials for private villas, hotels, and commercial developments since 1973.',
      ar: 'توريد مواد التشطيب للفلل الخاصة والفنادق والمشاريع التجارية منذ عام 1973.',
    },
  },
  {
    id: 'brands',
    value: '100+',
    title: { en: '100+ International Brands', ar: 'أكثر من 100 علامة عالمية' },
    description: {
      en: 'Over 50 years of partnerships across bathrooms, kitchens, tiles, marble, lighting, and ironmongery.',
      ar: 'شراكات تمتد لأكثر من 50 عاماً في الحمامات والمطابخ والبلاط والرخام والإضاءة والخردوات.',
    },
  },
  {
    id: 'portfolio',
    value: '228',
    title: { en: '228 Published Portfolio', ar: '228 مشروعاً منشوراً' },
    description: {
      en: 'Published portfolio as of October 2026 across Bahrain, Saudi Arabia, and regional landmarks.',
      ar: 'أعمال منشورة حتى أكتوبر 2026 في البحرين والمملكة العربية السعودية والمنطقة.',
    },
  },
  {
    id: 'markets',
    value: '2',
    title: { en: 'Bahrain & Saudi Arabia', ar: 'البحرين والسعودية' },
    description: {
      en: "One of Bahrain's largest showrooms in Ma'ameer, an office in Riyadh, and installation by BCON.",
      ar: 'أحد أكبر المعارض في المعامير بالبحرين ومكتب في الرياض مع التركيب عبر شركة بي كون.',
    },
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    network: 'instagram',
    label: 'Instagram',
    handle: '@elamesbh',
    url: 'https://www.instagram.com/elamesbh/',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z',
  },
  {
    network: 'facebook',
    label: 'Facebook',
    handle: 'ELAMES.STORE',
    url: 'https://www.facebook.com/ELAMES.STORE/',
    path: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  },
  {
    network: 'linkedin',
    label: 'LinkedIn',
    handle: 'elamesbh',
    url: 'https://bh.linkedin.com/company/elamesbh',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    network: 'tiktok',
    label: 'TikTok',
    handle: '@elamesbh',
    url: 'https://www.tiktok.com/@elamesbh',
    path: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
  },
  {
    network: 'x',
    label: 'X',
    handle: '@Elames_bh',
    url: 'https://x.com/Elames_bh',
    path: 'M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z',
  },
  {
    network: 'youtube',
    label: 'YouTube',
    handle: '@elames4800',
    url: 'https://www.youtube.com/@elames4800/videos',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
];

export const COPY = {
  announcement: {
    text: {
      en: 'Premium finishing materials for Bahrain & Saudi Arabia since 1973.',
      ar: 'مواد تشطيب متميزة للبحرين والمملكة العربية السعودية منذ عام 1973.',
    },
    link: { en: 'Explore Products', ar: 'اكتشف المنتجات' },
  },
  cta: {
    exploreProducts: { en: 'Explore Products', ar: 'اكتشف المنتجات' },
    viewProjects: { en: 'View Projects', ar: 'عرض المشاريع' },
    browseAll: { en: 'Browse All', ar: 'تصفح الكل' },
    viewAllProjects: { en: 'View All Projects', ar: 'عرض جميع المشاريع' },
    visitShowroom: { en: 'Visit Our Showroom', ar: 'قم بزيارة معرضنا' },
    discoverCollection: { en: 'Discover all 9 collections', ar: 'اكتشف جميع المجموعات' },
    workWithDesigner: { en: 'Work with a designer', ar: 'تعاون مع أحد مصممينا' },
    requestConsultation: { en: 'Request a Consultation', ar: 'طلب استشارة' },
  },
  sections: {
    exploreSurfaces: { en: 'Products & Services', ar: 'المنتجات والخدمات' },
    curatedBrands: { en: '100+ International Brands', ar: 'أكثر من 100 علامة تجارية عالمية' },
    featuredProjects: { en: 'Published Portfolio · October 2026', ar: 'المشاريع المنشورة · أكتوبر 2026' },
  },
  about: {
    eyebrow: { en: 'Since 1973', ar: 'منذ 1973' },
    heading: {
      en: 'Half a century of craft in Bahrain.',
      ar: 'نصف قرن من الحرفة في البحرين.',
    },
    p1Lead: { en: 'ELAMES', ar: 'إيلامس' },
    p1Rest: {
      en: ' has supplied finishing materials for high-end projects in Bahrain and Saudi Arabia since 1973, from private villas to hotels and commercial developments.',
      ar: ' تزود المشاريع الراقية في البحرين والمملكة العربية السعودية بمواد التشطيب منذ عام 1973، من الفلل الخاصة إلى الفنادق والمشاريع التجارية.',
    },
    p2Lead: { en: 'Premium products', ar: 'منتجات متميزة' },
    p2Rest: {
      en: " including bathrooms, kitchens, tiles, marble, flooring, ironmongery, and ceiling systems. With over 50 years of partnerships with 100+ international brands, we serve clients through a dedicated sales team, one of Bahrain's largest showrooms in Ma'ameer and an office in Riyadh.",
      ar: ' تشمل الحمامات والمطابخ والبلاط والرخام والأرضيات والخردوات المعمارية وأنظمة الأسقف. مع أكثر من 50 عاماً من الشراكات مع أكثر من 100 علامة تجارية عالمية، نخدم عملاءنا من خلال فريق مبيعات متخصص وأحد أكبر المعارض في المعامير بالبحرين ومكتب في الرياض.',
    },
    imageAlt: {
      en: "ELAMES showroom building in Ma'ameer, Bahrain",
      ar: 'مبنى صالة عرض إيلامس في المعامير، البحرين',
    },
  },
  feature: {
    eyebrow: { en: 'Products & Services', ar: 'المنتجات والخدمات' },
    heading: {
      en: 'One destination for everything.',
      ar: 'وجهة واحدة لكل شيء.',
    },
    description: {
      en: 'Curated finishing materials for every surface, room, and detail of a project.',
      ar: 'مواد تشطيب منسقة لكل سطح وغرفة وتفاصيل المشروع.',
    },
  },
  designSupport: {
    eyebrow: { en: 'Design support', ar: 'دعم التصميم' },
    heading: { en: 'Work with a designer', ar: 'تعاون مع أحد مصممينا' },
    description: {
      en: 'Bring your ideas to ELAMES. Our in-house team supports your project with material selection, specification and design guidance.',
      ar: 'أحضر أفكارك إلى إيلامس. يدعم فريقنا الداخلي مشروعك من خلال اختيار المواد والمواصفات وإرشادات التصميم.',
    },
    imageAlt: {
      en: 'Contemporary kitchen with natural finishes and carefully coordinated materials',
      ar: 'مطبخ معاصر بتشطيبات طبيعية ومواد متناسقة بعناية',
    },
  },
  beginProject: {
    eyebrow: { en: 'Begin a project', ar: 'ابدأ مشروعاً' },
    heading: {
      en: "Visit our Ma'ameer showroom, or let us come to you.",
      ar: 'تفضل بزيارة معرض المعامير أو دعنا نأتي إليك.',
    },
    description: {
      en: 'Our sales team supports architects, designers and developers with specifications and estimation, with installation by BCON in Bahrain.',
      ar: 'يدعم فريق المبيعات لدينا المهندسين المعماريين والمصممين والمطورين بالمواصفات والتقديرات، مع التركيب بواسطة بي كون في البحرين.',
    },
  },
  footer: {
    stayInTouch: { en: 'STAY IN TOUCH', ar: 'ابق على تواصل' },
    summary: {
      en: "ELAMES supplies premium finishing materials for Bahrain and Saudi Arabia's most demanding projects, with installation by BCON in Bahrain.",
      ar: 'توفر إيلامس مواد تشطيب متميزة للمشاريع الأكثر تطلباً في البحرين والمملكة العربية السعودية، مع قيام شركة بي كون بالتركيب في البحرين.',
    },
    emailPlaceholder: { en: 'Email', ar: 'البريد الإلكتروني' },
    subscribed: {
      en: 'Thank you. Your email has been registered for ELAMES updates.',
      ar: 'شكراً لك. تم تسجيل بريدك الإلكتروني لتحديثات إيلامس.',
    },
    productsTitle: { en: 'PRODUCTS', ar: 'المنتجات' },
    companyTitle: { en: 'EXPLORE', ar: 'استكشف' },
    visitTitle: { en: 'VISIT US', ar: 'قم بزيارتنا' },
    exploreLinks: [
      { label: { en: 'About Us', ar: 'نبذة عنا' }, target: 'about' as const },
      { label: { en: 'Products & Services', ar: 'المنتجات والخدمات' }, target: 'products' as const },
      { label: { en: 'Projects', ar: 'المشاريع' }, target: 'projects' as const },
      { label: { en: 'BCON', ar: 'بي كون' }, target: 'bcon' as const },
      { label: { en: 'News', ar: 'الأخبار' }, target: 'news' as const },
      { label: { en: 'Career', ar: 'الوظائف' }, target: 'career' as const },
      { label: { en: 'Contact', ar: 'اتصل بنا' }, target: 'contact' as const },
    ],
    bahrainAddress: {
      en: "ELAMES TRADING & CONTRACTING COMPANY W.L.L., Showroom & Head Office, Building 21, Road 3501, Block 635, Ma'ameer, Kingdom of Bahrain",
      ar: 'شركة إيلامس للتجارة والمقاولات ذ.م.م، المعرض والمكتب الرئيسي، مبنى 21، طريق 3501، مجمع 635، المعامير، مملكة البحرين',
    },
    bahrainPhones: '+973 1770 1166 / +973 1770 3336',
    customerService: {
      en: 'Customer Service: +973 3914 1166',
      ar: 'خدمة العملاء: 1166 3914 973+',
    },
    ksaAddress: {
      en: 'East Projects Trading Co. (EPT), an ELAMES company. Office No. 12, Third Floor, Building No. 4146, Abdullah Ibn Saud Ibn Abdulaziz Branch Road, Al Shohada District (RFDA4146), Riyadh, K.S.A.',
      ar: 'شركة مشاريع الشرق التجارية (EPT)، إحدى شركات إيلامس. مكتب رقم 12، الدور الثالث، مبنى رقم 4146، طريق عبد الله بن سعود بن عبد العزيز الفرعي، حي الشهداء (RFDA4146)، الرياض، المملكة العربية السعودية',
    },
    ksaPhones: '+966 53 822 2599 / +966 53 799 9656',
    email: 'sales@behzad-group.com',
    hours: {
      en: 'Bahrain: Saturday – Thursday · 8:00 AM – 7:00 PM · Friday · Closed',
      ar: 'البحرين: السبت – الخميس · 8:00 صباحاً – 7:00 مساءً · الجمعة · مغلق',
    },
    legal: {
      en: '© 2026 ELAMES. ELAMES TRADING & CONTRACTING COMPANY W.L.L · CR 1628-1 (Bahrain) · East Projects Trading Co. (EPT) · Unified national number 7006075555 (Saudi Arabia).',
      ar: '© 2026 إيلامس. شركة إيلامس للتجارة والمقاولات ذ.م.م · سجل تجاري 1628-1 (البحرين) · شركة مشاريع الشرق التجارية (EPT) · الرقم الوطني الموحد 7006075555 (المملكة العربية السعودية).',
    },
    group: {
      en: 'PART OF THE BEHZAD GROUP',
      ar: 'جزء من مجموعة بهزاد',
    },
  },
};
