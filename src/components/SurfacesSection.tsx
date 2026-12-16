import { useState } from 'react';
import { COPY, PRODUCT_CATEGORIES, type Language, type ProductCategory } from '../data/elamesData';

interface SurfacesSectionProps {
  language: Language;
  onSelectCategory: (category: ProductCategory) => void;
}

export function SurfacesSection({ language, onSelectCategory }: SurfacesSectionProps) {
  const [showAll, setShowAll] = useState(false);
  const visibleCategories = showAll
    ? PRODUCT_CATEGORIES
    : PRODUCT_CATEGORIES.slice(0, 3);

  return (
    <section id="products" className="mb-16 lg:mb-20">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Header bar matching Marble Trend explore-surfaces */}
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-xs lg:text-sm font-medium uppercase tracking-[0.06em] text-[#25372F]">
            {COPY.sections.exploreSurfaces[language]}
          </h2>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="text-xs font-medium text-[#25372F] pb-1 border-b border-[#25372F] hover:opacity-70 transition-opacity whitespace-nowrap"
          >
            {showAll
              ? language === 'ar'
                ? 'عرض أقل'
                : 'Show Less'
              : COPY.cta.browseAll[language]}
          </button>
        </div>

        {/* 3-column square overlay cards matching Marble Trend */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleCategories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onSelectCategory(category)}
              className="group relative aspect-square w-full overflow-hidden bg-[#EFEBE3] text-start rounded-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25372F]"
            >
              <img
                src={category.image}
                alt={category.title[language]}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/60" />

              <div className="absolute inset-x-6 lg:inset-x-8 bottom-6 lg:bottom-8 text-white">
                <h3 className="text-lg lg:text-2xl font-medium leading-tight">
                  {category.title[language]}
                </h3>
                <p className="mt-1.5 text-xs lg:text-sm font-normal text-white/90 leading-snug">
                  {category.blurb[language]}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
