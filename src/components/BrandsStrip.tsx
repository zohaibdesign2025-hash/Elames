import { COPY, PARTNER_BRANDS, type Language } from '../data/elamesData';

interface BrandsStripProps {
  language: Language;
}

export function BrandsStrip({ language }: BrandsStripProps) {
  return (
    <section className="py-8 lg:py-10 bg-white">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <h2 className="text-center text-xs lg:text-sm font-medium uppercase tracking-[0.06em] text-[#5D6460] mb-8">
          {COPY.sections.curatedBrands[language]}
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center justify-items-center py-2">
          {PARTNER_BRANDS.map((brand) => (
            <div
              key={brand.name}
              className={`text-lg sm:text-xl text-[#25372F]/65 hover:text-[#25372F] transition-colors select-none text-center ${brand.style}`}
            >
              {brand.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
