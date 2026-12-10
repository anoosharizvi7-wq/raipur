import { useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, SlidersHorizontal } from 'lucide-react';
import {
  AD_INDUSTRY_BENCHMARKS,
  PRICING_PLANS,
  formatINR,
} from '../data/studioData';
import { AdIndustryKey, BriefItem, PricingPlan, PricingTab } from '../types/studio';

interface PricingConfiguratorProps {
  briefItems: BriefItem[];
  onToggleBriefItem: (item: BriefItem) => void;
  onUpsertMetaPlan: (item: BriefItem) => void;
  onOpenBrief: () => void;
}

const PRICING_TABS: { id: PricingTab; label: string }[] = [
  { id: 'all', label: 'All Plans' },
  { id: 'content', label: 'Content Retainers' },
  { id: 'ads', label: 'Meta Ads Simulator' },
  { id: 'websites', label: 'Websites' },
];

function formatImpressions(count: number): string {
  if (count >= 100000) {
    return `${(count / 100000).toFixed(1)}L`;
  }
  return `${Math.round(count / 1000)}K`;
}

export function PricingConfigurator({
  briefItems,
  onToggleBriefItem,
  onUpsertMetaPlan,
  onOpenBrief,
}: PricingConfiguratorProps) {
  const [activeTab, setActiveTab] = useState<PricingTab>('all');
  const [adBudget, setAdBudget] = useState<number>(25000);
  const [industryKey, setIndustryKey] = useState<AdIndustryKey>('automotive');

  const selectedIndustry = useMemo(
    () =>
      AD_INDUSTRY_BENCHMARKS.find((b) => b.key === industryKey) ||
      AD_INDUSTRY_BENCHMARKS[0],
    [industryKey]
  );

  const simulation = useMemo(() => {
    const minImpressions = Math.round((adBudget / selectedIndustry.cpmMax) * 1000);
    const maxImpressions = Math.round((adBudget / selectedIndustry.cpmMin) * 1000);
    const minLeads = Math.max(12, Math.floor(adBudget / selectedIndustry.cplMax));
    const maxLeads = Math.max(minLeads + 8, Math.round(adBudget / selectedIndustry.cplMin));
    return {
      impressionsRange: `${formatImpressions(minImpressions)} – ${formatImpressions(maxImpressions)}`,
      cplRange: `${formatINR(selectedIndustry.cplMin)} – ${formatINR(selectedIndustry.cplMax)}`,
      leadsRange: `${minLeads} – ${maxLeads}`,
    };
  }, [adBudget, selectedIndustry]);

  const briefIdSet = useMemo(
    () => new Set(briefItems.map((i) => i.id)),
    [briefItems]
  );

  const existingMetaItem = useMemo(
    () => briefItems.find((i) => i.id === 'meta-ads-mgmt'),
    [briefItems]
  );

  const contentPlans = PRICING_PLANS.filter((p) => p.group === 'content');
  const websitePlans = PRICING_PLANS.filter((p) => p.group === 'websites');

  const showContent = activeTab === 'all' || activeTab === 'content';
  const showAds = activeTab === 'all' || activeTab === 'ads';
  const showWebsites = activeTab === 'all' || activeTab === 'websites';

  const monthlyTotal = briefItems
    .filter((i) => i.billing === 'monthly')
    .reduce((sum, i) => sum + i.price, 0);
  const oneTimeTotal = briefItems
    .filter((i) => i.billing === 'one-time')
    .reduce((sum, i) => sum + i.price, 0);

  const handlePlanAction = (plan: PricingPlan) => {
    const item: BriefItem = {
      id: plan.id,
      name: plan.name,
      category:
        plan.group === 'content'
          ? 'Content Retainers'
          : plan.id === 'web-care-retainer'
          ? 'Website Management'
          : 'Websites',
      price: plan.price,
      billing: plan.billing,
      summary: plan.features.slice(0, 3).join(', '),
    };
    onToggleBriefItem(item);
  };

  const handleAddMetaToBrief = () => {
    onUpsertMetaPlan({
      id: 'meta-ads-mgmt',
      name: 'Meta Performance Ads Management',
      category: 'Meta Ads',
      price: 5000,
      billing: 'monthly',
      summary: `${selectedIndustry.label} lead funnel · Est. ${simulation.leadsRange} leads/mo`,
      metaAdBudget: adBudget,
      metaIndustry: selectedIndustry.label,
    });
  };

  const isMetaSameConfig =
    existingMetaItem &&
    existingMetaItem.metaAdBudget === adBudget &&
    existingMetaItem.metaIndustry === selectedIndustry.label;

  return (
    <section id="pricing" className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-24">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
        {/* Section Header + Tabs */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
              Growth Plan & ROI Configurator · Transparent Raipur Rates
            </p>
            <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
              Build your custom{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                growth
              </span>{' '}
              package.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter pricing categories"
            className="flex flex-wrap gap-1 p-1 rounded-lg border border-[#111111]/15 bg-[#FAF9F6] self-start xl:self-auto"
          >
            {PRICING_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-[#F6F5F0]'
                      : 'text-[#55544F] hover:text-[#111111]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 1. Content Retainers */}
        {showContent && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[#55544F]">
              <span className="uppercase tracking-wider text-[#111111] font-semibold">
                01. Monthly Content Retainers
              </span>
              <span className="hidden sm:inline">
                Month-to-month · Cancel with 15 days notice
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contentPlans.map((plan) => {
                const isAdded = briefIdSet.has(plan.id);
                return (
                  <div
                    key={plan.id}
                    className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between border transition-colors ${
                      plan.popular
                        ? 'bg-[#EBE9E1]/80 border-[#111111]/35'
                        : 'bg-[#FAF9F6] border-[#111111]/12'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-4 mb-5 font-mono-tech text-[11px]">
                        <span className="text-[#55544F]">{plan.code}</span>
                        {plan.popular ? (
                          <span className="font-semibold text-[#E85A17] uppercase tracking-wider">
                            Most Popular
                          </span>
                        ) : (
                          <span className="text-[#55544F]">{plan.turnaround}</span>
                        )}
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111111]">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-[#55544F] mt-1.5 leading-relaxed">
                        {plan.tagline}
                      </p>

                      <div className="my-6 py-5 border-y border-[#111111]/12 flex items-baseline justify-between gap-4">
                        <div>
                          <span className="font-mono-tech text-2xl sm:text-3xl font-semibold text-[#111111]">
                            {formatINR(plan.price)}
                          </span>
                          <span className="font-mono-tech text-xs text-[#55544F] ml-1.5">
                            /mo
                          </span>
                        </div>
                        <span className="font-mono-tech text-[11px] text-[#55544F]">
                          {plan.turnaround}
                        </span>
                      </div>

                      <ul className="space-y-3 text-sm text-[#111111] mb-8">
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
                      onClick={() => handlePlanAction(plan)}
                      className={`w-full h-11 px-5 flex items-center justify-center gap-2 text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#181715] text-[#FAF9F6] hover:bg-[#55544F]'
                          : plan.popular
                          ? 'bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6]'
                          : 'border border-[#111111]/25 bg-[#FAF9F6] hover:bg-[#181715] hover:text-[#FAF9F6] hover:border-[#181715] text-[#181715]'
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
        )}

        {/* 2. Meta Performance Ads + Interactive ROI Simulator */}
        {showAds && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[#55544F]">
              <span className="uppercase tracking-wider text-[#111111] font-semibold">
                02. Meta Performance Ads & Raipur ROI Simulator
              </span>
              <span className="text-[#E85A17] font-semibold">
                Flat ₹5,000/mo management fee
              </span>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#FAF9F6] grid grid-cols-1 lg:grid-cols-12">
              {/* Left Simulator Controls (7 Cols) */}
              <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 lg:border-r border-[#111111]/12 flex flex-col justify-between gap-7">
                <div>
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#E85A17] font-medium mb-2">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>Interactive Raipur Lead Calculator</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#111111]">
                    Meta Performance Ads
                  </h3>
                  <p className="text-sm text-[#55544F] mt-1.5 max-w-xl leading-relaxed">
                    Choose your industry and monthly Meta ad budget to forecast
                    Raipur impressions, cost-per-lead, and monthly inquiries. Ad
                    spend goes 100% directly to Meta.
                  </p>
                </div>

                {/* Industry Selector */}
                <div>
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-3">
                    Select Your Industry
                  </p>
                  <div
                    role="radiogroup"
                    aria-label="Select business industry for Meta Ads simulation"
                    className="flex flex-wrap gap-2"
                  >
                    {AD_INDUSTRY_BENCHMARKS.map((ind) => {
                      const active = ind.key === industryKey;
                      return (
                        <button
                          key={ind.key}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => setIndustryKey(ind.key)}
                          className={`px-3.5 py-2 border text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            active
                              ? 'bg-[#111111] text-[#F6F5F0] border-[#111111]'
                              : 'bg-[#EBE9E1]/70 text-[#55544F] border-[#111111]/15 hover:text-[#111111] hover:border-[#111111]/40'
                          }`}
                        >
                          {ind.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Range Slider */}
                <div className="p-5 sm:p-6 rounded-lg border border-[#111111]/12 bg-[#EBE9E1]/65">
                  <div className="flex items-baseline justify-between gap-4 mb-4">
                    <label
                      htmlFor="meta-ad-budget-slider"
                      className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F]"
                    >
                      Monthly Meta Ad Budget
                    </label>
                    <span className="font-mono-tech text-xl sm:text-2xl font-semibold text-[#111111]">
                      {formatINR(adBudget)}
                      <span className="text-xs text-[#55544F] font-normal ml-1">
                        /mo
                      </span>
                    </span>
                  </div>

                  <input
                    id="meta-ad-budget-slider"
                    type="range"
                    min={5000}
                    max={100000}
                    step={5000}
                    value={adBudget}
                    onChange={(e) => setAdBudget(Number(e.target.value))}
                    className="studio-range"
                  />

                  <div className="flex items-center justify-between font-mono-tech text-[10px] text-[#55544F] mt-3">
                    <span>₹5,000</span>
                    <span>₹25,000</span>
                    <span>₹50,000</span>
                    <span>₹75,000</span>
                    <span>₹1,00,000</span>
                  </div>
                </div>

                <div className="text-xs text-[#55544F] leading-relaxed border-t border-[#111111]/10 pt-4">
                  <span className="font-mono-tech uppercase text-[#111111] font-semibold mr-2">
                    Winning Angle ({selectedIndustry.label}):
                  </span>
                  {selectedIndustry.sampleHook}. {selectedIndustry.conversionNote}
                </div>
              </div>

              {/* Right Calculated Projections Panel (5 Cols — Crisp Charcoal Accent Panel) */}
              <div className="lg:col-span-5 bg-[#111111] text-[#F6F5F0] p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-7">
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px] pb-3.5 border-b border-[#F6F5F0]/15">
                    <span className="text-[#F6F5F0]/70">RAIPUR PROJECTION</span>
                    <span className="text-[#FF8A4C] uppercase font-medium">
                      {selectedIndustry.label}
                    </span>
                  </div>

                  <div className="divide-y divide-[#F6F5F0]/15 mt-1">
                    <div className="py-5">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F6F5F0]/65">
                        Projected Monthly Leads
                      </p>
                      <p className="font-mono-tech text-3xl sm:text-4xl font-semibold text-[#FF8A4C] mt-1">
                        {simulation.leadsRange}
                      </p>
                      <p className="text-xs text-[#F6F5F0]/70 mt-1">
                        Estimated qualified WhatsApp & instant form inquiries
                      </p>
                    </div>

                    <div className="py-5 grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F6F5F0]/65">
                          Est. Impressions
                        </p>
                        <p className="font-mono-tech text-xl font-semibold text-[#F6F5F0] mt-1">
                          {simulation.impressionsRange}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F6F5F0]/65">
                          Est. Cost Per Lead
                        </p>
                        <p className="font-mono-tech text-xl font-semibold text-[#F6F5F0] mt-1">
                          {simulation.cplRange}
                        </p>
                      </div>
                    </div>

                    <div className="py-5 space-y-2 font-mono-tech text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-[#F6F5F0]/70">Raipur Promo Mgmt Fee</span>
                        <span className="text-[#F6F5F0] font-medium">₹5,000/mo</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#F6F5F0]/70">Direct Meta Ad Budget</span>
                        <span className="text-[#F6F5F0]">{formatINR(adBudget)}/mo</span>
                      </div>
                      <div className="flex items-center justify-between pt-2.5 border-t border-[#F6F5F0]/15 text-[13px]">
                        <span className="text-[#F6F5F0]">Total Monthly Outlay</span>
                        <span className="text-[#F6F5F0] font-semibold">
                          {formatINR(adBudget + 5000)}/mo
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={handleAddMetaToBrief}
                    className="w-full h-11 px-5 bg-[#E85A17] hover:bg-[#FAF9F6] text-[#FAF9F6] hover:text-[#181715] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {isMetaSameConfig ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added to Brief — Open Brief Page</span>
                      </>
                    ) : existingMetaItem ? (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Update Meta Plan in Brief (₹5,000/mo)</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add Meta Ads to Brief (₹5,000/mo)</span>
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-[#F6F5F0]/60 text-center">
                    Benchmarks reflect active Chhattisgarh Meta accounts managed by
                    Raipur Promo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. Websites & Management Plans */}
        {showWebsites && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4 font-mono-tech text-[11px] text-[#55544F]">
              <span className="uppercase tracking-wider text-[#111111] font-semibold">
                03. Conversion Websites &amp; Ongoing Management
              </span>
              <span className="hidden sm:inline">
                Mobile-first · WhatsApp wired · Security &amp; Speed Care
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {websitePlans.map((plan) => {
                const isAdded = briefIdSet.has(plan.id);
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
                      <div className="flex items-center justify-between gap-4 mb-5 font-mono-tech text-[11px]">
                        <span className="text-[#55544F]">{plan.code}</span>
                        <span className="text-[#E85A17] font-semibold">
                          {plan.turnaround}
                        </span>
                      </div>

                      <h3 className="font-display text-xl font-semibold text-[#111111]">
                        {plan.name}
                      </h3>
                      <p className="text-sm text-[#55544F] mt-1.5 leading-relaxed">
                        {plan.tagline}
                      </p>

                      <div className="my-6 py-5 border-y border-[#111111]/12 flex items-baseline justify-between gap-3">
                        <div>
                          <span className="font-mono-tech text-2xl sm:text-[1.75rem] font-semibold text-[#111111]">
                            {formatINR(plan.price)}
                          </span>
                          <span className="font-mono-tech text-xs text-[#55544F] ml-1.5">
                            {plan.billing === 'monthly' ? '/mo' : 'one-time'}
                          </span>
                        </div>
                        <span className="font-mono-tech text-[11px] text-[#55544F]">
                          {plan.billing === 'monthly'
                            ? 'Month-to-month'
                            : 'No recurring fee'}
                        </span>
                      </div>

                      <ul className="space-y-3 text-sm text-[#111111] mb-8">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <Check
                              className="w-4 h-4 text-[#111111] shrink-0 mt-0.5"
                              strokeWidth={2}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handlePlanAction(plan)}
                      className={`w-full h-11 px-5 flex items-center justify-center gap-2 text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#111111] text-[#F6F5F0] hover:bg-[#55544F]'
                          : 'border border-[#111111]/25 bg-[#FAF9F6] hover:bg-[#111111] hover:text-[#F6F5F0] hover:border-[#111111] text-[#111111]'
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
        )}

        {/* Live Brief Summary Strip */}
        <div className="rounded-xl border border-[#111111]/15 bg-[#EBE9E1] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono-tech text-xs">
            <span className="font-semibold text-[#111111]">
              YOUR BRIEF: [{briefItems.length}] ITEM
              {briefItems.length === 1 ? '' : 'S'}
            </span>
            <span className="text-[#55544F]">
              Monthly:{' '}
              <strong className="text-[#111111]">{formatINR(monthlyTotal)}/mo</strong>
            </span>
            <span className="text-[#55544F]">
              One-Time:{' '}
              <strong className="text-[#111111]">{formatINR(oneTimeTotal)}</strong>
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenBrief}
            className="inline-flex items-center justify-center gap-2 h-10 px-5 bg-[#181715] hover:bg-[#E85A17] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Review & Send via WhatsApp</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
