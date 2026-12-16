import { useEffect, useState } from 'react';
import { COPY, HERO_SLIDES, type Language } from '../data/elamesData';

interface HeroProps {
  language: Language;
  onExploreProducts: () => void;
}

export function Hero({ language, onExploreProducts }: HeroProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      id="top"
      aria-label={language === 'ar' ? 'المقدمة الرئيسية' : 'Hero showcase'}
      className="relative h-[74svh] min-h-[500px] max-h-[760px] w-full overflow-hidden bg-[#18241E] mb-14 lg:mb-20"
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

      {/* Subtle gradient matching Marble Trend */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#18241E]/40 via-[#18241E]/30 to-[#18241E]/65" />

      {/* Bottom-left content matching Marble Trend block-hero-slider */}
      <div className="relative z-10 h-full max-w-[1360px] mx-auto px-5 sm:px-6 lg:px-10 flex flex-col justify-end pb-16 lg:pb-20">
        <div className="max-w-2xl text-white">
          <h1 className="text-[2rem] lg:text-[3rem] font-medium leading-[1.08] tracking-[-0.01em] text-balance">
            {currentSlide.title[language]}
          </h1>

          <p className="mt-3 text-sm lg:text-base font-normal leading-relaxed text-white/90">
            {currentSlide.caption[language]}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <button
              type="button"
              onClick={onExploreProducts}
              className="px-5 py-3.5 border border-white text-white text-xs font-normal rounded-none bg-transparent hover:bg-white/25 transition-colors whitespace-nowrap"
            >
              {COPY.cta.exploreProducts[language]}
            </button>
          </div>
        </div>

        {/* Slide selector bars bottom-right */}
        <div className="absolute bottom-6 end-6 lg:end-10 flex items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Slide ${idx + 1}`}
              aria-pressed={activeIndex === idx}
              className="py-2 px-1"
            >
              <span
                className={`block h-0.5 w-7 bg-white transition-opacity duration-300 ${
                  activeIndex === idx ? 'opacity-100' : 'opacity-40 hover:opacity-75'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
