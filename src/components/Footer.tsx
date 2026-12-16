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
} from '../data/elamesData';

interface FooterProps {
  language: Language;
  onNavigate: (target: NavLinkItem['target']) => void;
  onSelectCategory: (category: ProductCategory) => void;
}

export function Footer({ language, onNavigate, onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#25372F] text-[#FAF8F5]">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* Col 1: Logo + Newsletter Form matching Marble Trend */}
          <div className="lg:col-span-4">
            <img
              src={LOGOS.light}
              alt="ELAMES"
              className="h-11 w-auto object-contain"
            />

            <div className="mt-7 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B69267]">
              {COPY.footer.stayInTouch[language]}
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#FAF8F5]/80 max-w-sm">
              {COPY.footer.summary[language]}
            </p>

            {subscribed ? (
              <p className="mt-4 text-xs text-[#B69267] border border-[#B69267]/40 px-3.5 py-2.5 max-w-sm">
                {COPY.footer.subscribed[language]}
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex max-w-sm bg-white"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={COPY.footer.emailPlaceholder[language]}
                  dir="ltr"
                  className="flex-1 px-3.5 py-2.5 text-xs text-[#1A1E1C] placeholder:text-[#5D6460] bg-white focus:outline-none rounded-none"
                />
                <button
                  type="submit"
                  aria-label={language === 'ar' ? 'إرسال' : 'Submit'}
                  className="px-3.5 text-[#25372F] hover:text-[#755838] transition-colors"
                >
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </button>
              </form>
            )}
          </div>

          {/* Col 2: Products + Social Icons */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B69267] mb-4">
              {COPY.footer.productsTitle[language]}
            </h3>

            <ul className="space-y-2">
              {PRODUCT_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="text-xs text-[#FAF8F5]/80 hover:text-[#B69267] transition-colors text-start"
                  >
                    {cat.title[language]}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3.5">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.network}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-[#FAF8F5]/80 hover:text-[#B69267] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4"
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
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B69267] mb-4">
              {COPY.footer.companyTitle[language]}
            </h3>

            <ul className="space-y-2">
              {COPY.footer.exploreLinks.map((item) => (
                <li key={item.label.en}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className="text-xs text-[#FAF8F5]/80 hover:text-[#B69267] transition-colors text-start"
                  >
                    {item.label[language]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Visit Us */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B69267] mb-4">
              {COPY.footer.visitTitle[language]}
            </h3>

            <div className="space-y-3 text-xs leading-relaxed text-[#FAF8F5]/80">
              <p>{COPY.footer.bahrainAddress[language]}</p>
              <p dir="ltr" className="tabular-nums font-medium text-[#FAF8F5]">
                {COPY.footer.bahrainPhones}
              </p>
              <p>{COPY.footer.customerService[language]}</p>
              <p className="pt-1">{COPY.footer.ksaAddress[language]}</p>
              <p dir="ltr" className="tabular-nums font-medium text-[#FAF8F5]">
                {COPY.footer.ksaPhones}
              </p>
              <p>{COPY.footer.hours[language]}</p>
              <p>
                <a
                  href={`mailto:${COPY.footer.email}`}
                  className="hover:text-[#B69267] transition-colors underline underline-offset-4"
                >
                  {COPY.footer.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom legal bar */}
      <div className="border-t border-[#FAF8F5]/12">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10 py-5 pb-16 sm:pb-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#FAF8F5]/65">
          <p>{COPY.footer.legal[language]}</p>
          <span className="uppercase tracking-[0.14em] whitespace-nowrap shrink-0 text-[#FAF8F5]/80">
            {COPY.footer.group[language]}
          </span>
        </div>
      </div>
    </footer>
  );
}
