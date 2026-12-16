import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { COPY, HERO_SLIDES, type Language } from '../../data/elamesData';

interface HeroProps {
  language: Language;
  onExploreProducts: () => void;
  onViewProjects: () => void;
  onScrollDown: () => void;
}

function splitHeroHeadline(text: string): [string, string] {
  const periodIdx = text.indexOf('.');
  if (periodIdx !== -1 && periodIdx < text.length - 1) {
    return [text.slice(0, periodIdx + 1), text.slice(periodIdx + 1).trim()];
  }
  const commaIdx = text.indexOf(',');
  if (commaIdx !== -1 && commaIdx < text.length - 1) {
    return [text.slice(0, commaIdx + 1), text.slice(commaIdx + 1).trim()];
  }
  return [text, ''];
}

export function Option1Hero({
  language,
  onExploreProducts,
  onViewProjects,
  onScrollDown,
}: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const [part1, part2] = splitHeroHeadline(currentSlide.title[language]);

  return (
    <section
      id="top"
      aria-label={language === 'ar' ? 'المقدمة الرئيسية' : 'Hero showcase'}
      className="relative h-[90svh] min-h-[560px] sm:min-h-[620px] max-h-[880px] w-full overflow-hidden bg-[#18241E] text-[#FAF8F5]"
    >
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.id}
          aria-hidden={index !== activeIndex}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
            index === activeIndex ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt[language]}
            className="h-full w-full object-cover object-center"
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#18241E]/92 via-[#18241E]/38 to-[#18241E]/55" />

      <div className="relative z-10 h-full max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-12 flex flex-col justify-end pb-8 sm:pb-12 pt-24 sm:pt-28">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-[#B69267] font-medium">
            <span className="block h-px w-8 bg-[#B69267]" aria-hidden="true" />
            <span>{currentSlide.eyebrow[language]}</span>
          </div>

          <h1 className="mt-4 text-[clamp(2.5rem,5.2vw,4.5rem)] font-light tracking-[-0.025em] leading-[1.05] text-[#FAF8F5] text-balance">
            {part1}{' '}
            {part2 && (
              <span className="font-serif italic font-normal text-[#FAF8F5]">
                {part2}
              </span>
            )}
          </h1>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#FAF8F5]/82 leading-relaxed font-light">
            {currentSlide.caption[language]}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreProducts}
              className="px-7 py-3.5 bg-[#B69267] text-[#1A1E1C] text-[11px] font-medium uppercase tracking-[0.18em] rounded-none hover:bg-[#c5a176] transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.cta.exploreProducts[language]}
            </button>

            <button
              type="button"
              onClick={onViewProjects}
              className="px-7 py-3.5 bg-transparent border border-[#FAF8F5]/55 text-[#FAF8F5] text-[11px] font-normal uppercase tracking-[0.18em] rounded-none hover:bg-[#FAF8F5] hover:text-[#25372F] transition-colors whitespace-nowrap shrink-0"
            >
              {COPY.cta.viewProjects[language]}
            </button>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 pt-5 border-t border-[#FAF8F5]/15 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev + HERO_SLIDES.length - 1) % HERO_SLIDES.length,
                )
              }
              aria-label={language === 'ar' ? 'الشريحة السابقة' : 'Previous slide'}
              className="h-9 w-9 grid place-items-center text-[#FAF8F5]/80 hover:text-[#B69267] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
            </button>

            <div className="flex items-center gap-1.5 sm:gap-2">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  aria-pressed={activeIndex === idx}
                  className="relative h-8 w-6 sm:w-10 flex items-center justify-center"
                >
                  <span
                    className={`block h-px w-full bg-[#FAF8F5] transition-opacity duration-300 ${
                      activeIndex === idx ? 'opacity-100' : 'opacity-35'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
              aria-label={language === 'ar' ? 'الشريحة التالية' : 'Next slide'}
              className="h-9 w-9 grid place-items-center text-[#FAF8F5]/80 hover:text-[#B69267] transition-colors"
            >
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              className="h-9 w-9 grid place-items-center text-[#FAF8F5]/70 hover:text-[#B69267] transition-colors"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>

            <span className="hidden md:inline-block ms-3 text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5]/55 tabular-nums">
              EST. 1973
            </span>
          </div>

          <button
            type="button"
            onClick={onScrollDown}
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#FAF8F5]/70 hover:text-[#B69267] transition-colors"
          >
            <span>{language === 'ar' ? 'تصفح' : 'Scroll'}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
