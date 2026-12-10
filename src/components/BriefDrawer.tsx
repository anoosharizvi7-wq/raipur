import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, MessageSquare, Trash2, X } from 'lucide-react';
import { STUDIO_CONTACT, formatINR } from '../data/studioData';
import { BriefItem } from '../types/studio';

interface BriefDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: BriefItem[];
  onRemoveItem: (id: string) => void;
  onClearAll: () => void;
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

export function BriefDrawer({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onClearAll,
}: BriefDrawerProps) {
  const [businessName, setBusinessName] = useState('');
  const [category, setCategory] = useState(BUSINESS_CATEGORIES[0]);
  const [phone, setPhone] = useState('');
  const [validationError, setValidationError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const monthlyItems = useMemo(
    () => items.filter((i) => i.billing === 'monthly'),
    [items]
  );
  const oneTimeItems = useMemo(
    () => items.filter((i) => i.billing === 'one-time'),
    [items]
  );

  const monthlyTotal = useMemo(
    () => monthlyItems.reduce((sum, i) => sum + i.price, 0),
    [monthlyItems]
  );
  const oneTimeTotal = useMemo(
    () => oneTimeItems.reduce((sum, i) => sum + i.price, 0),
    [oneTimeItems]
  );

  const metaBudgetTotal = useMemo(
    () =>
      items.reduce(
        (sum, i) => sum + (typeof i.metaAdBudget === 'number' ? i.metaAdBudget : 0),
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
  }, [items, businessName, category, phone, monthlyTotal, metaBudgetTotal, oneTimeTotal]);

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
      setValidationError('Copy unavailable in this browser; use Send via WhatsApp.');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#111111]/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg h-full bg-[#F6F5F0] border-l border-[#111111]/15 flex flex-col justify-between overflow-y-auto text-[#111111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Sticky Header */}
          <div className="sticky top-0 z-10 bg-[#F6F5F0]/95 backdrop-blur-md px-6 py-4 border-b border-[#111111]/12 flex items-center justify-between gap-4">
            <div>
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E85A17] font-semibold">
                Live Studio Quote
              </p>
              <h2
                id="brief-drawer-title"
                className="font-display text-lg font-bold uppercase tracking-[-0.02em] text-[#181715]"
              >
                Your Project{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                  brief
                </span>{' '}
                [{items.length}]
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="h-8 px-3 border border-[#111111]/18 bg-[#FAF9F6] text-[11px] font-mono-tech uppercase text-[#55544F] hover:text-[#111111] hover:border-[#111111] rounded-md transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center w-8 h-8 border border-[#111111]/18 bg-[#FAF9F6] hover:bg-[#111111] hover:text-[#FAF9F6] rounded-md transition-colors cursor-pointer"
                aria-label="Close project brief drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Itemized Selections */}
          <div className="p-6 border-b border-[#111111]/12">
            {items.length === 0 ? (
              <div className="py-10 px-4 rounded-xl border border-dashed border-[#111111]/20 bg-[#FAF9F6] text-center">
                <p className="font-display text-base font-semibold text-[#111111] mb-1">
                  Your brief is empty
                </p>
                <p className="text-xs text-[#55544F] max-w-xs mx-auto mb-5 leading-relaxed">
                  Select any Content Retainer, Meta Ads plan, Website, or Service
                  Spec to build a live quote.
                </p>
                <a
                  href="#pricing"
                  onClick={onClose}
                  className="inline-flex items-center justify-center h-10 px-5 bg-[#111111] hover:bg-[#E85A17] text-[#FAF9F6] text-xs font-semibold rounded-md transition-colors"
                >
                  Explore Growth Plans
                </a>
              </div>
            ) : (
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-[#111111]/12 bg-[#FAF9F6] flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                        {item.category} ·{' '}
                        {item.billing === 'monthly' ? 'MONTHLY' : 'ONE-TIME'}
                      </p>
                      <p className="font-display text-[15px] font-semibold text-[#111111] mt-0.5">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#55544F] mt-1 leading-relaxed">
                        {item.summary}
                      </p>
                      {item.metaAdBudget && (
                        <p className="font-mono-tech text-[11px] text-[#E85A17] font-medium mt-1.5">
                          + {formatINR(item.metaAdBudget)}/mo Direct Meta Spend (
                          {item.metaIndustry})
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span className="font-mono-tech text-sm font-semibold text-[#111111]">
                        {formatINR(item.price)}
                        {item.billing === 'monthly' ? '/mo' : ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="inline-flex items-center gap-1 text-[11px] font-mono-tech text-[#55544F] hover:text-[#E85A17] transition-colors cursor-pointer"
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
          </div>

          {/* Totals Breakdown (Crisp Ink Summary Bar for Scannability) */}
          <div className="px-6 py-5 bg-[#111111] text-[#FAF9F6] border-b border-[#111111]/12 font-mono-tech space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#EBE9E1]/75 uppercase">
                Monthly Recurring Total
              </span>
              <span className="text-base font-semibold text-[#FAF9F6]">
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

            <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#FAF9F6]/15">
              <span className="text-[#EBE9E1]/75 uppercase">
                One-Time Setup Total
              </span>
              <span className="text-base font-semibold text-[#FAF9F6]">
                {formatINR(oneTimeTotal)}
              </span>
            </div>
          </div>

          {/* Lead Details Form */}
          <div className="p-6 space-y-4">
            <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#E85A17]">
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
                className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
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
                className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] focus:outline-2 focus:outline-[#E85A17]"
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
                className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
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
          </div>
        </div>

        {/* Sticky Bottom WhatsApp Action */}
        <div className="sticky bottom-0 bg-[#EBE9E1] border-t border-[#111111]/12 p-5 sm:p-6 space-y-2.5">
          {isFormValid ? (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 px-5 bg-[#E85A17] hover:bg-[#111111] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Brief via WhatsApp ({STUDIO_CONTACT.phoneDisplay})</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={handleValidateClick}
              className="w-full h-11 px-5 bg-[#E85A17] hover:bg-[#111111] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send Brief via WhatsApp</span>
            </button>
          )}

          {items.length > 0 && (
            <button
              type="button"
              onClick={handleCopyBrief}
              className="w-full h-10 px-4 border border-[#111111]/20 bg-[#FAF9F6] hover:border-[#111111] text-[#111111] font-mono-tech text-[11px] uppercase tracking-wider rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
  );
}
