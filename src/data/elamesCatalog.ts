import type { Language } from './elamesData';

export type CategorySlug =
  | 'bathrooms'
  | 'kitchens'
  | 'closet-cabinet'
  | 'surface-covering'
  | 'lighting'
  | 'marble'
  | 'ironmongery'
  | 'furniture';

export interface CatalogProduct {
  id: string;
  sku: string;
  category: CategorySlug;
  brand: string;
  origin: Record<Language, string>;
  name: Record<Language, string>;
  subtitle: Record<Language, string>;
  description: Record<Language, string>;
  priceBHD: number;
  unit: Record<Language, string>;
  finishes: Record<Language, string[]>;
  dimensions: string;
  inStock: boolean;
  image: string;
}

export const CATALOG_TABS: Array<{ id: 'all' | CategorySlug; label: Record<Language, string> }> = [
  { id: 'all', label: { en: 'All', ar: 'الكل' } },
  { id: 'marble', label: { en: 'Marble', ar: 'الرخام' } },
  { id: 'bathrooms', label: { en: 'Bathroom', ar: 'الحمامات' } },
  { id: 'kitchens', label: { en: 'Kitchen', ar: 'المطابخ' } },
  { id: 'closet-cabinet', label: { en: 'Closet & Cabinet', ar: 'الخزائن' } },
  { id: 'surface-covering', label: { en: 'Surface Covering', ar: 'تكسية الأسطح' } },
  { id: 'lighting', label: { en: 'Lighting', ar: 'الإضاءة' } },
  { id: 'ironmongery', label: { en: 'Ironmongery', ar: 'الخردوات' } },
  { id: 'furniture', label: { en: 'Furniture', ar: 'الأثاث' } },
];

export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: 'salvatori-calacatta-slab',
    sku: 'ELM-MRB-101',
    category: 'marble',
    brand: 'Salvatori',
    origin: { en: 'Natural Stone · Italy', ar: 'حجر طبيعي · إيطاليا' },
    name: { en: 'Calacatta Architectural Slab', ar: 'لوح رخام كالاكاتا المعماري' },
    subtitle: { en: 'Salvatori · Honed / Polished', ar: 'سلفاتوري · مصقول / مطفي' },
    description: {
      en: 'Book-matched natural Italian marble slabs selected and precision-cut in the ELAMES Ma’ameer fabrication facility, with optional BCON site installation.',
      ar: 'ألواح رخام إيطالي طبيعي متناظر العروق يتم قصها وصقلها بدقة في منشأة إيلامس بالمعامير مع خيار التركيب عبر بي كون.',
    },
    priceBHD: 185,
    unit: { en: 'per m²', ar: 'للمتر المربع' },
    finishes: {
      en: ['Honed Matte', 'Book-Matched Polished', 'Brushed Texture'],
      ar: ['مطفي ناعم', 'مصقول متناظر', 'ملمس مصقول خفيف'],
    },
    dimensions: '2800 × 1600 × 20 mm',
    inStock: true,
    image: '/assets/elames/cat-marble.jpg',
  },
  {
    id: 'kreoo-freestanding-basin',
    sku: 'ELM-BTH-204',
    category: 'bathrooms',
    brand: 'Kreoo',
    origin: { en: 'Sanitary Ware · Italy', ar: 'أدوات صحية · إيطاليا' },
    name: { en: 'Monolithic Stone Bath & Brassware', ar: 'حوض استحمام وخلاطات معمارية' },
    subtitle: { en: 'Kreoo · White Marble & Brass', ar: 'كريو · رخام أبيض ونحاس' },
    description: {
      en: 'Sculpted architectural soaking tub paired with brushed brass floor-standing mixer from our luxury European bathroom collection.',
      ar: 'حوض استحمام معماري منحوت مع خلاط أرضي من النحاس المصقول من مجموعات الحمامات الأوروبية الفاخرة.',
    },
    priceBHD: 1450,
    unit: { en: 'per set', ar: 'للطقم' },
    finishes: {
      en: ['Brushed Brass', 'Matte Black', 'Brushed Nickel'],
      ar: ['نحاس مصقول', 'أسود مطفي', 'نيكل مصقول'],
    },
    dimensions: '1700 × 800 × 560 mm',
    inStock: true,
    image: '/assets/elames/cat-bathroom.jpg',
  },
  {
    id: 'siematic-island-kitchen',
    sku: 'ELM-KTC-302',
    category: 'kitchens',
    brand: 'SieMatic',
    origin: { en: 'Kitchen Systems · Germany', ar: 'أنظمة مطابخ · ألمانيا' },
    name: { en: 'SieMatic Architectural Kitchen Module', ar: 'وحدة مطبخ سيماتيك المعمارية' },
    subtitle: { en: 'SieMatic · Walnut & Vein Stone', ar: 'سيماتيك · خشب الجوز والرخام' },
    description: {
      en: 'Bespoke European kitchen island configuration combining natural stone waterfall worktops, precision joinery, and integrated Wolf/Sub-Zero appliance readiness.',
      ar: 'جزيرة مطبخ أوروبية مخصصة تجمع بين أسطح الحجر الطبيعي والنجارة الدقيقة وجاهزية أجهزة وولف وسب زيرو المدمجة.',
    },
    priceBHD: 3850,
    unit: { en: 'starting module', ar: 'للوحدة الأساسية' },
    finishes: {
      en: ['Smoked Walnut / Calacatta', 'Matte Graphite / Quartz', 'Warm Oak / Travertine'],
      ar: ['جوز مدخن / كالاكاتا', 'جرافيت مطفي / كوارتز', 'بلوط دافئ / ترافرتين'],
    },
    dimensions: '3200 × 1100 × 900 mm',
    inStock: true,
    image: '/assets/elames/cat-kitchen.jpg',
  },
  {
    id: 'elames-walkin-wardrobe',
    sku: 'ELM-CLS-401',
    category: 'closet-cabinet',
    brand: 'ELAMES Joinery',
    origin: { en: 'Manufactured in Bahrain', ar: 'صنع في البحرين' },
    name: { en: 'Bespoke Walk-In Wardrobe System', ar: 'نظام خزائن ملابس مخصص' },
    subtitle: { en: 'ELAMES Factory · Smoked Glass & Veneer', ar: 'مصنع إيلامس · زجاج مدخن وقشرة خشبية' },
    description: {
      en: 'Custom-built wardrobe and dressing island crafted in the ELAMES Bahrain factory with bronze-tinted glass, integrated LED channels, and soft-close hardware.',
      ar: 'خزائن ملابس مخصصة مصنعة في مصنع إيلامس بالبحرين بزجاج برونزي مدخن وإضاءة LED مدمجة ومفصلات إغلاق هادئ.',
    },
    priceBHD: 1620,
    unit: { en: 'per linear bay', ar: 'للمتر الطولي' },
    finishes: {
      en: ['Dark Oak & Bronze Glass', 'Warm Ash & Champagne Trim', 'Matte Taupe Lacquer'],
      ar: ['بلوط داكن وزجاج برونزي', 'رماد دافئ وإطار شامبين', 'طلاء رمادي مطفي'],
    },
    dimensions: '2400 × 600 × 2700 mm',
    inStock: true,
    image: '/assets/elames/cat-closet.jpg',
  },
  {
    id: 'florim-large-porcelain',
    sku: 'ELM-SRF-508',
    category: 'surface-covering',
    brand: 'Florim',
    origin: { en: 'Porcelain Slabs · Italy', ar: 'ألواح بورسلين · إيطاليا' },
    name: { en: 'Florim Architectural Porcelain Slab', ar: 'لوح بورسلين فلوريم المعماري' },
    subtitle: { en: 'Florim · Stone-Look Porcelain', ar: 'فلوريم · بورسلين بمظهر الحجر' },
    description: {
      en: 'Rectified large-format Italian porcelain slabs engineered for continuous residential floors, hotel lobbies, and wet-area wall cladding.',
      ar: 'ألواح بورسلين إيطالية كبيرة الحجم مقطوعة بالليزر للأرضيات المتصلة وردهات الفنادق وتكسية الجدران.',
    },
    priceBHD: 42,
    unit: { en: 'per m²', ar: 'للمتر المربع' },
    finishes: {
      en: ['Natural Matte', 'Silk Satin', 'Grip Outdoor R11'],
      ar: ['مطفي طبيعي', 'ساتان حريري', 'خارجي مانع للانزلاق'],
    },
    dimensions: '1200 × 2400 × 9 mm',
    inStock: true,
    image: '/assets/elames/cat-surfaces.jpg',
  },
  {
    id: 'slamp-amber-pendant',
    sku: 'ELM-LGT-603',
    category: 'lighting',
    brand: 'Slamp',
    origin: { en: 'Decorative Lighting · Italy', ar: 'إضاءة زخرفية · إيطاليا' },
    name: { en: 'Sculpted Glass Cluster Pendant', ar: 'ثريا زجاجية معمارية متعددة' },
    subtitle: { en: 'Slamp · Smoked Amber Glass', ar: 'سلامب · زجاج عنبري مدخن' },
    description: {
      en: 'Hand-blown architectural pendant trio delivering warm 2700K ambient illumination for double-height living areas, dining rooms, and hospitality suites.',
      ar: 'ثريا زجاجية منفوخة يدوياً تمنح إضاءة دافئة 2700 كلفن لغرف المعيشة والطعام والأجنحة الفندقية.',
    },
    priceBHD: 390,
    unit: { en: 'per cluster', ar: 'للطقم' },
    finishes: {
      en: ['Smoked Amber', 'Clear Ribbed Glass', 'Bronze Metallic'],
      ar: ['عنبري مدخن', 'زجاج شفاف مضلع', 'برونزي معدني'],
    },
    dimensions: 'Ø 480 × H 1400 mm',
    inStock: true,
    image: '/assets/elames/cat-lighting.jpg',
  },
  {
    id: 'euroart-architectural-handle',
    sku: 'ELM-IRN-705',
    category: 'ironmongery',
    brand: 'Euroart',
    origin: { en: 'Architectural Hardware · UK', ar: 'خردوات معمارية · المملكة المتحدة' },
    name: { en: 'Euroart Architectural Lever & Pull Set', ar: 'مقبض باب معماري من يوروأرت' },
    subtitle: { en: 'Euroart · Antique Bronze', ar: 'يوروأرت · برونز عتيق' },
    description: {
      en: 'Heavy-duty solid brass architectural door pull and concealed hinge hardware certified for luxury residential doors and commercial fire-rated assemblies.',
      ar: 'مقابض أبواب معمارية من النحاس الصلب ومفصلات مخفية معتمدة للأبواب السكنية الفاخرة والمشاريع التجارية.',
    },
    priceBHD: 95,
    unit: { en: 'per door set', ar: 'لطقم الباب' },
    finishes: {
      en: ['Antique Bronze', 'Satin Brass', 'PVD Matte Black'],
      ar: ['برونز عتيق', 'نحاس ساتان', 'أسود مطفي'],
    },
    dimensions: '600 mm Pull / Grade 316',
    inStock: true,
    image: '/assets/elames/cat-ironmongery.jpg',
  },
  {
    id: 'talenti-curved-sofa',
    sku: 'ELM-FRN-802',
    category: 'furniture',
    brand: 'Talenti Home',
    origin: { en: 'Designer Furniture · Italy', ar: 'أثاث مصمم · إيطاليا' },
    name: { en: 'Curved Bouclé Architectural Sofa', ar: 'أريكة بوكليه معمارية منحنية' },
    subtitle: { en: 'Talenti · Ivory Bouclé & Travertine', ar: 'تالينتي · بوكليه عاجي وترافرتين' },
    description: {
      en: 'Low-profile Italian lounge seating upholstered in performance architectural bouclé, engineered for private residences and executive hospitality lounges.',
      ar: 'أريكة إيطالية منخفضة الارتفاع منجدة بقماش البوكليه عالي التحمل للمساكن الراقية وصالات الضيافة.',
    },
    priceBHD: 2150,
    unit: { en: 'per piece', ar: 'للقطعة' },
    finishes: {
      en: ['Warm Ivory Bouclé', 'Sand Linen', 'Charcoal Wool'],
      ar: ['بوكليه عاجي دافئ', 'كتان رملي', 'صوف فحمي'],
    },
    dimensions: '2950 × 1050 × 740 mm',
    inStock: true,
    image: '/assets/elames/cat-furniture.jpg',
  },
  {
    id: 'vitra-architectural-vanity',
    sku: 'ELM-BTH-212',
    category: 'bathrooms',
    brand: 'VitrA',
    origin: { en: 'Bathrooms · Europe', ar: 'الحمامات · أوروبا' },
    name: { en: 'VitrA Wall-Hung Sanitary & Vanity Suite', ar: 'طقم حمام وخزانة جدارية من فيترا' },
    subtitle: { en: 'VitrA · Matte Ceramic & Oak', ar: 'فيترا · سيراميك مطفي وبلوط' },
    description: {
      en: 'Complete concealed-cistern WC, countertop basin, and moisture-resistant architectural vanity specified for villas and boutique hotels.',
      ar: 'مرحاض معلق متكامل مع حوض وخزانة مقاومة للرطوبة مصممة للفلل والفنادق البوتيك.',
    },
    priceBHD: 680,
    unit: { en: 'per suite', ar: 'للجناح' },
    finishes: {
      en: ['Matte White / Natural Oak', 'Taupe Ceramic / Walnut'],
      ar: ['أبيض مطفي / بلوط طبيعي', 'سيراميك رمادي / جوز'],
    },
    dimensions: '1200 × 500 × 550 mm',
    inStock: true,
    image: '/assets/elames/hero-bathroom.jpg',
  },
  {
    id: 'antoniolupi-stone-slab-wall',
    sku: 'ELM-MRB-109',
    category: 'marble',
    brand: 'antoniolupi',
    origin: { en: 'Marble Feature · Italy', ar: 'واجهة رخام · إيطاليا' },
    name: { en: 'Vein-Matched Feature Marble Cladding', ar: 'تكسية جدارية من الرخام المتناظر' },
    subtitle: { en: 'antoniolupi · Custom Cut', ar: 'أنطونيو لوبي · قص مخصص' },
    description: {
      en: 'Full-height feature marble cladding fabricated in-house at ELAMES Ma’ameer with chamfered edges and dry-fix anchoring support.',
      ar: 'تكسية جدارية كاملة الارتفاع من الرخام الطبيعي تُصنّع في مصنع إيلامس بالمعامير مع دعم التثبيت الميكانيكي.',
    },
    priceBHD: 240,
    unit: { en: 'per m²', ar: 'للمتر المربع' },
    finishes: {
      en: ['Polished Book-Match', 'Fluted Architectural Cut'],
      ar: ['مصقول متناظر', 'مقطع معماري مضلع'],
    },
    dimensions: 'Custom to Site Drawing',
    inStock: true,
    image: '/assets/elames/hero-marble.jpg',
  },
];
