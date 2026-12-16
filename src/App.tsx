/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ConsultationModal } from './components/ConsultationModal';
import { DetailDrawer, type DrawerSection } from './components/DetailDrawer';
import { CartDrawer } from './components/shop/CartDrawer';
import { CatalogSearchModal } from './components/shop/CatalogSearchModal';
import { CheckoutModal } from './components/shop/CheckoutModal';
import { ProductQuickViewModal } from './components/shop/ProductQuickViewModal';
import { WishlistDrawer } from './components/shop/WishlistDrawer';
import { ShopProvider } from './context/ShopContext';
import type { Language, ProductCategory } from './data/elamesData';
import { Option1App } from './options/option1/Option1App';
import { Option2App } from './options/option2/Option2App';
import { Option3App } from './options/option3/Option3App';

type DesignOption = '1' | '2' | '3';

function getInitialOption(): DesignOption {
  if (typeof window === 'undefined') return '1';
  const params = new URLSearchParams(window.location.search);
  const queryOpt = params.get('option');
  if (queryOpt === '1' || queryOpt === '2' || queryOpt === '3') return queryOpt;
  return '1';
}

export default function App() {
  const [activeOption, setActiveOption] = useState<DesignOption>(getInitialOption);
  const [language, setLanguage] = useState<Language>('en');
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [consultationSubject, setConsultationSubject] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | null>(null);
  const [drawerSection, setDrawerSection] = useState<DrawerSection>(null);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const handleSelectOption = (opt: DesignOption) => {
    setActiveOption(opt);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('option', opt);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors in restricted sandboxes
    }
  };

  const openConsultation = (subject = '') => {
    setConsultationSubject(subject);
    setConsultationOpen(true);
  };

  const handleSelectCategory = (cat: ProductCategory) => {
    setDrawerSection(null);
    setSelectedCategory(cat);
  };

  const handleOpenSection = (section: DrawerSection) => {
    setSelectedCategory(null);
    setDrawerSection(section);
  };

  return (
    <ShopProvider>
      {activeOption === '1' ? (
        <Option1App
          language={language}
          onLanguageChange={setLanguage}
          onOpenConsultation={openConsultation}
          onSelectCategory={handleSelectCategory}
          onOpenSection={handleOpenSection}
        />
      ) : activeOption === '2' ? (
        <Option2App
          language={language}
          onLanguageChange={setLanguage}
          onOpenConsultation={openConsultation}
          onSelectCategory={handleSelectCategory}
          onOpenSection={handleOpenSection}
        />
      ) : (
        <Option3App
          language={language}
          onLanguageChange={setLanguage}
          onOpenConsultation={openConsultation}
          onSelectCategory={handleSelectCategory}
          onOpenSection={handleOpenSection}
        />
      )}

      {/* Clean Option 1 / Option 2 / Option 3 Switcher */}
      <div
        role="group"
        aria-label="Design Option Switcher"
        dir="ltr"
        className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40 flex items-center bg-[#18241E]/95 backdrop-blur-md border border-[#B69267]/50 shadow-lg"
      >
        <button
          type="button"
          onClick={() => handleSelectOption('1')}
          aria-pressed={activeOption === '1'}
          className={`px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
            activeOption === '1'
              ? 'bg-[#B69267] text-[#1A1E1C] font-semibold'
              : 'text-[#FAF8F5]/85 hover:text-[#FAF8F5]'
          }`}
        >
          Option 1
        </button>
        <button
          type="button"
          onClick={() => handleSelectOption('2')}
          aria-pressed={activeOption === '2'}
          className={`px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
            activeOption === '2'
              ? 'bg-[#B69267] text-[#1A1E1C] font-semibold'
              : 'text-[#FAF8F5]/85 hover:text-[#FAF8F5]'
          }`}
        >
          Option 2
        </button>
        <button
          type="button"
          onClick={() => handleSelectOption('3')}
          aria-pressed={activeOption === '3'}
          className={`px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] transition-colors whitespace-nowrap ${
            activeOption === '3'
              ? 'bg-[#B69267] text-[#1A1E1C] font-semibold'
              : 'text-[#FAF8F5]/85 hover:text-[#FAF8F5]'
          }`}
        >
          Option 3
        </button>
      </div>

      <ConsultationModal
        open={consultationOpen}
        initialSubject={consultationSubject}
        language={language}
        onClose={() => setConsultationOpen(false)}
      />

      <DetailDrawer
        language={language}
        category={selectedCategory}
        section={drawerSection}
        onClose={() => {
          setSelectedCategory(null);
          setDrawerSection(null);
        }}
        onRequestConsultation={(subject) => openConsultation(subject)}
      />

      <ProductQuickViewModal language={language} />
      <CartDrawer language={language} />
      <WishlistDrawer language={language} />
      <CheckoutModal language={language} />
      <CatalogSearchModal language={language} />
    </ShopProvider>
  );
}
