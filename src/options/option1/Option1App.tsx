import { useState } from 'react';
import { Option1AboutSection } from './AboutSection';
import { Option1CatalogueSection } from './CatalogueSection';
import { Option1CategoriesSection } from './CategoriesSection';
import { Option1ConsultationCtaSection } from './ConsultationCtaSection';
import { Option1DesignSupportSection } from './DesignSupportSection';
import { Option1Footer } from './Footer';
import { Option1Header } from './Header';
import { Option1Hero } from './Hero';
import type { DrawerSection } from '../../components/DetailDrawer';
import type { CategorySlug } from '../../data/elamesCatalog';
import type { Language, NavLinkItem, ProductCategory } from '../../data/elamesData';

interface Option1AppProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenConsultation: (subject?: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenSection: (section: DrawerSection) => void;
}

export function Option1App({
  language,
  onLanguageChange,
  onOpenConsultation,
  onSelectCategory,
  onOpenSection,
}: Option1AppProps) {
  const [catalogueTab, setCatalogueTab] = useState<'all' | CategorySlug>('all');

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigate = (target: NavLinkItem['target']) => {
    if (target === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'about') {
      scrollToElement('about');
      return;
    }
    if (target === 'products') {
      scrollToElement('catalogue');
      return;
    }
    if (target === 'design-support') {
      scrollToElement('design-support');
      return;
    }
    if (target === 'contact') {
      onOpenConsultation('');
      return;
    }
    onOpenSection(target);
  };

  return (
    <div className="theme-option-1 min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A1E1C]">
      <Option1Header
        language={language}
        onLanguageChange={onLanguageChange}
        onNavigate={handleNavigate}
        onOpenConsultation={onOpenConsultation}
      />

      <main className="flex-1">
        <Option1Hero
          language={language}
          onExploreProducts={() => scrollToElement('catalogue')}
          onViewProjects={() => onOpenSection('projects')}
          onScrollDown={() => scrollToElement('about')}
        />

        <Option1AboutSection
          language={language}
          onOpenAbout={() => onOpenSection('about')}
        />

        <Option1CategoriesSection
          language={language}
          onSelectCategory={onSelectCategory}
          onViewAllProducts={() => scrollToElement('catalogue')}
        />

        <Option1CatalogueSection
          language={language}
          activeTab={catalogueTab}
          onTabChange={setCatalogueTab}
        />

        <Option1DesignSupportSection
          language={language}
          onWorkWithDesigner={() =>
            onOpenConsultation(
              language === 'ar' ? 'استشارة تصميم' : 'Design consultation',
            )
          }
        />

        <Option1ConsultationCtaSection
          language={language}
          onRequestConsultation={() => onOpenConsultation('')}
        />
      </main>

      <Option1Footer language={language} onNavigate={handleNavigate} />
    </div>
  );
}
