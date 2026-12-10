import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/studioData';
import { PortfolioCategory } from '../types/studio';
import { StudioImage } from './StudioMedia';

interface PortfolioSectionProps {
  onSelectCaseStudy: (caseStudyId: string) => void;
}

const FILTER_TABS: { label: string; category: PortfolioCategory; count: string }[] = [
  { label: 'All', category: 'All', count: '06' },
  { label: 'Reels & Video', category: 'Reels & Video', count: '02' },
  { label: 'Brand Films', category: 'Brand Films', count: '02' },
  { label: 'Product & Ads', category: 'Product & Ads', count: '02' },
];

export function PortfolioSection({ onSelectCaseStudy }: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PortfolioCategory>('All');

  const filteredStudies =
    activeFilter === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.category === activeFilter);

  return (
    <section
      id="work"
      className="border-b border-[#111111]/12 bg-[#EBE9E1]/60 py-16 sm:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              Selected Work · Raipur &amp; Chhattisgarh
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
                onClick={() => onSelectCaseStudy(study.id)}
                className="flex flex-col flex-1 text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E85A17]"
                aria-label={`Open dedicated case study page for ${study.client}: ${study.title}`}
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
    </section>
  );
}
