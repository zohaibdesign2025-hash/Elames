import { COPY, type Language } from '../../data/elamesData';

interface ConsultationCtaSectionProps {
  language: Language;
  onRequestConsultation: () => void;
}

export function Option1ConsultationCtaSection({
  language,
  onRequestConsultation,
}: ConsultationCtaSectionProps) {
  return (
    <section className="bg-[#EFEBE3] text-[#1A1E1C] py-20 lg:py-28 border-t border-[#E0DBD1]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#755838] font-medium">
            <span className="block h-px w-8 bg-[#B69267]" aria-hidden="true" />
            <span>{COPY.beginProject.eyebrow[language]}</span>
          </div>

          <h2 className="mt-5 text-[clamp(2rem,3.5vw,3.25rem)] font-light tracking-[-0.025em] leading-[1.12] text-[#25372F] text-balance">
            {COPY.beginProject.heading[language]}
          </h2>

          <p className="mt-5 max-w-xl mx-auto text-[15px] sm:text-base text-[#5D6460] leading-[1.75] font-light">
            {COPY.beginProject.description[language]}
          </p>

          <button
            type="button"
            onClick={onRequestConsultation}
            className="mt-8 inline-flex items-center justify-center bg-[#25372F] text-[#FAF8F5] px-8 py-4 text-[11px] uppercase tracking-[0.18em] rounded-none hover:bg-[#18241E] transition-colors whitespace-nowrap"
          >
            {COPY.cta.requestConsultation[language]}
          </button>
        </div>
      </div>
    </section>
  );
}
