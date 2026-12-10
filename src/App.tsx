import { useCallback, useEffect, useState } from 'react';
import { BookCallPage } from './components/BookCallPage';
import { BriefPage } from './components/BriefPage';
import { CaseStudyPage } from './components/CaseStudyPage';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingConfigurator } from './components/PricingConfigurator';
import { ProcessFounderReviews } from './components/ProcessFounderReviews';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { ServiceIndexSection } from './components/ServiceIndexSection';
import { WebsiteManagementPage } from './components/WebsiteManagementPage';
import { WebsiteManagementSection } from './components/WebsiteManagementSection';
import { CASE_STUDIES, SERVICES_LIST } from './data/studioData';
import { AppRoute, BriefItem } from './types/studio';

const BRIEF_STORAGE_KEY = 'raipur_promo_brief_v1';

const HOME_SECTION_IDS = new Set([
  'top',
  'services',
  'website-management',
  'work',
  'pricing',
  'founder',
  'faq',
  'contact',
]);

function loadInitialBrief(): BriefItem[] {
  try {
    const raw = window.localStorage.getItem(BRIEF_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseHashToRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '');

  if (cleaned.startsWith('/services/')) {
    const serviceId = decodeURIComponent(cleaned.slice('/services/'.length));
    if (SERVICES_LIST.some((s) => s.id === serviceId)) {
      return { page: 'service', serviceId };
    }
  }

  if (cleaned === '/website-management') {
    return { page: 'website-management' };
  }

  if (cleaned.startsWith('/work/')) {
    const caseStudyId = decodeURIComponent(cleaned.slice('/work/'.length));
    if (CASE_STUDIES.some((c) => c.id === caseStudyId)) {
      return { page: 'case-study', caseStudyId };
    }
  }

  if (cleaned === '/brief') {
    return { page: 'brief' };
  }

  if (cleaned === '/book-call') {
    return { page: 'book-call' };
  }

  if (HOME_SECTION_IDS.has(cleaned)) {
    return { page: 'home', section: cleaned };
  }

  return { page: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.page) {
    case 'service':
      return `#/services/${encodeURIComponent(route.serviceId)}`;
    case 'website-management':
      return '#/website-management';
    case 'case-study':
      return `#/work/${encodeURIComponent(route.caseStudyId)}`;
    case 'brief':
      return '#/brief';
    case 'book-call':
      return '#/book-call';
    case 'home':
      return route.section ? `#${route.section}` : '#/';
  }
}

export default function App() {
  const [briefItems, setBriefItems] = useState<BriefItem[]>(loadInitialBrief);
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashToRoute(window.location.hash)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(
        BRIEF_STORAGE_KEY,
        JSON.stringify(briefItems)
      );
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [briefItems]);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashToRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'home' && route.section && route.section !== 'top') {
      const targetId = route.section;
      window.requestAnimationFrame(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [route]);

  const navigateTo = useCallback((nextRoute: AppRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute({ ...nextRoute });
    }
  }, []);

  const handleNavigateHome = useCallback(
    (section?: string) => {
      navigateTo({ page: 'home', section });
    },
    [navigateTo]
  );

  const handleOpenWebsiteManagement = useCallback(() => {
    navigateTo({ page: 'website-management' });
  }, [navigateTo]);

  const handleSelectService = useCallback(
    (serviceId: string) => {
      navigateTo({ page: 'service', serviceId });
    },
    [navigateTo]
  );

  const handleSelectCaseStudy = useCallback(
    (caseStudyId: string) => {
      navigateTo({ page: 'case-study', caseStudyId });
    },
    [navigateTo]
  );

  const handleOpenBrief = useCallback(() => {
    navigateTo({ page: 'brief' });
  }, [navigateTo]);

  const handleOpenScheduler = useCallback(() => {
    navigateTo({ page: 'book-call' });
  }, [navigateTo]);

  const handleToggleBriefItem = (item: BriefItem) => {
    setBriefItems((prev) => {
      const exists = prev.some((existing) => existing.id === item.id);
      if (exists) {
        return prev.filter((existing) => existing.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const handleAddAndOpenBrief = (item: BriefItem) => {
    setBriefItems((prev) => {
      const exists = prev.some((existing) => existing.id === item.id);
      if (exists) {
        return prev.map((existing) =>
          existing.id === item.id ? item : existing
        );
      }
      return [...prev, item];
    });
    navigateTo({ page: 'brief' });
  };

  const handleRemoveBriefItem = (id: string) => {
    setBriefItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBrief = () => {
    setBriefItems([]);
  };

  const briefIds = briefItems.map((i) => i.id);

  const activeService =
    route.page === 'service'
      ? SERVICES_LIST.find((s) => s.id === route.serviceId) ?? SERVICES_LIST[0]
      : null;

  const activeCaseStudy =
    route.page === 'case-study'
      ? CASE_STUDIES.find((c) => c.id === route.caseStudyId) ?? CASE_STUDIES[0]
      : null;

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#111111]">
      <Navbar
        currentRoute={route}
        briefCount={briefItems.length}
        onNavigateHome={handleNavigateHome}
        onOpenWebsiteManagement={handleOpenWebsiteManagement}
        onOpenBrief={handleOpenBrief}
        onOpenScheduler={handleOpenScheduler}
      />

      <main>
        {route.page === 'website-management' && (
          <WebsiteManagementPage
            briefIds={briefIds}
            onNavigateHome={handleNavigateHome}
            onSelectService={handleSelectService}
            onToggleBriefItem={handleToggleBriefItem}
            onOpenBrief={handleOpenBrief}
            onOpenScheduler={handleOpenScheduler}
          />
        )}

        {route.page === 'service' && activeService && (
          <ServiceDetailPage
            service={activeService}
            briefIds={briefIds}
            onNavigateHome={handleNavigateHome}
            onSelectService={handleSelectService}
            onOpenWebsiteManagement={handleOpenWebsiteManagement}
            onAddAndOpenBrief={handleAddAndOpenBrief}
            onOpenBrief={handleOpenBrief}
            onOpenScheduler={handleOpenScheduler}
          />
        )}

        {route.page === 'case-study' && activeCaseStudy && (
          <CaseStudyPage
            study={activeCaseStudy}
            onNavigateHome={handleNavigateHome}
            onSelectCaseStudy={handleSelectCaseStudy}
            onBookSimilarShoot={handleAddAndOpenBrief}
            onOpenScheduler={handleOpenScheduler}
          />
        )}

        {route.page === 'brief' && (
          <BriefPage
            items={briefItems}
            onRemoveItem={handleRemoveBriefItem}
            onClearAll={handleClearBrief}
            onToggleBriefItem={handleToggleBriefItem}
            onNavigateHome={handleNavigateHome}
            onOpenWebsiteManagement={handleOpenWebsiteManagement}
          />
        )}

        {route.page === 'book-call' && (
          <BookCallPage
            onNavigateHome={handleNavigateHome}
            onOpenBrief={handleOpenBrief}
          />
        )}

        {route.page === 'home' && (
          <>
            <HeroSection
              onInspectCaseStudy={handleSelectCaseStudy}
              onOpenScheduler={handleOpenScheduler}
            />

            <ServiceIndexSection
              briefIds={briefIds}
              onSelectService={handleSelectService}
              onOpenWebsiteManagement={handleOpenWebsiteManagement}
            />

            <WebsiteManagementSection
              onOpenWebsiteManagement={handleOpenWebsiteManagement}
              onSelectService={handleSelectService}
              onOpenScheduler={handleOpenScheduler}
            />

            <PortfolioSection onSelectCaseStudy={handleSelectCaseStudy} />

            <PricingConfigurator
              briefItems={briefItems}
              onToggleBriefItem={handleToggleBriefItem}
              onUpsertMetaPlan={handleAddAndOpenBrief}
              onOpenBrief={handleOpenBrief}
            />

            <ProcessFounderReviews onOpenScheduler={handleOpenScheduler} />

            <FaqContactSection
              briefCount={briefItems.length}
              onOpenBrief={handleOpenBrief}
              onOpenScheduler={handleOpenScheduler}
            />
          </>
        )}
      </main>

      <Footer
        briefCount={briefItems.length}
        onNavigateHome={handleNavigateHome}
        onOpenWebsiteManagement={handleOpenWebsiteManagement}
        onOpenBrief={handleOpenBrief}
        onOpenScheduler={handleOpenScheduler}
      />
    </div>
  );
}
