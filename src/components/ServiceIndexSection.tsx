import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/studioData';
import { StudioImage } from './StudioMedia';

interface ServiceIndexSectionProps {
  briefIds: string[];
  onSelectService: (serviceId: string) => void;
  onOpenWebsiteManagement: () => void;
}

export function ServiceIndexSection({
  briefIds,
  onSelectService,
  onOpenWebsiteManagement,
}: ServiceIndexSectionProps) {
  return (
    <section
      id="services"
      className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-24"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              Capabilities · 01 to 08
            </p>
            <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
              Full-stack studio{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                services
              </span>{' '}
              built to convert.
            </h2>
          </div>

          <div className="space-y-3 max-w-md">
            <p className="text-sm sm:text-[15px] text-[#55544F] leading-relaxed">
              From commercial reels and Meta lead funnels to Website Development,
              UI/UX Design, and ongoing Website Management—open any service to
              read its complete dedicated guide.
            </p>
            <button
              type="button"
              onClick={onOpenWebsiteManagement}
              className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold text-[#E85A17] hover:text-[#181715] transition-colors cursor-pointer"
            >
              <span>Explore Website Management &amp; Maintenance Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 8 Clean Light Elevated Capability Cards (2 balanced rows of 4 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {SERVICES_LIST.map((service, idx) => {
            const isAdded = briefIds.includes(service.briefItem.id);
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.45,
                  delay: (idx % 4) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group rounded-xl overflow-hidden border border-[#111111]/12 bg-[#FAF9F6] hover:border-[#111111]/35 transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectService(service.id)}
                  className="flex flex-col flex-1 text-left w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E85A17]"
                  aria-label={`Open dedicated service page for ${service.title}`}
                >
                  {/* Card Thumbnail */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EBE9E1] border-b border-[#111111]/10">
                    <StudioImage
                      src={service.previewImage}
                      alt={service.title}
                      fallbackTitle={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3.5 font-mono-tech text-[11px] font-medium text-[#F6F5F0] bg-[#111111]/82 backdrop-blur-sm px-2.5 py-0.5 rounded">
                      {service.number}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col flex-1 justify-between gap-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px] text-[#55544F] mb-2">
                        <span className="truncate">
                          {service.billing === 'monthly' ? 'Retainer' : 'Project'}
                        </span>
                        <span className="text-[#181715] font-semibold shrink-0">
                          {service.startingPrice}
                        </span>
                      </div>

                      <h3 className="font-display text-[17px] font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors leading-snug">
                        {service.title}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-[#55544F] mt-2 leading-relaxed">
                        {service.subtitle}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#111111]/10 flex items-center justify-between text-xs">
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                        {isAdded ? 'In Brief' : 'Full Page'}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors">
                        <span>Explore</span>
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
    </section>
  );
}
