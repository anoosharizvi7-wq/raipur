import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Plus, X } from 'lucide-react';
import { SERVICES_LIST } from '../data/studioData';
import { BriefItem, ServiceItem } from '../types/studio';
import { StudioImage } from './StudioMedia';

interface ServiceIndexSectionProps {
  briefIds: string[];
  onAddToBrief: (item: BriefItem) => void;
}

export function ServiceIndexSection({
  briefIds,
  onAddToBrief,
}: ServiceIndexSectionProps) {
  const [activeDrawerService, setActiveDrawerService] = useState<ServiceItem | null>(
    null
  );

  useEffect(() => {
    if (!activeDrawerService) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDrawerService(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeDrawerService]);

  const isDrawerServiceInBrief = activeDrawerService
    ? briefIds.includes(activeDrawerService.briefItem.id)
    : false;

  return (
    <section id="services" className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              Capabilities · 01 to 06
            </p>
            <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
              Full-stack studio{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                services
              </span>{' '}
              built to convert.
            </h2>
          </div>
          <p className="text-sm sm:text-[15px] text-[#55544F] max-w-md leading-relaxed">
            From scripted 4K commercial reels to Meta lead funnels and custom
            brand sites—select any capability to inspect deliverables and rates.
          </p>
        </div>

        {/* 6 Clean Light Elevated Capability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service, idx) => {
            const isAdded = briefIds.includes(service.briefItem.id);
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-xl overflow-hidden border border-[#111111]/12 bg-[#FAF9F6] hover:border-[#111111]/35 transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setActiveDrawerService(service)}
                  className="flex flex-col flex-1 text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E85A17]"
                >
                  {/* Card Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE9E1] border-b border-[#111111]/10">
                    <StudioImage
                      src={service.previewImage}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3.5 left-4 font-mono-tech text-[11px] font-medium text-[#F6F5F0] bg-[#111111]/80 backdrop-blur-sm px-2.5 py-1 rounded">
                      {service.number}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex flex-col flex-1 justify-between gap-6">
                    <div>
                      <div className="flex items-center justify-between gap-3 font-mono-tech text-[11px] text-[#55544F] mb-2.5">
                        <span className="truncate">
                          {service.timeline.split('·')[0].trim()}
                        </span>
                        <span className="text-[#181715] font-semibold shrink-0">
                          {service.startingPrice}
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors leading-snug">
                        {service.title}
                      </h3>

                      <p className="text-sm text-[#55544F] mt-2 leading-relaxed">
                        {service.subtitle}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#111111]/10 flex items-center justify-between text-xs">
                      <span className="font-mono-tech text-[11px] text-[#55544F]">
                        {isAdded ? 'Added to Brief' : 'Inspect Deliverables'}
                      </span>
                      <span className="inline-flex items-center gap-1 font-medium text-[#181715] group-hover:text-[#E85A17] transition-colors">
                        <span>Spec Sheet</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Light Warm Cream Service Specification Slide-Over Drawer */}
      {activeDrawerService && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#111111]/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-spec-drawer-title"
          onClick={() => setActiveDrawerService(null)}
        >
          <div
            className="w-full max-w-lg h-full bg-[#F6F5F0] border-l border-[#111111]/15 flex flex-col justify-between overflow-y-auto text-[#111111]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {/* Drawer Header */}
              <div className="sticky top-0 z-10 bg-[#F6F5F0]/95 backdrop-blur-md px-6 py-4 border-b border-[#111111]/12 flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[11px] font-semibold uppercase tracking-widest text-[#E85A17]">
                  Service Spec · {activeDrawerService.number}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveDrawerService(null)}
                  className="inline-flex items-center justify-center w-8 h-8 border border-[#111111]/20 hover:bg-[#111111] hover:text-[#F6F5F0] rounded-md transition-colors cursor-pointer"
                  aria-label="Close service specification drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Preview Image */}
              <div className="aspect-[16/10] w-full bg-[#EBE9E1] border-b border-[#111111]/12 overflow-hidden">
                <StudioImage
                  src={activeDrawerService.previewImage}
                  alt={activeDrawerService.title}
                  fallbackTitle={activeDrawerService.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Spec Content */}
              <div className="p-6 sm:p-7 space-y-6">
                <div>
                  <h3
                    id="service-spec-drawer-title"
                    className="font-display text-xl sm:text-2xl font-semibold text-[#111111] leading-snug"
                  >
                    {activeDrawerService.title}
                  </h3>
                  <p className="text-sm text-[#55544F] mt-1.5 leading-relaxed">
                    {activeDrawerService.subtitle}
                  </p>
                </div>

                {/* Key Metadata Grid */}
                <div className="grid grid-cols-2 rounded-lg border border-[#111111]/15 bg-[#EBE9E1]/65 divide-x divide-[#111111]/12">
                  <div className="p-4">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                      Starting Rate
                    </p>
                    <p className="font-mono-tech text-base font-semibold text-[#111111] mt-1">
                      {activeDrawerService.startingPrice}
                    </p>
                  </div>
                  <div className="p-4">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                      Billing Model
                    </p>
                    <p className="font-mono-tech text-xs font-medium uppercase text-[#111111] mt-1.5">
                      {activeDrawerService.billing === 'monthly'
                        ? 'Monthly Retainer'
                        : 'One-Time Project'}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 border-t border-[#111111]/12 pt-5">
                  <div>
                    <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-1">
                      Shoot & Delivery Timeline
                    </h4>
                    <p className="text-sm font-medium text-[#111111]">
                      {activeDrawerService.timeline}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-1">
                      Ideal Client Profile
                    </h4>
                    <p className="text-sm font-medium text-[#111111]">
                      {activeDrawerService.idealFor}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#111111]/12 pt-5">
                  <h4 className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-3">
                    Exact Deliverables
                  </h4>
                  <ul className="space-y-2.5 text-sm text-[#111111]">
                    {activeDrawerService.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#E85A17] shrink-0 mt-0.5"
                          strokeWidth={2}
                        />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-lg bg-[#EBE9E1]/70 border border-[#111111]/12 text-sm text-[#55544F] leading-relaxed">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#111111] font-semibold mb-1">
                    Production Note
                  </p>
                  {activeDrawerService.productionNotes}
                </div>
              </div>
            </div>

            {/* Sticky Bottom CTA */}
            <div className="sticky bottom-0 bg-[#FAF9F6] border-t border-[#111111]/12 p-5 sm:p-6">
              <button
                type="button"
                onClick={() => {
                  onAddToBrief(activeDrawerService.briefItem);
                  setActiveDrawerService(null);
                }}
                className={`w-full h-11 px-5 flex items-center justify-center gap-2 text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer ${
                  isDrawerServiceInBrief
                    ? 'bg-[#181715] text-[#FAF9F6] hover:bg-[#E85A17]'
                    : 'bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6]'
                }`}
              >
                {isDrawerServiceInBrief ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>In Your Brief — Open Drawer</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to My Brief ({activeDrawerService.startingPrice})</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
