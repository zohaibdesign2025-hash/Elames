import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import {
  COPY,
  LOGOS,
  SOCIAL_LINKS,
  type Language,
  type NavLinkItem,
} from '../../data/elamesData';

interface FooterProps {
  language: Language;
  onNavigate: (target: NavLinkItem['target']) => void;
}

export function Option1Footer({ language, onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#25372F] text-[#FAF8F5] border-t border-[#FAF8F5]/10">
      <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <img
              src={LOGOS.light}
              alt="ELAMES"
              className="h-11 w-auto object-contain"
            />

            <p className="mt-5 text-[13.5px] leading-[1.7] text-[#FAF8F5]/75 max-w-sm font-light">
              {COPY.footer.summary[language]}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2.5 max-w-xs">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.network}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-[#FAF8F5]/75 hover:text-[#B69267] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                  <span className="truncate">{social.handle}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#B69267] font-medium">
              {COPY.footer.companyTitle[language]}
            </h3>

            <ul className="mt-5 space-y-2.5">
              {COPY.footer.exploreLinks.map((item) => (
                <li key={item.label.en}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.target)}
                    className="text-[13.5px] text-[#FAF8F5]/80 hover:text-[#B69267] transition-colors font-light"
                  >
                    {item.label[language]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-[10px] uppercase tracking-[0.22em] text-[#B69267] font-medium">
              {language === 'ar' ? 'زيارة / الاتصال' : 'Visit / Contact'}
            </h3>

            <div className="mt-5 space-y-4 text-[13px] leading-[1.65] text-[#FAF8F5]/80 font-light">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#B69267] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{COPY.footer.bahrainAddress[language]}</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#B69267] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div className="space-y-1">
                  <div dir="ltr" className="tabular-nums">
                    {COPY.footer.bahrainPhones}
                  </div>
                  <div>{COPY.footer.customerService[language]}</div>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-1">
                <MapPin className="h-4 w-4 text-[#B69267] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{COPY.footer.ksaAddress[language]}</span>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-[#B69267] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span dir="ltr" className="tabular-nums">
                  {COPY.footer.ksaPhones}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#B69267] shrink-0" strokeWidth={1.5} />
                <a
                  href={`mailto:${COPY.footer.email}`}
                  className="hover:text-[#B69267] transition-colors"
                >
                  {COPY.footer.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-[#B69267] shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{COPY.footer.hours[language]}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FAF8F5]/12">
        <div className="max-w-[1360px] mx-auto px-6 lg:px-12 py-6 pb-16 sm:pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#FAF8F5]/60 font-light">
          <p>{COPY.footer.legal[language]}</p>
          <span className="uppercase tracking-[0.18em] whitespace-nowrap shrink-0 text-[#FAF8F5]/75">
            {COPY.footer.group[language]}
          </span>
        </div>
      </div>
    </footer>
  );
}
