import { ArrowRight } from 'lucide-react';
import { COPY, PRODUCT_CATEGORIES, type Language, type ProductCategory } from '../../data/elamesData';

interface CategoriesSectionProps {
  language: Language;
  onSelectCategory: (category: ProductCategory) => void;
  onViewAllProducts: () => void;
}

export function Option1CategoriesSection({
  language,
  onSelectCategory,
  onViewAllProducts,
}: CategoriesSectionProps) {
  return (
    <section
      id="products"
      className="bg-[#EFEBE3]/55 text-[#1A1E1C] py-20 lg:py-28 border-t border-[#E0DBD1]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E0DBD1]">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#755838] font-medium">
              <span className="block h-px w-8 bg-[#B69267]" aria-hidden="true" />
              <span>{COPY.feature.eyebrow[language]}</span>
            </div>

            <h2 className="mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-light tracking-[-0.025em] leading-[1.1] text-[#25372F] text-balance">
              {COPY.feature.heading[language]}
            </h2>

            <p className="mt-3 text-[15px] text-[#5D6460] font-light leading-relaxed">
              {COPY.feature.description[language]}
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllProducts}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#25372F] hover:text-[#755838] transition-colors whitespace-nowrap shrink-0 self-start md:self-end"
          >
            <span>{language === 'ar' ? 'جميع المنتجات' : 'All Products'}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {PRODUCT_CATEGORIES.map((category) => (
            <article key={category.slug} className="group flex flex-col">
              <button
                type="button"
                onClick={() => onSelectCategory(category)}
                className="text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B69267]"
              >
                <div className="aspect-[4/4.2] w-full overflow-hidden bg-[#EAE5DC]">
                  <img
                    src={category.image}
                    alt={category.title[language]}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="pt-4">
                  <h3 className="text-[18px] font-normal tracking-[-0.01em] text-[#25372F] group-hover:text-[#755838] transition-colors">
                    {category.title[language]}
                  </h3>

                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#5D6460] font-light">
                    {category.blurb[language]}
                  </p>

                  <span className="mt-3.5 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#755838] group-hover:text-[#25372F] transition-colors">
                    <span>{language === 'ar' ? 'اكتشف' : 'Discover'}</span>
                    <ArrowRight className="h-3 w-3 rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
