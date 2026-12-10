import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { WEBSITE_MANAGEMENT_DATA } from '../data/studioData';
import { StudioImage } from './StudioMedia';

interface WebsiteManagementSectionProps {
  onOpenWebsiteManagement: () => void;
  onSelectService: (serviceId: string) => void;
  onOpenScheduler: () => void;
}

export function WebsiteManagementSection({
  onOpenWebsiteManagement,
  onSelectService,
  onOpenScheduler,
}: WebsiteManagementSectionProps) {
  return (
    <section
      id="website-management"
      className="border-b border-[#111111]/12 bg-[#FAF9F6] py-16 sm:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              {WEBSITE_MANAGEMENT_DATA.eyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.1rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
              Websites designed, engineered &amp;{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                managed
              </span>{' '}
              to perform every day.
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-[15px] text-[#55544F] leading-relaxed">
              {WEBSITE_MANAGEMENT_DATA.introParagraphs[0]}
            </p>
            <div>
              <button
                type="button"
                onClick={onOpenWebsiteManagement}
                className="inline-flex items-center gap-2 h-10 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
              >
                <span>Explore Complete Website Management Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 4 Illustrated Pillars Grid: Management, Development, UI/UX, Maintenance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {WEBSITE_MANAGEMENT_DATA.pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: (idx % 2) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group rounded-xl overflow-hidden border border-[#111111]/12 bg-[#F6F5F0] hover:border-[#111111]/35 transition-colors flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectService(pillar.serviceId)}
                className="flex flex-col flex-1 text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E85A17]"
                aria-label={`Open dedicated service page for ${pillar.title}`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE9E1] border-b border-[#111111]/10">
                  <StudioImage
                    src={pillar.image}
                    alt={pillar.imageAlt}
                    fallbackTitle={pillar.title}
                    className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 left-4 font-mono-tech text-[11px] font-medium text-[#F6F5F0] bg-[#111111]/82 backdrop-blur-sm px-2.5 py-1 rounded">
                    PILLAR {pillar.number}
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="font-mono-tech text-[11px] text-[#E85A17] mt-1">
                      {pillar.tagline}
                    </p>
                    <p className="text-sm text-[#55544F] mt-3 leading-relaxed">
                      {pillar.summary}
                    </p>

                    <ul className="mt-4 pt-4 border-t border-[#111111]/10 space-y-2 text-xs sm:text-[13px] text-[#181715]">
                      {pillar.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check
                            className="w-3.5 h-3.5 text-[#E85A17] shrink-0 mt-0.5"
                            strokeWidth={2.2}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-[#111111]/10 flex items-center justify-between text-xs">
                    <span className="font-mono-tech text-[11px] text-[#55544F]">
                      Dedicated Service Page
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors">
                      <span>Read Full Scope</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </div>

        {/* Why Website Management Matters + 4 KPI Strip */}
        <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#EBE9E1]/70">
          <div className="p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-[#111111]/12">
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#E85A17] font-semibold mb-2.5">
                Why It Matters
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#181715] leading-snug">
                Why ongoing{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  website care
                </span>{' '}
                protects every marketing rupee.
              </h3>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15px] text-[#55544F] leading-relaxed">
              <p>{WEBSITE_MANAGEMENT_DATA.importanceBody[0]}</p>
              <p>{WEBSITE_MANAGEMENT_DATA.importanceBody[1]}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#111111]/12 bg-[#FAF9F6]">
            {WEBSITE_MANAGEMENT_DATA.importanceStats.map((stat) => (
              <div key={stat.label} className="p-6 space-y-2">
                <p className="font-mono-tech text-2xl sm:text-[1.75rem] font-semibold text-[#181715]">
                  {stat.value}
                </p>
                <p className="font-display text-sm font-semibold text-[#181715]">
                  {stat.label}
                </p>
                <p className="text-xs text-[#55544F] leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="px-6 sm:px-8 py-5 bg-[#181715] text-[#FAF9F6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#FF8A4C]">
                Complete Features, Benefits &amp; 5-Step Process
              </p>
              <p className="text-sm text-[#FAF9F6]/85 mt-0.5">
                Inspect our full Website Management, Development, UI/UX &amp;
                Maintenance guide on its dedicated page.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenWebsiteManagement}
                className="h-10 px-4 bg-[#E85A17] hover:bg-[#FAF9F6] text-[#FAF9F6] hover:text-[#181715] text-xs font-semibold rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Open Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenScheduler}
                className="h-10 px-4 border border-[#FAF9F6]/25 hover:border-[#FAF9F6] text-[#FAF9F6] text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                Book Site Audit
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
