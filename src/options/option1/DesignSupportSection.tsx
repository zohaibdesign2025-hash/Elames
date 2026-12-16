import { ArrowRight } from 'lucide-react';
import { COPY, type Language } from '../../data/elamesData';

interface DesignSupportSectionProps {
  language: Language;
  onWorkWithDesigner: () => void;
}

export function Option1DesignSupportSection({
  language,
  onWorkWithDesigner,
}: DesignSupportSectionProps) {
  return (
    <section
      id="design-support"
      aria-labelledby="opt1-designer-heading"
      className="bg-[#FAF8F5] text-[#1A1E1C] py-20 lg:py-28 border-t border-[#E0DBD1]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-6 overflow-hidden bg-[#EAE5DC] aspect-[16/10]">
            <img
              src="/assets/elames/hero-kitchen.jpg"
              alt={COPY.designSupport.imageAlt[language]}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.02]"
            />
          </div>

          <div className="lg:col-span-6 lg:ps-4">
            <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#755838] font-medium">
              <span className="block h-px w-8 bg-[#B69267]" aria-hidden="true" />
              <span>{COPY.designSupport.eyebrow[language]}</span>
            </div>

            <h2
              id="opt1-designer-heading"
              className="mt-4 text-[clamp(2rem,3.4vw,3.15rem)] font-light tracking-[-0.025em] leading-[1.1] text-[#25372F] text-balance"
            >
              {COPY.designSupport.heading[language]}
            </h2>

            <p className="mt-5 max-w-xl text-[15px] sm:text-base text-[#5D6460] leading-[1.75] font-light">
              {COPY.designSupport.description[language]}
            </p>

            <button
              type="button"
              onClick={onWorkWithDesigner}
              className="mt-8 inline-flex items-center gap-3 bg-[#25372F] text-[#FAF8F5] px-7 py-4 text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors whitespace-nowrap"
            >
              <span>{COPY.cta.workWithDesigner[language]}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
