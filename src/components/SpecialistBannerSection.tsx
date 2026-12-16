import { COPY, type Language } from '../data/elamesData';

interface SpecialistBannerSectionProps {
  language: Language;
  onWorkWithDesigner: () => void;
}

export function SpecialistBannerSection({
  language,
  onWorkWithDesigner,
}: SpecialistBannerSectionProps) {
  return (
    <section
      id="design-support"
      aria-labelledby="specialist-heading"
      className="relative min-h-[360px] lg:min-h-[500px] w-full flex items-center justify-center overflow-hidden bg-[#18241E]"
    >
      <div className="absolute inset-0">
        <img
          src="/assets/elames/hero-kitchen.jpg"
          alt={COPY.designSupport.imageAlt[language]}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center blur-[3px] scale-105"
        />
      </div>

      <div className="absolute inset-0 bg-[#18241E]/55" />

      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16 text-center text-white">
        <div className="text-xs lg:text-sm font-medium uppercase tracking-[0.12em] text-[#B69267] mb-3">
          {COPY.designSupport.eyebrow[language]}
        </div>

        <h2
          id="specialist-heading"
          className="text-2xl lg:text-[2.25rem] font-medium leading-[1.2] text-white mb-3 text-balance"
        >
          {COPY.designSupport.heading[language]}
        </h2>

        <p className="text-xs lg:text-sm font-normal leading-[1.6] text-white/90 max-w-xl mx-auto mb-8">
          {COPY.designSupport.description[language]}
        </p>

        <button
          type="button"
          onClick={onWorkWithDesigner}
          className="px-6 py-3.5 border border-white text-white text-xs font-normal rounded-none bg-transparent hover:bg-white hover:text-[#25372F] transition-colors"
        >
          {COPY.cta.workWithDesigner[language]}
        </button>
      </div>
    </section>
  );
}
