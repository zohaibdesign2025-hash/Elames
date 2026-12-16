import { useState } from 'react';
import { AboutSection } from '../../components/AboutSection';
import { BrandsStrip } from '../../components/BrandsStrip';
import type { DrawerSection } from '../../components/DetailDrawer';
import { FeatureSplitSection } from '../../components/FeatureSplitSection';
import { FeaturedProjectsSection } from '../../components/FeaturedProjectsSection';
import { Footer } from '../../components/Footer';
import { Header } from '../../components/Header';
import { Hero } from '../../components/Hero';
import { NextProjectSection } from '../../components/NextProjectSection';
import { SpecialistBannerSection } from '../../components/SpecialistBannerSection';
import { SurfacesSection } from '../../components/SurfacesSection';
import { useShop } from '../../context/ShopContext';
import type { CategorySlug } from '../../data/elamesCatalog';
import type {
  FeaturedProject,
  Language,
  NavLinkItem,
  ProductCategory,
} from '../../data/elamesData';
import { Option1CatalogueSection } from '../option1/CatalogueSection';

interface Option2AppProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenConsultation: (subject?: string) => void;
  onSelectCategory: (category: ProductCategory) => void;
  onOpenSection: (section: DrawerSection) => void;
}

export function Option2App({
  language,
  onLanguageChange,
  onOpenConsultation,
  onSelectCategory,
  onOpenSection,
}: Option2AppProps) {
  const { setSearchOpen } = useShop();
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
      scrollToElement('products');
      return;
    }
    if (target === 'projects') {
      scrollToElement('projects');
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

  const handleSelectProject = (project: FeaturedProject) => {
    onSelectCategory({
      slug: project.slug,
      title: project.title,
      blurb: project.meta,
      description: project.description,
      image: project.image,
    });
  };

  return (
    <div className="theme-option-2 min-h-screen flex flex-col bg-white text-[#1A1E1C]">
      <Header
        language={language}
        onLanguageChange={onLanguageChange}
        onNavigate={handleNavigate}
        onOpenConsultation={onOpenConsultation}
        onOpenBrowse={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        <Hero
          language={language}
          onExploreProducts={() => scrollToElement('products')}
        />

        <SurfacesSection
          language={language}
          onSelectCategory={onSelectCategory}
        />

        <div className="theme-option-1 mb-16 lg:mb-20">
          <Option1CatalogueSection
            language={language}
            activeTab={catalogueTab}
            onTabChange={setCatalogueTab}
          />
        </div>

        <AboutSection
          language={language}
          onVisitShowroom={() =>
            onOpenConsultation(language === 'ar' ? 'زيارة المعرض' : 'Showroom Visit')
          }
        />

        <BrandsStrip language={language} />

        <FeatureSplitSection
          language={language}
          onDiscoverAll={() => setSearchOpen(true)}
        />

        <FeaturedProjectsSection
          language={language}
          onSelectProject={handleSelectProject}
          onViewAllProjects={() => onOpenSection('projects')}
        />

        <NextProjectSection
          language={language}
          onRequestConsultation={() => onOpenConsultation('')}
        />

        <SpecialistBannerSection
          language={language}
          onWorkWithDesigner={() =>
            onOpenConsultation(
              language === 'ar' ? 'استشارة تصميم' : 'Design consultation',
            )
          }
        />
      </main>

      <Footer
        language={language}
        onNavigate={handleNavigate}
        onSelectCategory={onSelectCategory}
      />
    </div>
  );
}
