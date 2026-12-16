import { useState } from 'react';
import type { Language } from '../../data/elamesData';

interface PresenceLocation {
  id: string;
  x: number;
  y: number;
  name: Record<Language, string>;
  role: Record<Language, string>;
  detail: Record<Language, string>;
}

const PRESENCE_LOCATIONS: PresenceLocation[] = [
  {
    id: 'bahrain',
    x: 618,
    y: 238,
    name: { en: "Ma'ameer, Bahrain", ar: 'المعامير، البحرين' },
    role: { en: 'Head Office, Showroom & Factory', ar: 'المكتب الرئيسي والمعرض والمصنع' },
    detail: {
      en: "One of Bahrain's largest showrooms, marble fabrication plant, and BCON contracting.",
      ar: 'أحد أكبر المعارض في البحرين، مصنع الرخام والنجارة، وشركة بي كون للمقاولات.',
    },
  },
  {
    id: 'riyadh',
    x: 600,
    y: 244,
    name: { en: 'Riyadh, Saudi Arabia', ar: 'الرياض، المملكة العربية السعودية' },
    role: { en: 'East Projects Trading Co. (EPT)', ar: 'شركة مشاريع الشرق التجارية (EPT)' },
    detail: {
      en: 'Specification office serving Kimpton KAFD, Mandarin Oriental, and commercial projects.',
      ar: 'مكتب المواصفات والمبيعات لخدمة فندق كيمبتون كافد وماندارين أورينتال والمشاريع الكبرى.',
    },
  },
  {
    id: 'amaala',
    x: 562,
    y: 240,
    name: { en: 'Red Sea · Amaala, K.S.A.', ar: 'البحر الأحمر · أمالا، السعودية' },
    role: { en: 'Hospitality Landmark Supply', ar: 'توريد مشاريع الضيافة الفاخرة' },
    detail: {
      en: 'Architectural sanitary ware and accessory supply for Rosewood Amaala.',
      ar: 'توريد الأدوات الصحية والإكسسوارات المعمارية لمنتجع روزوود أمالا.',
    },
  },
  {
    id: 'italy',
    x: 506,
    y: 168,
    name: { en: 'Italy Partner Houses', ar: 'الشركاء في إيطاليا' },
    role: { en: 'Natural Stone, Sanitary & Lighting', ar: 'الرخام والأدوات الصحية والإضاءة' },
    detail: {
      en: 'Direct supply partnerships with Salvatori, Kreoo, antoniolupi, Florim, and Slamp.',
      ar: 'شراكات مباشرة مع سلفاتوري وكريو وأنطونيو لوبي وفلوريم وسلامب.',
    },
  },
  {
    id: 'germany',
    x: 508,
    y: 138,
    name: { en: 'Germany Partner Houses', ar: 'الشركاء في ألمانيا' },
    role: { en: 'Architectural Kitchen Systems', ar: 'أنظمة المطابخ المعمارية' },
    detail: {
      en: 'European bespoke kitchen systems and precision architectural engineering.',
      ar: 'أنظمة المطابخ الأوروبية الفاخرة والهندسة المعمارية الدقيقة.',
    },
  },
];

interface PresenceMapSectionProps {
  language: Language;
  onRequestConsultation: (subject?: string) => void;
}

export function PresenceMapSection({
  language,
  onRequestConsultation,
}: PresenceMapSectionProps) {
  const [activeId, setActiveId] = useState<string>('bahrain');
  const activeLoc =
    PRESENCE_LOCATIONS.find((l) => l.id === activeId) ?? PRESENCE_LOCATIONS[0];

  return (
    <section className="bg-[#18241E] text-[#FAF8F5] pt-20 lg:pt-28 pb-12 lg:pb-20 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* 12-col Head Row matching reference destination-section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-3 inline-flex items-center gap-2.5 text-xs text-[#FAF8F5]/85">
            <span className="h-2.5 w-2.5 bg-[#B69267] rotate-45 inline-block" aria-hidden="true" />
            <span>{language === 'ar' ? 'الحضور الإقليمي' : 'Country'}</span>
          </div>

          <div className="lg:col-span-9">
            <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-semibold tracking-[-0.04em] leading-[1.08] text-[#FAF8F5]">
              {language === 'ar' ? 'استكشف نطاق أعمالنا' : 'Explore by Destination'}
            </h2>
            <p className="mt-5 text-base sm:text-xl leading-[1.55] text-[#FAF8F5]/80 max-w-2xl font-normal">
              {language === 'ar'
                ? 'نخدم المشاريع في البحرين والمملكة العربية السعودية عبر صالة عرض المعامير بالبحرين ومكتبنا في الرياض، مع شركاء تصنيع في أوروبا وآسيا.'
                : 'Built on 50+ years of heritage. Discover 228+ completed projects across Bahrain and Saudi Arabia alongside direct supply partnerships from over 100 European and global brands.'}
            </p>
          </div>
        </div>

        {/* Full-Width Dark Stylized World Map + Brass Location Beacons */}
        <div className="relative mt-12 lg:mt-16 border border-[#FAF8F5]/10 bg-[#14201A] p-4 sm:p-8">
          <div className="relative aspect-[16/8.2] w-full">
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full"
              role="img"
              aria-label={language === 'ar' ? 'خريطة انتشار إيلامس' : 'ELAMES Regional and Partner Map'}
            >
              {/* Architectural subtle landmass silhouettes */}
              <g fill="#22332B" stroke="#2D4238" strokeWidth="1">
                {/* North America */}
                <path d="M110,95 L230,80 L285,125 L260,185 L220,210 L195,245 L165,240 L145,190 L95,155 Z" />
                {/* South America */}
                <path d="M235,260 L295,275 L335,335 L300,425 L265,450 L245,380 L225,310 Z" />
                {/* Europe */}
                <path d="M445,85 L555,75 L575,130 L535,175 L470,180 L440,145 Z" />
                {/* Africa */}
                <path d="M445,205 L545,195 L590,260 L565,375 L515,415 L475,355 L440,275 Z" />
                {/* Middle East / Arabian Peninsula (highlighted) */}
                <path
                  d="M555,205 L635,205 L655,255 L605,295 L560,265 Z"
                  fill="#293E34"
                  stroke="#B69267"
                  strokeOpacity="0.45"
                />
                {/* Asia */}
                <path d="M575,85 L790,75 L870,145 L830,235 L745,265 L665,240 L630,190 L575,155 Z" />
                {/* Australia */}
                <path d="M775,320 L865,315 L885,385 L815,405 L770,375 Z" />
              </g>

              {/* Connecting supply arcs to Ma'ameer Bahrain */}
              <g fill="none" stroke="#B69267" strokeOpacity="0.28" strokeDasharray="3 4">
                <path d="M506,168 Q560,180 618,238" />
                <path d="M508,138 Q565,165 618,238" />
                <path d="M618,238 Q590,248 562,240" />
              </g>

              {/* Interactive Glowing Brass Beacons */}
              {PRESENCE_LOCATIONS.map((loc) => {
                const isActive = loc.id === activeId;
                return (
                  <g
                    key={loc.id}
                    className="cursor-pointer"
                    onClick={() => setActiveId(loc.id)}
                    onMouseEnter={() => setActiveId(loc.id)}
                  >
                    <circle
                      cx={loc.x}
                      cy={loc.y}
                      r={isActive ? 20 : 12}
                      fill="#B69267"
                      fillOpacity={isActive ? 0.22 : 0.12}
                    />
                    <circle
                      cx={loc.x}
                      cy={loc.y}
                      r={isActive ? 6 : 4}
                      fill="#B69267"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Active Pin Info Card */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:start-6 max-w-xs bg-[#18241E]/95 border border-[#FAF8F5]/15 p-4 backdrop-blur-md">
              <div className="text-[10px] uppercase tracking-[0.18em] text-[#B69267] font-medium">
                {activeLoc.role[language]}
              </div>
              <div className="mt-1 text-base font-semibold text-[#FAF8F5]">
                {activeLoc.name[language]}
              </div>
              <p className="mt-1.5 text-xs text-[#FAF8F5]/75 leading-relaxed">
                {activeLoc.detail[language]}
              </p>
              <button
                type="button"
                onClick={() => onRequestConsultation(activeLoc.name[language])}
                className="mt-3 text-[11px] font-medium text-[#B69267] hover:underline"
              >
                {language === 'ar' ? 'اطلب استشارة ←' : 'Schedule showroom or project call →'}
              </button>
            </div>
          </div>

          {/* Quick Location Selector Tabs */}
          <div className="mt-4 pt-4 border-t border-[#FAF8F5]/10 flex flex-wrap gap-2">
            {PRESENCE_LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => setActiveId(loc.id)}
                className={`px-3 py-1.5 text-[11px] border transition-colors ${
                  activeId === loc.id
                    ? 'bg-[#B69267] text-[#18241E] border-[#B69267] font-medium'
                    : 'border-[#FAF8F5]/15 text-[#FAF8F5]/75 hover:border-[#B69267]/50 hover:text-[#FAF8F5]'
                }`}
              >
                {loc.name[language]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
