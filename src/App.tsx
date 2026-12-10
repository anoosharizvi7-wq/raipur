import { useEffect, useState } from 'react';
import { BriefDrawer } from './components/BriefDrawer';
import { CallSchedulerModal } from './components/CallSchedulerModal';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { PricingConfigurator } from './components/PricingConfigurator';
import { ProcessFounderReviews } from './components/ProcessFounderReviews';
import { ServiceIndexSection } from './components/ServiceIndexSection';
import { CASE_STUDIES } from './data/studioData';
import { BriefItem, CaseStudy } from './types/studio';

const BRIEF_STORAGE_KEY = 'raipur_promo_brief_v1';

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

export default function App() {
  const [briefItems, setBriefItems] = useState<BriefItem[]>(loadInitialBrief);
  const [isBriefOpen, setIsBriefOpen] = useState(false);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(
    null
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
    setIsBriefOpen(true);
  };

  const handleRemoveBriefItem = (id: string) => {
    setBriefItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearBrief = () => {
    setBriefItems([]);
  };

  const handleInspectCaseStudyById = (caseStudyId: string) => {
    const found = CASE_STUDIES.find((c) => c.id === caseStudyId);
    if (found) {
      setSelectedCaseStudy(found);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#111111]">
      <Navbar
        briefCount={briefItems.length}
        onOpenBrief={() => setIsBriefOpen(true)}
        onOpenScheduler={() => setIsSchedulerOpen(true)}
      />

      <main>
        <HeroSection
          onInspectCaseStudy={handleInspectCaseStudyById}
          onOpenScheduler={() => setIsSchedulerOpen(true)}
        />

        <ServiceIndexSection
          briefIds={briefItems.map((i) => i.id)}
          onAddToBrief={handleAddAndOpenBrief}
        />

        <PortfolioSection
          selectedCaseStudy={selectedCaseStudy}
          onSelectCaseStudy={setSelectedCaseStudy}
          onBookSimilarShoot={handleAddAndOpenBrief}
        />

        <PricingConfigurator
          briefItems={briefItems}
          onToggleBriefItem={handleToggleBriefItem}
          onUpsertMetaPlan={handleAddAndOpenBrief}
          onOpenBrief={() => setIsBriefOpen(true)}
        />

        <ProcessFounderReviews
          onOpenScheduler={() => setIsSchedulerOpen(true)}
        />

        <FaqContactSection
          briefCount={briefItems.length}
          onOpenBrief={() => setIsBriefOpen(true)}
          onOpenScheduler={() => setIsSchedulerOpen(true)}
        />
      </main>

      <Footer
        briefCount={briefItems.length}
        onOpenBrief={() => setIsBriefOpen(true)}
        onOpenScheduler={() => setIsSchedulerOpen(true)}
      />

      <BriefDrawer
        isOpen={isBriefOpen}
        onClose={() => setIsBriefOpen(false)}
        items={briefItems}
        onRemoveItem={handleRemoveBriefItem}
        onClearAll={handleClearBrief}
      />

      <CallSchedulerModal
        isOpen={isSchedulerOpen}
        onClose={() => setIsSchedulerOpen(false)}
      />
    </div>
  );
}
