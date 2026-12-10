import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Plus, X } from 'lucide-react';
import { CASE_STUDIES, formatINR } from '../data/studioData';
import { BriefItem, CaseStudy, PortfolioCategory } from '../types/studio';
import { StudioImage } from './StudioMedia';

interface PortfolioSectionProps {
  selectedCaseStudy: CaseStudy | null;
  onSelectCaseStudy: (study: CaseStudy | null) => void;
  onBookSimilarShoot: (item: BriefItem) => void;
}

const FILTER_TABS: { label: string; category: PortfolioCategory; count: string }[] = [
  { label: 'All', category: 'All', count: '06' },
  { label: 'Reels & Video', category: 'Reels & Video', count: '02' },
  { label: 'Brand Films', category: 'Brand Films', count: '02' },
  { label: 'Product & Ads', category: 'Product & Ads', count: '02' },
];

export function PortfolioSection({
  selectedCaseStudy,
  onSelectCaseStudy,
  onBookSimilarShoot,
}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('All');

  const filteredStudies =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedCaseStudy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectCaseStudy(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCaseStudy, onSelectCaseStudy]);

  return (
    <section id="work" className="border-b border-[#111111]/12 bg-[#EBE9E1]/60 py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              Selected Work · Raipur & Chhattisgarh
            </p>
            <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
              Cinematic{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                campaigns
              </span>{' '}
              with verified outcomes.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by category"
            className="flex flex-wrap gap-1 p-1 rounded-lg border border-[#111111]/15 bg-[#FAF9F6] self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.category;
              return (
                <button
                  key={tab.category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-[#F6F5F0]'
                      : 'text-[#55544F] hover:text-[#111111]'
                  }`}
                >
                  {tab.label}{' '}
                  <span
                    className={`font-mono-tech text-[11px] ml-0.5 ${
                      isActive ? 'text-[#F6F5F0]/70' : 'text-[#55544F]/70'
                    }`}
                  >
                    [{tab.count}]
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Large 2-Column Clean Editorial Photographic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filteredStudies.map((study, idx) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: (idx % 2) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl overflow-hidden border border-[#111111]/12 bg-[#FAF9F6] hover:border-[#111111]/35 transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectCaseStudy(study)}
                className="flex flex-col flex-1 text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E85A17]"
                aria-label={`Open case study for ${study.client}: ${study.title}`}
              >
                {/* 16:10 Authentic Photograph */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE9E1] border-b border-[#111111]/10">
                  <StudioImage
                    src={study.image}
                    alt={`${study.client} — ${study.title}`}
                    fallbackTitle={study.client}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="font-mono-tech text-[11px] text-[#F6F5F0] bg-[#111111]/78 backdrop-blur-sm px-2.5 py-1 rounded">
                      {study.index} · {study.category}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[#F6F5F0] bg-[#111111]/78 backdrop-blur-sm px-2.5 py-1 rounded">
                      {study.year}
                    </span>
                  </div>
                </div>

                {/* Project Info & Result Footer */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6">
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-1.5">
                      {study.client} · {study.location}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#181715] leading-snug group-hover:text-[#E85A17] transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-sm text-[#55544F] mt-2 line-clamp-2 leading-relaxed">
                      {study.brief}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-[#111111]/10 flex items-end justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-xl sm:text-2xl font-semibold text-[#181715]">
                        {study.headlineMetric}
                      </p>
                      <p className="text-xs text-[#55544F] mt-0.5">
                        {study.headlineMetricLabel}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#181715] group-hover:text-[#E85A17] shrink-0 transition-colors">
                      <span>Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Light Editorial Case Study Modal */}
      {selectedCaseStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/65 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          onClick={() => onSelectCaseStudy(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl bg-[#F6F5F0] border border-[#111111]/20 text-[#111111]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="sticky top-0 z-20 bg-[#F6F5F0]/95 backdrop-blur-md border-b border-[#111111]/12 px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 font-mono-tech text-[11px]">
                <span className="text-[#E85A17] font-semibold">
                  CASE STUDY [{selectedCaseStudy.index}]
                </span>
                <span className="text-[#55544F] hidden sm:inline">·</span>
                <span className="text-[#55544F] hidden sm:inline">
                  {selectedCaseStudy.format}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onSelectCaseStudy(null)}
                className="inline-flex items-center justify-center w-8 h-8 border border-[#111111]/20 hover:bg-[#111111] hover:text-[#F6F5F0] rounded-md transition-colors cursor-pointer"
                aria-label="Close case study modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Hero Split */}
            <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#111111]/12">
              <div className="md:col-span-7 aspect-[16/11] bg-[#EBE9E1] border-b md:border-b-0 md:border-r border-[#111111]/12 overflow-hidden">
                <StudioImage
                  src={selectedCaseStudy.image}
                  alt={`${selectedCaseStudy.client} — ${selectedCaseStudy.title}`}
                  fallbackTitle={selectedCaseStudy.client}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-[#EBE9E1]/65">
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-2">
                    {selectedCaseStudy.client} · {selectedCaseStudy.location}
                  </p>
                  <h3
                    id="case-study-modal-title"
                    className="font-display text-xl sm:text-2xl font-semibold text-[#111111] leading-snug mb-5"
                  >
                    {selectedCaseStudy.title}
                  </h3>
                </div>

                <div className="border-t border-[#111111]/15 pt-5">
                  <p className="font-mono-tech text-3xl font-semibold text-[#E85A17]">
                    {selectedCaseStudy.headlineMetric}
                  </p>
                  <p className="text-xs font-medium text-[#111111] mt-1 mb-5">
                    {selectedCaseStudy.headlineMetricLabel}
                  </p>

                  <div className="grid grid-cols-3 gap-3 border-t border-[#111111]/15 pt-4">
                    {selectedCaseStudy.secondaryMetrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-mono-tech text-sm font-semibold text-[#111111]">
                          {m.value}
                        </p>
                        <p className="text-[11px] text-[#55544F]">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Brief & Production Execution */}
            <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#111111]/12 bg-[#FAF9F6]">
              <div className="p-6 sm:p-7 border-b md:border-b-0 md:border-r border-[#111111]/12">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F] mb-2.5">
                  01. The Brief
                </h4>
                <p className="text-sm text-[#111111] leading-relaxed">
                  {selectedCaseStudy.brief}
                </p>
              </div>
              <div className="p-6 sm:p-7">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F] mb-2.5">
                  02. Production Execution
                </h4>
                <p className="text-sm text-[#111111] leading-relaxed">
                  {selectedCaseStudy.execution}
                </p>
              </div>
            </div>

            {/* Deliverables & Measured Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 border-b border-[#111111]/12">
              <div className="p-6 sm:p-7 border-b md:border-b-0 md:border-r border-[#111111]/12 bg-[#EBE9E1]/45">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F] mb-3.5">
                  03. Deliverables
                </h4>
                <ul className="space-y-2.5 text-sm text-[#111111]">
                  {selectedCaseStudy.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#111111] shrink-0 mt-0.5"
                        strokeWidth={2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-7 bg-[#FAF9F6]">
                <h4 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F] mb-3.5">
                  04. Measured Results
                </h4>
                <ul className="space-y-2.5 text-sm text-[#111111]">
                  {selectedCaseStudy.results.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="font-mono-tech text-xs text-[#E85A17] font-semibold mt-0.5 shrink-0"
                        aria-hidden="true"
                      >
                        →
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Modal Footer CTA */}
            <div className="p-6 sm:px-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#EBE9E1]/80">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                  Recommended Studio Package
                </p>
                <p className="font-display text-base font-semibold text-[#111111] mt-0.5">
                  {selectedCaseStudy.recommendedBriefItem.name} ·{' '}
                  <span className="font-mono-tech text-sm">
                    {formatINR(selectedCaseStudy.recommendedBriefItem.price)}
                    {selectedCaseStudy.recommendedBriefItem.billing === 'monthly'
                      ? '/mo'
                      : ' one-time'}
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onBookSimilarShoot(selectedCaseStudy.recommendedBriefItem);
                  onSelectCaseStudy(null);
                }}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Book a Similar Shoot</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
