import { ArrowRight } from 'lucide-react';
import { CAPABILITY_STATS, COPY, type Language } from '../../data/elamesData';

interface AboutSectionProps {
  language: Language;
  onOpenAbout: () => void;
}

const SHORT_LABELS: Record<string, Record<Language, string>> = {
  experience: { en: 'Years of experience', ar: 'سنوات من الخبرة' },
  brands: { en: 'International brands', ar: 'ماركات عالمية' },
  portfolio: { en: 'Published portfolio · October 2026', ar: 'المشاريع المنشورة · أكتوبر 2026' },
  markets: { en: 'Bahrain & Saudi Arabia', ar: 'البحرين والمملكة العربية السعودية' },
};

export function Option1AboutSection({ language, onOpenAbout }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="bg-[#FAF8F5] text-[#1A1E1C] py-20 lg:py-28 border-t border-[#E0DBD1]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-[#755838] font-medium">
              <span className="block h-px w-8 bg-[#B69267]" aria-hidden="true" />
              <span>{COPY.about.eyebrow[language]}</span>
            </div>

            <h2 className="mt-5 text-[clamp(2.2rem,3.9vw,3.5rem)] font-light tracking-[-0.025em] leading-[1.08] text-[#25372F] text-balance max-w-xl">
              {COPY.about.heading[language]}
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[15px] sm:text-base text-[#5D6460] leading-[1.75] font-light">
              <strong className="font-medium text-[#25372F]">
                {COPY.about.p1Lead[language]}
              </strong>
              {COPY.about.p1Rest[language]}
            </p>

            <p className="mt-5 text-[15px] sm:text-base text-[#5D6460] leading-[1.75] font-light">
              <strong className="font-medium text-[#25372F]">
                {COPY.about.p2Lead[language]}
              </strong>
              {COPY.about.p2Rest[language]}
            </p>

            <button
              type="button"
              onClick={onOpenAbout}
              className="mt-7 inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] text-[#25372F] border-b border-[#25372F]/30 pb-1.5 hover:border-[#B69267] hover:text-[#755838] transition-colors"
            >
              <span>{language === 'ar' ? 'اقرأ المزيد عن إيلامس' : 'Discover ELAMES'}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>

            <div className="mt-10 pt-8 border-t border-[#E0DBD1] grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-8">
              {CAPABILITY_STATS.map((stat) => (
                <div key={stat.id}>
                  <div className="text-3xl sm:text-[2.25rem] font-light tracking-[-0.02em] text-[#25372F] tabular-nums leading-none">
                    {stat.value}
                  </div>
                  <div className="mt-2.5 text-[10px] uppercase tracking-[0.18em] text-[#5D6460] leading-relaxed">
                    {SHORT_LABELS[stat.id]?.[language] ?? stat.title[language]}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-start-4 lg:col-span-9 overflow-hidden bg-[#EAE5DC] aspect-[16/8]">
            <img
              src="/assets/elames/showroom-front.png"
              alt={COPY.about.imageAlt[language]}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
