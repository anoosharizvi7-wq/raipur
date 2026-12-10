import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
} from 'lucide-react';
import { SERVICES_LIST } from '../data/studioData';
import { BriefItem, ServiceItem } from '../types/studio';
import { StudioImage } from './StudioMedia';

interface ServiceDetailPageProps {
  service: ServiceItem;
  briefIds: string[];
  onNavigateHome: (section?: string) => void;
  onSelectService: (serviceId: string) => void;
  onOpenWebsiteManagement: () => void;
  onAddAndOpenBrief: (item: BriefItem) => void;
  onOpenBrief: () => void;
  onOpenScheduler: () => void;
}

const WEB_SERVICE_IDS = new Set([
  'srv-websites',
  'srv-uiux',
  'srv-web-management',
]);

export function ServiceDetailPage({
  service,
  briefIds,
  onNavigateHome,
  onSelectService,
  onOpenWebsiteManagement,
  onAddAndOpenBrief,
  onOpenBrief,
  onOpenScheduler,
}: ServiceDetailPageProps) {
  const isInBrief = briefIds.includes(service.briefItem.id);
  const isWebService = WEB_SERVICE_IDS.has(service.id);

  const relatedServices = SERVICES_LIST.filter(
    (item) => item.id !== service.id
  ).slice(0, 3);

  return (
    <div className="bg-[#F6F5F0] text-[#111111]">
      {/* Breadcrumb Strip */}
      <div className="border-b border-[#111111]/12 bg-[#EBE9E1]/55">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#55544F]">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hover:text-[#111111] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigateHome('services')}
              className="hover:text-[#111111] transition-colors cursor-pointer"
            >
              Services
            </button>
            <span>/</span>
            <span className="text-[#E85A17] font-semibold">{service.title}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigateHome('services')}
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#181715] hover:text-[#E85A17] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Services</span>
          </button>
        </div>
      </div>

      {/* Hero Split */}
      <section className="border-b border-[#111111]/12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold">
              Capability {service.number} · Raipur Promo Studio
            </p>
            <h1 className="font-display text-3xl sm:text-[2.25rem] lg:text-[2.55rem] font-bold uppercase tracking-[-0.025em] text-[#181715] leading-[1.1]">
              {service.title}
            </h1>
            <p className="text-base sm:text-[17px] text-[#55544F] leading-relaxed">
              {service.subtitle}
            </p>

            {/* Key Specs Box */}
            <div className="grid grid-cols-1 sm:grid-cols-2 rounded-xl border border-[#111111]/14 bg-[#FAF9F6] divide-y sm:divide-y-0 sm:divide-x divide-[#111111]/12">
              <div className="p-4 sm:p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                  Starting Investment
                </p>
                <p className="font-mono-tech text-xl font-semibold text-[#181715] mt-1">
                  {service.startingPrice}
                </p>
                <p className="font-mono-tech text-[11px] text-[#E85A17] uppercase mt-0.5">
                  {service.billing === 'monthly'
                    ? 'Monthly Retainer'
                    : 'One-Time Project'}
                </p>
              </div>
              <div className="p-4 sm:p-5">
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                  Delivery Cadence
                </p>
                <p className="text-sm font-semibold text-[#181715] mt-1 leading-snug">
                  {service.timeline}
                </p>
                <p className="text-xs text-[#55544F] mt-1">
                  Ideal for: {service.idealFor}
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              {isInBrief ? (
                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#181715] hover:bg-[#E85A17] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>In Your Brief — Review &amp; Send</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => onAddAndOpenBrief(service.briefItem)}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to Project Brief ({service.startingPrice})</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenScheduler}
                className="inline-flex items-center justify-center h-11 px-5 border border-[#181715]/25 bg-[#FAF9F6] hover:border-[#181715] text-[#181715] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
              >
                Book a Discovery Call
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#FAF9F6]">
              <div className="aspect-[16/10] w-full bg-[#EBE9E1] overflow-hidden">
                <StudioImage
                  src={service.previewImage}
                  alt={service.title}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-[#111111]/10 flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[#55544F]">
                <span>{service.previewCaption}</span>
                <span className="text-[#181715] font-semibold">
                  SPEC {service.number}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Why It Matters */}
      <section className="border-b border-[#111111]/12 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-2.5">
                01. Detailed Overview
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-snug">
                What this service{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  delivers
                </span>{' '}
                for your business.
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#55544F] leading-relaxed">
              {service.overview.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="rounded-xl border border-[#111111]/14 bg-[#EBE9E1]/65 p-6 space-y-2">
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E85A17] font-semibold">
                Why It Matters
              </p>
              <p className="text-sm sm:text-[15px] text-[#181715] leading-relaxed">
                {service.whyItMatters}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            {service.secondaryImage && (
              <div className="rounded-xl overflow-hidden border border-[#111111]/14 bg-[#EBE9E1]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <StudioImage
                    src={service.secondaryImage}
                    alt={`${service.title} — production showcase`}
                    fallbackTitle={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}

            <div className="rounded-xl border border-[#111111]/12 bg-[#F6F5F0] p-6 space-y-2">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#55544F] font-semibold">
                Studio Production Note
              </p>
              <p className="text-sm text-[#181715] leading-relaxed">
                {service.productionNotes}
              </p>
            </div>

            {isWebService && (
              <div className="rounded-xl border border-[#E85A17]/35 bg-[#181715] text-[#FAF9F6] p-6 space-y-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FF8A4C]">
                  Complete Digital Ecosystem
                </p>
                <p className="text-sm text-[#FAF9F6]/90 leading-relaxed">
                  Looking for the full breakdown of Website Management,
                  Development, UI/UX Design &amp; Ongoing Maintenance together?
                </p>
                <button
                  type="button"
                  onClick={onOpenWebsiteManagement}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF8A4C] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                >
                  <span>Open Website Management Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Core Features & Business Benefits */}
      <section className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-16">
          {/* Features */}
          <div className="space-y-8">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-2.5">
                02. Key Features
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] font-bold uppercase tracking-[-0.02em] text-[#181715]">
                Included capabilities &amp;{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  standards
                </span>
                .
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.detailedFeatures.map((feature, idx) => (
                <div
                  key={feature.title}
                  className="rounded-xl border border-[#111111]/12 bg-[#FAF9F6] p-6 sm:p-7 space-y-2.5"
                >
                  <p className="font-mono-tech text-[11px] text-[#E85A17] font-semibold">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-[#181715]">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#55544F] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div className="space-y-8 pt-6 border-t border-[#111111]/12">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-2.5">
                03. Business Benefits
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] font-bold uppercase tracking-[-0.02em] text-[#181715]">
                Outcomes you can{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  measure
                </span>
                .
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-[#111111]/12 bg-[#EBE9E1]/55 p-6 sm:p-7 flex items-start gap-3.5"
                >
                  <Check
                    className="w-5 h-5 text-[#E85A17] shrink-0 mt-0.5"
                    strokeWidth={2.2}
                  />
                  <div className="space-y-1.5">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-[#181715]">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-[#55544F] leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Execution Process & Deliverables */}
      <section className="border-b border-[#111111]/12 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-14">
          <div className="space-y-8">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-2.5">
                04. Step-By-Step Process
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] font-bold uppercase tracking-[-0.02em] text-[#181715]">
                How we execute from{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  kickoff
                </span>{' '}
                to delivery.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="rounded-xl border border-[#111111]/12 bg-[#F6F5F0] p-6 space-y-3"
                >
                  <p className="font-mono-tech text-xs font-semibold text-[#E85A17]">
                    STEP {step.step}
                  </p>
                  <h3 className="font-display text-base font-semibold text-[#181715]">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#55544F] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Exact Deliverables Box */}
          <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#181715] text-[#FAF9F6] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FF8A4C]">
                05. Exact Scope &amp; Deliverables
              </p>
              <ul className="space-y-3 text-sm sm:text-[15px] text-[#FAF9F6]">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="w-4 h-4 text-[#FF8A4C] shrink-0 mt-1"
                      strokeWidth={2.2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 bg-[#FAF9F6]/5 border-t lg:border-t-0 lg:border-l border-[#FAF9F6]/12 flex flex-col justify-between gap-6">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#FAF9F6]/65">
                  Package Starting Rate
                </p>
                <p className="font-mono-tech text-3xl font-semibold text-[#FAF9F6] mt-1">
                  {service.startingPrice}
                </p>
                <p className="text-xs text-[#FAF9F6]/70 mt-2 leading-relaxed">
                  Add this capability to your live brief to calculate your total
                  quote and send directly to our Raipur studio on WhatsApp.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    isInBrief
                      ? onOpenBrief()
                      : onAddAndOpenBrief(service.briefItem)
                  }
                  className="w-full h-11 px-5 bg-[#E85A17] hover:bg-[#FAF9F6] text-[#FAF9F6] hover:text-[#181715] text-xs font-semibold rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isInBrief ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>In Your Brief — Open Project Brief</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Add to Project Brief</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onOpenScheduler}
                  className="w-full h-10 px-5 border border-[#FAF9F6]/25 hover:border-[#FAF9F6] text-[#FAF9F6] text-xs font-medium rounded-md transition-colors cursor-pointer"
                >
                  Schedule a 20-Min Discovery Call
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-b border-[#111111]/12 bg-[#EBE9E1]/50 py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#181715]">
              Explore other studio{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                capabilities
              </span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigateHome('services')}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#181715] hover:text-[#E85A17] transition-colors cursor-pointer"
            >
              View All [08]
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <article
                key={rel.id}
                className="group rounded-xl overflow-hidden border border-[#111111]/12 bg-[#FAF9F6] hover:border-[#111111]/35 transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectService(rel.id)}
                  className="flex flex-col flex-1 text-left w-full cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EBE9E1] border-b border-[#111111]/10">
                    <StudioImage
                      src={rel.previewImage}
                      alt={rel.title}
                      fallbackTitle={rel.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[11px] text-[#55544F] mb-1">
                        {rel.number} · {rel.startingPrice}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#55544F] mt-1.5 leading-relaxed">
                        {rel.subtitle}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors">
                      <span>View Service Page</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
