import { useEffect } from 'react';
import { ArrowRight, ClipboardList, X } from 'lucide-react';
import { useShop } from '../context/ShopContext';
import { CATALOG_PRODUCTS } from '../data/elamesCatalog';
import { COPY, type Language, type ProductCategory } from '../data/elamesData';

export type DrawerSection = 'projects' | 'bcon' | 'news' | 'career' | 'about' | null;

interface DetailDrawerProps {
  language: Language;
  category: ProductCategory | null;
  section: DrawerSection;
  onClose: () => void;
  onRequestConsultation: (subject?: string) => void;
}

const SECTION_DETAILS: Record<
  Exclude<DrawerSection, null>,
  {
    eyebrow: Record<Language, string>;
    title: Record<Language, string>;
    body: Record<Language, string>;
    image: string;
  }
> = {
  about: {
    eyebrow: { en: 'Since 1973', ar: 'منذ 1973' },
    title: {
      en: 'Half a century of craft in Bahrain.',
      ar: 'نصف قرن من الحرفة في البحرين.',
    },
    body: {
      en: "ELAMES Trading & Contracting Company W.L.L. has supplied finishing materials for high-end projects in Bahrain and Saudi Arabia since 1973. Through our Ma'ameer showroom and head office in Bahrain and East Projects Trading Co. (EPT) in Riyadh, we partner with 100+ international brands across bathrooms, kitchens, closets, surface coverings, lighting, marble, ironmongery, and furniture.",
      ar: 'تزود شركة إيلامس للتجارة والمقاولات ذ.م.م المشاريع الراقية في البحرين والمملكة العربية السعودية بمواد التشطيب منذ عام 1973، عبر معرضها ومكتبها الرئيسي في المعامير بالبحرين وشركة مشاريع الشرق التجارية (EPT) في الرياض، بالشراكة مع أكثر من 100 علامة تجارية عالمية.',
    },
    image: '/assets/elames/showroom-front.png',
  },
  projects: {
    eyebrow: { en: 'Published Portfolio · October 2026', ar: 'المشاريع المنشورة · أكتوبر 2026' },
    title: {
      en: '228 projects across Bahrain & Saudi Arabia.',
      ar: '228 مشروعاً في البحرين والمملكة العربية السعودية.',
    },
    body: {
      en: 'From private residences and hospitality landmarks to commercial towers and public developments, ELAMES supports architects, consultants, and contractors with material supply, in-house marble and kitchen fabrication, and site installation.',
      ar: 'من المساكن الخاصة والفنادق الفاخرة إلى الأبراج التجارية والمشاريع العامة، تدعم إيلامس المهندسين المعماريين والاستشاريين والمقاولين بتوريد المواد وتصنيع الرخام والمطابخ والتركيب في الموقع.',
    },
    image: '/assets/elames/hero-marble.jpg',
  },
  bcon: {
    eyebrow: { en: 'B CON Contracting Co. W.L.L.', ar: 'شركة بي كون للمقاولات ذ.م.م' },
    title: {
      en: 'Installation by BCON',
      ar: 'التركيب بواسطة بي كون',
    },
    body: {
      en: 'BCON, an ELAMES company, provides installation for the materials ELAMES supplies, including marble and stone, tiling, joinery, sanitary ware, ironmongery and lighting, with site supervision from setting out to handover.',
      ar: 'تقدم شركة بي كون، إحدى شركات إيلامس، خدمات التركيب للمواد التي توفرها إيلامس، بما في ذلك الرخام والحجر والبلاط والنجارة والأدوات الصحية والخردوات والإضاءة، مع إشراف في الموقع من التخطيط حتى التسليم.',
    },
    image: '/assets/elames/cat-installation.jpg',
  },
  news: {
    eyebrow: { en: 'ELAMES Updates', ar: 'أخبار إيلامس' },
    title: {
      en: 'Bahrain Showroom & Riyadh Operations',
      ar: 'معرض البحرين وعمليات الرياض',
    },
    body: {
      en: "East Projects Trading Co. (EPT), an ELAMES company in Riyadh, supports specification and supply for projects across the Kingdom of Saudi Arabia, backed by the same product collections and in-house capabilities as our Ma'ameer head office.",
      ar: 'تدعم شركة مشاريع الشرق التجارية (EPT)، إحدى شركات إيلامس في الرياض، المواصفات والتوريد للمشاريع في المملكة العربية السعودية، مدعومة بنفس مجموعات المنتجات والقدرات الداخلية لمكتبنا الرئيسي في المعامير.',
    },
    image: '/assets/elames/showroom-front.png',
  },
  career: {
    eyebrow: { en: 'Careers at ELAMES', ar: 'الوظائف في إيلامس' },
    title: {
      en: 'Join our team in Bahrain & Saudi Arabia.',
      ar: 'انضم إلى فريقنا في البحرين والسعودية.',
    },
    body: {
      en: 'ELAMES has been an established name in Bahrain since 1973. We look for passionate specialists across commercial sales, design, fabrication, and project management. Send your application to career@behzad-group.com or request a consultation.',
      ar: 'تعد إيلامس اسماً راسخاً في البحرين منذ عام 1973. نبحث عن كفاءات شغوفة في المبيعات التجارية والتصميم والإنتاج وإدارة المشاريع. أرسل سيرتك الذاتية إلى career@behzad-group.com.',
    },
    image: '/assets/elames/cat-kitchen.jpg',
  },
};

export function DetailDrawer({
  language,
  category,
  section,
  onClose,
  onRequestConsultation,
}: DetailDrawerProps) {
  const { setQuickViewProduct, addToCart, setCartOpen, formatPrice } = useShop();

  useEffect(() => {
    if (!category && !section) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [category, section, onClose]);

  if (!category && !section) return null;

  const eyebrow = category
    ? COPY.sections.exploreSurfaces[language]
    : SECTION_DETAILS[section!].eyebrow[language];
  const title = category
    ? category.title[language]
    : SECTION_DETAILS[section!].title[language];
  const body = category
    ? category.description[language]
    : SECTION_DETAILS[section!].body[language];
  const image = category ? category.image : SECTION_DETAILS[section!].image;

  const matchingProducts = category
    ? CATALOG_PRODUCTS.filter((p) => p.category === category.slug)
    : [];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#18241E]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-[#FAF8F5] text-[#1A1E1C] h-full overflow-y-auto border-s border-[#E0DBD1] p-6 sm:p-10 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={language === 'ar' ? 'إغلاق' : 'Close'}
          className="self-end h-10 w-10 grid place-items-center text-[#5D6460] hover:text-[#25372F] transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mt-4 aspect-[16/10] w-full overflow-hidden bg-[#EAE5DC] shrink-0">
          <img src={image} alt={title} className="h-full w-full object-cover" />
        </div>

        <div className="mt-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#755838] font-medium">
          <span className="block h-px w-8 bg-[#B69267]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>

        <h2
          id="detail-drawer-title"
          className="mt-4 text-3xl font-light tracking-[-0.02em] text-[#25372F]"
        >
          {title}
        </h2>

        <p className="mt-5 text-[15px] leading-[1.75] text-[#5D6460] font-light">
          {body}
        </p>

        {matchingProducts.length > 0 && (
          <div className="mt-8 pt-6 border-t border-[#E0DBD1]">
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#755838] font-medium mb-4">
              {language === 'ar' ? 'المنتجات المتوفرة للطلب' : 'Shop This Collection'}
            </div>

            <div className="space-y-3">
              {matchingProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-[#E0DBD1] p-3 flex items-center gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      setQuickViewProduct(product);
                    }}
                    className="h-16 w-16 bg-[#EAE5DC] overflow-hidden shrink-0"
                  >
                    <img
                      src={product.image}
                      alt={product.name[language]}
                      className="h-full w-full object-cover"
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        setQuickViewProduct(product);
                      }}
                      className="text-start text-sm font-medium text-[#25372F] hover:text-[#755838] line-clamp-1"
                    >
                      {product.name[language]}
                    </button>
                    <div className="text-[11px] text-[#5D6460] mt-0.5">
                      {product.brand} ·{' '}
                      <span className="text-[#25372F] font-medium tabular-nums">
                        {formatPrice(product.priceBHD, language)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product, product.finishes.en[0], 1);
                      onClose();
                      setCartOpen(true);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#25372F] text-[#FAF8F5] text-[10px] uppercase tracking-[0.14em] hover:bg-[#18241E] transition-colors shrink-0"
                  >
                    <ClipboardList className="h-3 w-3" />
                    <span>{language === 'ar' ? 'أضف للعرض' : 'Add to Quote'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto pt-8 border-t border-[#E0DBD1]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestConsultation(title);
            }}
            className="w-full inline-flex items-center justify-center gap-3 bg-[#25372F] text-[#FAF8F5] px-7 py-4 text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors"
          >
            <span>{COPY.cta.requestConsultation[language]}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>
        </div>
      </div>
    </div>
  );
}
