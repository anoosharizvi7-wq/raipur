import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  PRICING_PLANS,
  WEBSITE_MANAGEMENT_DATA,
  formatINR,
} from '../data/studioData';
import { BriefItem, PricingPlan } from '../types/studio';
import { StudioImage } from './StudioMedia';

interface WebsiteManagementPageProps {
  briefIds: string[];
  onNavigateHome: (section?: string) => void;
  onSelectService: (serviceId: string) => void;
  onToggleBriefItem: (item: BriefItem) => void;
  onOpenBrief: () => void;
  onOpenScheduler: () => void;
}

export function WebsiteManagementPage({
  briefIds,
  onNavigateHome,
  onSelectService,
  onToggleBriefItem,
  onOpenBrief,
  onOpenScheduler,
}: WebsiteManagementPageProps) {
  const websitePlans = PRICING_PLANS.filter((p) => p.group === 'websites');

  const handlePlanToggle = (plan: PricingPlan) => {
    onToggleBriefItem({
      id: plan.id,
      name: plan.name,
      category:
        plan.id === 'web-care-retainer' ? 'Website Management' : 'Websites',
      price: plan.price,
      billing: plan.billing,
      summary: plan.features.slice(0, 3).join(', '),
    });
  };

  return (
    <div className="bg-[#F6F5F0] text-[#111111]">
      {/* Breadcrumb Bar */}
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
            <span className="text-[#E85A17] font-semibold">
              Website Management &amp; Digital Engineering
            </span>
          </div>

          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#181715] hover:text-[#E85A17] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      {/* Hero Split */}
      <section className="border-b border-[#111111]/12 py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold">
              {WEBSITE_MANAGEMENT_DATA.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-[2.3rem] lg:text-[2.6rem] font-bold uppercase tracking-[-0.025em] text-[#181715] leading-[1.1] text-balance">
              Complete{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                website management
              </span>
              , UI/UX &amp; maintenance.
            </h1>

            <div className="space-y-4 text-sm sm:text-[15px] text-[#55544F] leading-relaxed">
              {WEBSITE_MANAGEMENT_DATA.introParagraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenScheduler}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
              >
                <span>Book a Free Website &amp; UX Audit</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <a
                href="#website-plans"
                className="inline-flex items-center justify-center h-11 px-5 border border-[#181715]/25 bg-[#FAF9F6] hover:border-[#181715] text-[#181715] text-xs font-semibold tracking-wide rounded-md transition-colors"
              >
                View Transparent Rates
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#FAF9F6]">
              <div className="aspect-[16/10] w-full bg-[#EBE9E1] overflow-hidden">
                <StudioImage
                  src="/src/assets/images/web_management_ops_1796927372659.jpg"
                  alt="Raipur Promo website management operations workspace tracking uptime and Core Web Vitals"
                  fallbackTitle="Website Management Operations"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-5 py-3.5 border-t border-[#111111]/10 flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[#55544F]">
                <span>UPTIME · SECURITY · SPEED · CONTENT OPS</span>
                <span className="text-[#E85A17] font-semibold">RAIPUR STUDIO</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 01: Why Ongoing Website Management Is Critical */}
      <section className="border-b border-[#111111]/12 bg-[#FAF9F6] py-16 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
                01. Strategic Importance
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15]">
                Why ongoing{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  management
                </span>{' '}
                matters after launch.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15px] text-[#55544F] leading-relaxed">
              {WEBSITE_MANAGEMENT_DATA.importanceBody.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WEBSITE_MANAGEMENT_DATA.importanceStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#111111]/12 bg-[#F6F5F0] p-6 space-y-2"
              >
                <p className="font-mono-tech text-2xl sm:text-3xl font-semibold text-[#E85A17]">
                  {stat.value}
                </p>
                <h3 className="font-display text-base font-semibold text-[#181715]">
                  {stat.label}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#55544F] leading-relaxed">
                  {stat.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 02: Four Integrated Digital Disciplines */}
      <section className="border-b border-[#111111]/12 bg-[#EBE9E1]/55 py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              02. Four Core Disciplines
            </p>
            <h2 className="font-display text-2xl sm:text-[1.95rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15]">
              Management, development,{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                UI/UX
              </span>{' '}
              &amp; maintenance under one roof.
            </h2>
          </div>

          <div className="space-y-8">
            {WEBSITE_MANAGEMENT_DATA.pillars.map((pillar, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={pillar.id}
                  className="rounded-xl overflow-hidden border border-[#111111]/14 bg-[#FAF9F6] grid grid-cols-1 lg:grid-cols-12"
                >
                  <div
                    className={`lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#EBE9E1] overflow-hidden ${
                      reversed
                        ? 'lg:order-2 lg:border-l border-b lg:border-b-0 border-[#111111]/12'
                        : 'lg:border-r border-b lg:border-b-0 border-[#111111]/12'
                    }`}
                  >
                    <StudioImage
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fallbackTitle={pillar.title}
                      className="w-full h-full object-cover min-h-[260px]"
                    />
                  </div>

                  <div
                    className={`lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 ${
                      reversed ? 'lg:order-1' : ''
                    }`}
                  >
                    <div>
                      <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E85A17] font-semibold mb-2">
                        Discipline {pillar.number}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.015em] text-[#181715]">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-medium text-[#181715]/80 mt-1.5">
                        {pillar.tagline}
                      </p>
                      <p className="text-sm text-[#55544F] mt-4 leading-relaxed">
                        {pillar.summary}
                      </p>

                      <ul className="mt-5 pt-5 border-t border-[#111111]/10 space-y-2.5 text-sm text-[#181715]">
                        {pillar.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#E85A17] shrink-0 mt-0.5"
                              strokeWidth={2.2}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectService(pillar.serviceId)}
                        className="inline-flex items-center gap-2 h-10 px-4 border border-[#181715]/25 bg-[#F6F5F0] hover:bg-[#181715] hover:text-[#FAF9F6] hover:border-[#181715] text-[#181715] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                      >
                        <span>Open Dedicated Service Page</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 03: Detailed Core Features */}
      <section className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
                03. Included Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-[1.95rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15]">
                Core website management{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  features
                </span>
                .
              </h2>
            </div>
            <p className="text-sm text-[#55544F] max-w-md leading-relaxed">
              Every managed website runs on documented engineering checklists—not
              occasional ad-hoc fixes after something breaks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WEBSITE_MANAGEMENT_DATA.coreFeatures.map((feat, idx) => (
              <div
                key={feat.title}
                className="rounded-xl border border-[#111111]/12 bg-[#FAF9F6] p-6 sm:p-7 space-y-3"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#E85A17] font-semibold">
                  <span>FEATURE {String(idx + 1).padStart(2, '0')}</span>
                  <ShieldCheck className="w-4 h-4 text-[#181715]/60" />
                </div>
                <h3 className="font-display text-lg font-semibold text-[#181715] leading-snug">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#55544F] leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: Business Benefits */}
      <section className="border-b border-[#111111]/12 bg-[#FAF9F6] py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              04. Measurable Impact
            </p>
            <h2 className="font-display text-2xl sm:text-[1.95rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15]">
              Direct business{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                benefits
              </span>{' '}
              for your brand.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WEBSITE_MANAGEMENT_DATA.businessBenefits.map((benefit, idx) => (
              <div
                key={benefit.title}
                className="rounded-xl border border-[#111111]/12 bg-[#F6F5F0] p-6 sm:p-8 flex gap-4 items-start"
              >
                <span className="font-mono-tech text-xs font-semibold text-[#FAF9F6] bg-[#181715] w-8 h-8 rounded-md flex items-center justify-center shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold text-[#181715]">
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
      </section>

      {/* Section 05: 5-Step Process */}
      <section className="border-b border-[#111111]/12 bg-[#EBE9E1]/55 py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-12">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              05. Execution &amp; Care Process
            </p>
            <h2 className="font-display text-2xl sm:text-[1.95rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15]">
              How we build &amp;{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                manage
              </span>{' '}
              your website.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {WEBSITE_MANAGEMENT_DATA.workflowSteps.map((step) => (
              <div
                key={step.step}
                className="rounded-xl border border-[#111111]/12 bg-[#FAF9F6] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono-tech text-[11px]">
                    <span className="font-semibold text-[#E85A17]">
                      STEP {step.step}
                    </span>
                    <span className="text-[#55544F]">{step.duration}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#181715] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[#55544F] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06: Website & Management Plans */}
      <section
        id="website-plans"
        className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-24"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
                06. Transparent Studio Packages
              </p>
              <h2 className="font-display text-2xl sm:text-[1.95rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15]">
                Website build &amp;{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  care
                </span>{' '}
                plans.
              </h2>
            </div>

            <button
              type="button"
              onClick={onOpenBrief}
              className="inline-flex items-center gap-2 h-10 px-5 bg-[#181715] hover:bg-[#E85A17] text-[#FAF9F6] text-xs font-semibold rounded-md transition-colors self-start md:self-auto cursor-pointer"
            >
              <span>Review Project Brief [{briefIds.length}]</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {websitePlans.map((plan) => {
              const isAdded = briefIds.includes(plan.id);
              return (
                <div
                  key={plan.id}
                  className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between border ${
                    plan.popular
                      ? 'bg-[#EBE9E1]/80 border-[#111111]/35'
                      : 'bg-[#FAF9F6] border-[#111111]/12'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono-tech text-[11px] mb-4">
                      <span className="text-[#55544F]">{plan.code}</span>
                      <span className="text-[#E85A17] font-semibold">
                        {plan.turnaround}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#181715]">
                      {plan.name}
                    </h3>
                    <p className="text-sm text-[#55544F] mt-1.5 leading-relaxed">
                      {plan.tagline}
                    </p>

                    <div className="my-5 py-4 border-y border-[#111111]/12">
                      <span className="font-mono-tech text-2xl sm:text-3xl font-semibold text-[#181715]">
                        {formatINR(plan.price)}
                      </span>
                      <span className="font-mono-tech text-xs text-[#55544F] ml-1.5">
                        {plan.billing === 'monthly' ? '/mo' : 'one-time'}
                      </span>
                    </div>

                    <ul className="space-y-2.5 text-sm text-[#181715] mb-7">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-[#E85A17] shrink-0 mt-0.5"
                            strokeWidth={2}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePlanToggle(plan)}
                    className={`w-full h-11 px-4 flex items-center justify-center gap-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      isAdded
                        ? 'bg-[#181715] text-[#FAF9F6] hover:bg-[#55544F]'
                        : plan.popular
                        ? 'bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6]'
                        : 'border border-[#181715]/25 bg-[#FAF9F6] hover:bg-[#181715] hover:text-[#FAF9F6] text-[#181715]'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Brief — Click to Remove</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add {plan.name} to Brief</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section className="bg-[#181715] text-[#FAF9F6] py-14 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FF8A4C]">
              Ready to Upgrade Your Digital Storefront?
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em]">
              Let’s audit your website &amp; map a{' '}
              <span className="font-editorial-italic text-[#FF8A4C] text-[1.06em]">
                conversion
              </span>{' '}
              plan.
            </h2>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenScheduler}
              className="h-11 px-6 bg-[#E85A17] hover:bg-[#FAF9F6] text-[#FAF9F6] hover:text-[#181715] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
            >
              Book a Strategy Call
            </button>
            <button
              type="button"
              onClick={onOpenBrief}
              className="h-11 px-5 border border-[#FAF9F6]/25 hover:border-[#FAF9F6] text-[#FAF9F6] text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              Open Project Brief [{briefIds.length}]
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
