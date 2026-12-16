import { Award, Building2, Globe, Handshake } from 'lucide-react';
import { CAPABILITY_STATS, COPY, type Language } from '../data/elamesData';

interface NextProjectSectionProps {
  language: Language;
  onRequestConsultation: () => void;
}

const STAT_ICONS = [Award, Handshake, Building2, Globe] as const;

export function NextProjectSection({
  language,
  onRequestConsultation,
}: NextProjectSectionProps) {
  return (
    <section className="bg-[#EFEBE3] py-14 lg:py-16">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left column matching Marble Trend */}
          <div className="lg:col-span-5 text-center lg:text-start">
            <h2 className="text-2xl lg:text-[2.25rem] font-medium leading-[1.2] text-[#25372F] mb-6 text-balance">
              {COPY.beginProject.heading[language]}
            </h2>

            <button
              type="button"
              onClick={onRequestConsultation}
              className="px-5 py-3.5 bg-[#25372F] text-[#FAF8F5] text-xs font-normal rounded-none hover:bg-[#18241E] transition-all duration-200 hover:-translate-y-0.5"
            >
              {COPY.cta.requestConsultation[language]}
            </button>
          </div>

          {/* Right 2x2 white cards matching Marble Trend */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {CAPABILITY_STATS.map((stat, idx) => {
              const Icon = STAT_ICONS[idx % STAT_ICONS.length];
              return (
                <div
                  key={stat.id}
                  className="bg-white p-5 min-h-[185px] flex flex-col justify-between gap-4 rounded-none"
                >
                  <div className="self-end text-[#25372F]">
                    <Icon className="h-9 w-9 text-[#755838]" strokeWidth={1.25} />
                  </div>

                  <div>
                    <h3 className="text-sm lg:text-base font-medium tracking-[0.02em] text-[#25372F] mb-1.5 tabular-nums">
                      {stat.title[language]}
                    </h3>
                    <p className="text-xs lg:text-sm font-normal leading-relaxed text-[#5D6460]">
                      {stat.description[language]}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
