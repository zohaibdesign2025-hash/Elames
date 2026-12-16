import { useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  COPY,
  LOGOS,
  PRODUCT_CATEGORIES,
  SOCIAL_LINKS,
  type Language,
  type NavLinkItem,
  type ProductCategory,
} from '../../data/elamesData';

interface Option3FooterProps {
  language: Language;
  onNavigate: (target: NavLinkItem['target']) => void;
  onSelectCategory: (category: ProductCategory) => void;
}

export function Option3Footer({
  language,
  onNavigate,
  onSelectCategory,
}: Option3FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#18241E] text-[#FAF8F5] border-t border-[#FAF8F5]/12">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* Col 1: Logo + Newsletter Form */}
          <div className="lg:col-span-4">
            <img
              src={LOGOS.light}
              alt="ELAMES"
              className="h-10 w-auto object-contain"
            />

            <div className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-[#FAF8F5]/85">
              <span className="h-2 w-2 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
              <span>{COPY.footer.stayInTouch[language]}</span>
            </div>

            <p className="mt-3 text-[13px] leading-[1.65] text-[#FAF8F5]/65 max-w-sm">
              {COPY.footer.summary[language]}
            </p>

            {subscribed ? (
              <p className="mt-5 text-xs text-[#B69267] border border-[#B69267]/40 bg-[#25372F]/35 px-4 py-3 max-w-sm">
                {COPY.footer.subscribed[language]}
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-5 flex max-w-sm border border-[#FAF8F5]/20 bg-[#25372F]/35 focus-within:border-[#B69267] transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={COPY.footer.emailPlaceholder[language]}
                  dir="ltr"
                  className="flex-1 px-4 py-3 text-xs text-[#FAF8F5] placeholder:text-[#FAF8F5]/45 bg-transparent focus:outline-none rounded-none"
                />
                <button
                  type="submit"
                  aria-label={language === 'ar' ? 'إرسال' : 'Submit'}
                  className="px-4 border-s border-[#FAF8F5]/15 text-[#FAF8F5] hover:bg-[#B69267] hover:text-[#18241E] transition-colors"
                >
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={1.5} />
                </button>
              </form>
            )}
          </div>

          {/* Col 2: Products + Social Icons */}
          <div className="lg:col-span-2">
            <h3 className="inline-flex items-center gap-2 text-xs font-medium text-[#FAF8F5]/85 mb-5">
              <span className="h-2 w-2 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
              <span>{COPY.footer.productsTitle[language]}</span>
            </h3>

            <ul className="space-y-2.5">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="text-[13px] font-medium text-[#FAF8F5]/75 hover:text-[#B69267] transition-colors text-start"
                  >
                    {cat.title[language]}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.network}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="h-8 w-8 grid place-items-center border border-[#FAF8F5]/15 bg-[#25372F]/35 text-[#FAF8F5]/75 hover:border-[#B69267] hover:text-[#B69267] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Company / Explore */}
          <div className="lg:col-span-2">
            <h3 className="inline-flex items-center gap-2 text-xs font-medium text-[#FAF8F5]/85 mb-5">
              <span className="h-2 w-2 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
              <span>{COPY.footer.companyTitle[language]}</span>
            </h3>

            <ul className="space-y-2.5">
              {COPY.footer.exploreLinks.map((item) => (
                <li key={item.label.en}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className="text-[13px] font-medium text-[#FAF8F5]/75 hover:text-[#B69267] transition-colors text-start"
                  >
                    {item.label[language]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Visit Us */}
          <div className="lg:col-span-4">
            <h3 className="inline-flex items-center gap-2 text-xs font-medium text-[#FAF8F5]/85 mb-5">
              <span className="h-2 w-2 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
              <span>{COPY.footer.visitTitle[language]}</span>
            </h3>

            <div className="space-y-3 text-[13px] leading-[1.6] text-[#FAF8F5]/70">
              <p>{COPY.footer.bahrainAddress[language]}</p>
              <p dir="ltr" className="tabular-nums font-semibold text-[#FAF8F5]">
                {COPY.footer.bahrainPhones}
              </p>
              <p>{COPY.footer.customerService[language]}</p>
              <p className="pt-2 border-t border-[#FAF8F5]/10">{COPY.footer.ksaAddress[language]}</p>
              <p dir="ltr" className="tabular-nums font-semibold text-[#FAF8F5]">
                {COPY.footer.ksaPhones}
              </p>
              <p className="text-[#FAF8F5]/60">{COPY.footer.hours[language]}</p>
              <p className="pt-1">
                <a
                  href={`mailto:${COPY.footer.email}`}
                  dir="ltr"
                  className="font-medium text-[#FAF8F5] hover:text-[#B69267] transition-colors underline underline-offset-4 decoration-[#B69267]/60"
                >
                  {COPY.footer.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-[#FAF8F5]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10 py-6 pb-16 sm:pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#FAF8F5]/50">
          <p>{COPY.footer.legal[language]}</p>
          <span className="uppercase tracking-[0.16em] whitespace-nowrap shrink-0 text-[#FAF8F5]/75">
            {COPY.footer.group[language]}
          </span>
        </div>
      </div>
    </footer>
  );
}
