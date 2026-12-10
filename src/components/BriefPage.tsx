import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  MessageSquare,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  PRICING_PLANS,
  STUDIO_CONTACT,
  formatINR,
} from '../data/studioData';
import { BriefItem, PricingPlan } from '../types/studio';

interface BriefPageProps {
  items: BriefItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
  onToggleBriefItem: (item: BriefItem) => void;
  onNavigateHome: (section?: string) => void;
  onOpenWebsiteManagement: () => void;
}

const BUSINESS_CATEGORIES = [
  'Automotive / Showroom',
  'Education / Academy',
  'Retail / Jewellery / Fashion',
  'Real Estate / Construction',
  'D2C Brand / Cafe / Hospitality',
  'Healthcare / Clinic',
  'Other Local Business',
];

export function BriefPage({
  items,
  onRemoveItem,
  onClearAll,
  onToggleBriefItem,
  onNavigateHome,
  onOpenWebsiteManagement,
}: BriefPageProps) {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);

  const monthlyTotal = useMemo(
    () =>
      items
        .filter((i) => i.billing === 'monthly')
        .reduce((sum, i) => sum + i.price, 0),
    [items]
  );

  const oneTimeTotal = useMemo(
    () =>
      items
        .filter((i) => i.billing === 'one-time')
        .reduce((sum, i) => sum + i.price, 0),
    [items]
  );

  const metaBudgetTotal = useMemo(
    () =>
      items.reduce(
        (sum, i) =>
          sum + (typeof i.metaAdBudget === 'number' ? i.metaAdBudget : 0),
        0
      ),
    [items]
  );

  const cleanedPhone = phone.replace(/\D/g, '');
  const isFormValid =
    items.length > 0 &&
    businessName.trim().length >= 2 &&
    cleanedPhone.length >= 10;

  const formattedMessage = useMemo(() => {
    const lines: string[] = [
      'Hello Raipur Promo Team,',
      'I built a custom studio brief on your website:',
      '',
      `Business Name: ${businessName.trim() || '[Not specified]'}`,
      `Category: ${category}`,
      `Phone: ${phone.trim() || '[Not specified]'}`,
      '',
      'Selected Services:',
    ];

    items.forEach((item, idx) => {
      const rateStr = `${formatINR(item.price)}${
        item.billing === 'monthly' ? '/mo' : ' (one-time)'
      }`;
      lines.push(`${idx + 1}. ${item.name} — ${rateStr}`);
      if (item.metaAdBudget) {
        lines.push(
          `   • Planned Meta Ad Spend: ${formatINR(item.metaAdBudget)}/mo (${item.metaIndustry || category})`
        );
      }
    });

    if (notes.trim()) {
      lines.push('');
      lines.push(`Additional Project Notes: ${notes.trim()}`);
    }

    lines.push('');
    lines.push(`Monthly Studio Recurring Total: ${formatINR(monthlyTotal)}/mo`);
    if (metaBudgetTotal > 0) {
      lines.push(
        `Direct Meta Ad Spend (paid to Meta): ${formatINR(metaBudgetTotal)}/mo`
      );
    }
    lines.push(`One-Time Setup Total: ${formatINR(oneTimeTotal)}`);
    lines.push('');
    lines.push('Looking forward to discussing availability for this month.');

    return lines.join('\n');
  }, [
    items,
    businessName,
    category,
    phone,
    notes,
    monthlyTotal,
    metaBudgetTotal,
    oneTimeTotal,
  ]);

  const whatsappUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  const handleValidateClick = () => {
    if (items.length === 0) {
      setValidationError('Add at least one plan or service to your brief first.');
      return;
    }
    if (businessName.trim().length < 2) {
      setValidationError('Enter your business or brand name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setValidationError('Enter a valid 10-digit WhatsApp/mobile number.');
      return;
    }
    setValidationError('');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setValidationError(
        'Copy unavailable in this browser; use Send Brief via WhatsApp.'
      );
    }
  };

  const handleQuickAddPlan = (plan: PricingPlan) => {
    onToggleBriefItem({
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
    });
  };

  const briefIdSet = new Set(items.map((i) => i.id));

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
            <span className="text-[#E85A17] font-semibold">
              Project Brief &amp; Live Quote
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

      {/* Main Content */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#111111]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-2.5">
                Live Studio Quote Builder · Zero Hidden Fees
              </p>
              <h1 className="font-display text-3xl sm:text-[2.25rem] font-bold uppercase tracking-[-0.025em] text-[#181715]">
                Your project{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  brief
                </span>{' '}
                [{items.length}]
              </h1>
            </div>

            {items.length > 0 && (
              <button
                type="button"
                onClick={onClearAll}
                className="h-9 px-4 border border-[#111111]/20 bg-[#FAF9F6] hover:border-[#E85A17] hover:text-[#E85A17] font-mono-tech text-xs uppercase rounded-md transition-colors self-start md:self-auto cursor-pointer"
              >
                Clear All Items
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Selected Items & Quick Add */}
            <div className="lg:col-span-7 space-y-8">
              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#111111]/22 bg-[#FAF9F6] p-8 sm:p-10 text-center space-y-4">
                  <p className="font-display text-xl font-semibold text-[#181715]">
                    Your project brief is currently empty
                  </p>
                  <p className="text-sm text-[#55544F] max-w-md mx-auto leading-relaxed">
                    Add any Content Retainer, Meta Ads plan, Website Build, or
                    Website Management package below to calculate your transparent
                    monthly &amp; one-time investment.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onNavigateHome('pricing')}
                      className="inline-flex items-center gap-1.5 h-10 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      <span>Explore Growth Configurator</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={onOpenWebsiteManagement}
                      className="h-10 px-5 border border-[#181715]/25 bg-[#F6F5F0] hover:border-[#181715] text-[#181715] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      Website Management Plans
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-5 sm:p-6 rounded-xl border border-[#111111]/12 bg-[#FAF9F6] flex items-start justify-between gap-5"
                    >
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                          {item.category} ·{' '}
                          {item.billing === 'monthly' ? 'MONTHLY' : 'ONE-TIME'}
                        </p>
                        <h2 className="font-display text-lg font-semibold text-[#181715] mt-1">
                          {item.name}
                        </h2>
                        <p className="text-sm text-[#55544F] mt-1 leading-relaxed">
                          {item.summary}
                        </p>
                        {item.metaAdBudget && (
                          <p className="font-mono-tech text-xs text-[#E85A17] font-medium mt-2">
                            + {formatINR(item.metaAdBudget)}/mo Direct Meta Ad
                            Spend ({item.metaIndustry})
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col items-end gap-2.5 shrink-0">
                        <span className="font-mono-tech text-base font-semibold text-[#181715]">
                          {formatINR(item.price)}
                          {item.billing === 'monthly' ? '/mo' : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          className="inline-flex items-center gap-1 text-xs font-mono-tech text-[#55544F] hover:text-[#E85A17] transition-colors cursor-pointer"
                          aria-label={`Remove ${item.name} from brief`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Quick-Add Popular Packages */}
              <div className="rounded-xl border border-[#111111]/12 bg-[#EBE9E1]/55 p-6 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#181715] font-semibold">
                    Quick-Add Core Studio Plans
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigateHome('services')}
                    className="font-mono-tech text-[11px] text-[#E85A17] hover:underline cursor-pointer"
                  >
                    Browse All 8 Services →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PRICING_PLANS.map((plan) => {
                    const added = briefIdSet.has(plan.id);
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => handleQuickAddPlan(plan)}
                        className={`p-4 rounded-lg border text-left transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                          added
                            ? 'bg-[#181715] text-[#FAF9F6] border-[#181715]'
                            : 'bg-[#FAF9F6] text-[#181715] border-[#111111]/14 hover:border-[#E85A17]'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="font-display text-sm font-semibold truncate">
                            {plan.name}
                          </p>
                          <p
                            className={`font-mono-tech text-xs mt-0.5 ${
                              added ? 'text-[#FF8A4C]' : 'text-[#55544F]'
                            }`}
                          >
                            {formatINR(plan.price)}
                            {plan.billing === 'monthly' ? '/mo' : ' one-time'}
                          </p>
                        </div>
                        {added ? (
                          <Check className="w-4 h-4 text-[#FF8A4C] shrink-0" />
                        ) : (
                          <Plus className="w-4 h-4 text-[#E85A17] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Live Totals & Brand Form */}
            <div className="lg:col-span-5 space-y-6">
              {/* Totals Card */}
              <div className="rounded-xl bg-[#181715] text-[#FAF9F6] p-6 sm:p-7 font-mono-tech space-y-3">
                <p className="text-[11px] uppercase tracking-widest text-[#FF8A4C]">
                  Investment Breakdown
                </p>

                <div className="flex items-center justify-between text-xs pt-2">
                  <span className="text-[#EBE9E1]/75 uppercase">
                    Monthly Recurring Total
                  </span>
                  <span className="text-lg font-semibold text-[#FAF9F6]">
                    {formatINR(monthlyTotal)}/mo
                  </span>
                </div>

                {metaBudgetTotal > 0 && (
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#EBE9E1]/75 uppercase">
                      Direct Meta Ad Budget
                    </span>
                    <span className="text-sm text-[#FF8A4C] font-semibold">
                      {formatINR(metaBudgetTotal)}/mo
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs pt-3 border-t border-[#FAF9F6]/15">
                  <span className="text-[#EBE9E1]/75 uppercase">
                    One-Time Setup Total
                  </span>
                  <span className="text-lg font-semibold text-[#FAF9F6]">
                    {formatINR(oneTimeTotal)}
                  </span>
                </div>
              </div>

              {/* Brand Details Form */}
              <div className="rounded-xl border border-[#111111]/12 bg-[#FAF9F6] p-6 sm:p-7 space-y-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E85A17] font-semibold">
                  Your Brand Details (Pre-fills WhatsApp Brief)
                </p>

                <div>
                  <label
                    htmlFor="brief-business-name"
                    className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                  >
                    Business / Brand Name *
                  </label>
                  <input
                    id="brief-business-name"
                    type="text"
                    value={businessName}
                    onChange={(e) => {
                      setBusinessName(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    placeholder="e.g., Shastri Motors Raipur"
                    className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-category"
                    className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                  >
                    Business Category *
                  </label>
                  <select
                    id="brief-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] focus:outline-2 focus:outline-[#E85A17]"
                  >
                    {BUSINESS_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="brief-phone"
                    className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                  >
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    id="brief-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (validationError) setValidationError('');
                    }}
                    placeholder="e.g., +91 98261 XXXXX"
                    className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="brief-notes"
                    className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                  >
                    Website URL or Project Notes (Optional)
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your current website, target launch date, or specific goals..."
                    className="w-full p-3.5 rounded-md border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                  />
                </div>

                {validationError && (
                  <p
                    role="alert"
                    className="p-3 rounded-md border border-[#E85A17]/40 bg-[#E85A17]/8 text-xs font-medium text-[#111111]"
                  >
                    {validationError}
                  </p>
                )}

                <div className="pt-2 space-y-2.5">
                  {isFormValid ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-11 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>
                        Send Brief via WhatsApp ({STUDIO_CONTACT.phoneDisplay})
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={handleValidateClick}
                      className="w-full h-11 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send Brief via WhatsApp</span>
                    </button>
                  )}

                  {items.length > 0 && (
                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="w-full h-10 px-4 border border-[#111111]/20 bg-[#F6F5F0] hover:border-[#111111] text-[#111111] font-mono-tech text-[11px] uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#E85A17]" />
                          <span>Brief Copied to Clipboard</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Formatted Brief Text</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
