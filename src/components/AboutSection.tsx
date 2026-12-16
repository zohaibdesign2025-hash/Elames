import { COPY, type Language } from '../data/elamesData';

interface AboutSectionProps {
  language: Language;
  onVisitShowroom: () => void;
}

export function AboutSection({ language, onVisitShowroom }: AboutSectionProps) {
  return (
    <section id="about" className="bg-white pb-12 lg:pb-20">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="max-w-[610px] mx-auto lg:mx-0 text-center lg:text-start">
            <div className="text-xs lg:text-sm font-medium uppercase tracking-[-0.01em] text-[#755838] mb-3">
              {COPY.about.eyebrow[language]}
            </div>

            <h2 className="text-2xl lg:text-[2.25rem] font-medium leading-[1.2] text-[#25372F] mb-4 text-balance">
              {COPY.about.heading[language]}
            </h2>

            <div className="space-y-5 text-xs lg:text-sm leading-[1.7] text-[#5D6460] mb-8">
              <p>
                <strong className="font-medium text-[#25372F]">
                  {COPY.about.p1Lead[language]}
                </strong>
                {COPY.about.p1Rest[language]}
              </p>

              <p>
                <strong className="font-medium text-[#25372F]">
                  {COPY.about.p2Lead[language]}
                </strong>
                {COPY.about.p2Rest[language]}
              </p>
            </div>

            <button
              type="button"
              onClick={onVisitShowroom}
              className="px-10 py-4 text-xs font-medium text-[#25372F] bg-transparent border-2 border-[#25372F] rounded-none hover:bg-[#25372F] hover:text-white transition-colors"
            >
              {COPY.cta.visitShowroom[language]}
            </button>
          </div>

          <div className="w-full h-[280px] sm:h-[380px] lg:h-[560px] overflow-hidden bg-[#EFEBE3] rounded-none">
            <img
              src="/assets/elames/showroom-front.png"
              alt={COPY.about.imageAlt[language]}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
