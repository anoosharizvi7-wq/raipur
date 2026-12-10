import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { FAQ_ITEMS, STUDIO_CONTACT } from '../data/studioData';

interface FaqContactSectionProps {
  briefCount: number;
  onOpenBrief: () => void;
  onOpenScheduler: () => void;
}

const INQUIRY_SCOPES = [
  'Monthly Content Retainer (Reels & Posts)',
  'Meta Performance Ads & Lead Gen',
  'Brand Film / Product Photography',
  'Business or Lead-Gen Website',
  'Complete Growth Partnership',
];

export function FaqContactSection({
  briefCount,
  onOpenBrief,
  onOpenScheduler,
}: FaqContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  // Direct contact quick form state
  const [senderName, setSenderName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [phone, setPhone] = useState('');
  const [scope, setScope] = useState(INQUIRY_SCOPES[0]);
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');

  const cleanedPhone = phone.replace(/\D/g, '');
  const isInquiryValid =
    senderName.trim().length >= 2 &&
    brandName.trim().length >= 2 &&
    cleanedPhone.length >= 10;

  const inquiryText = [
    'Hello Raipur Promo Team,',
    `Name: ${senderName.trim()}`,
    `Business: ${brandName.trim()}`,
    `Phone: ${phone.trim()}`,
    `Interested In: ${scope}`,
    notes.trim() ? `Notes: ${notes.trim()}` : '',
    'Please share availability for a quick call.',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappInquiryUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    inquiryText
  )}`;

  const handleInvalidClick = () => {
    if (senderName.trim().length < 2) {
      setFormError('Please enter your name.');
      return;
    }
    if (brandName.trim().length < 2) {
      setFormError('Please enter your brand or business name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }
    setFormError('');
  };

  return (
    <>
      {/* Frequently Asked Questions Section */}
      <section
        id="faq"
        className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-24"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Intro Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#E85A17] font-semibold">
                Frequently Asked Questions
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
                Clear{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                  answers
                </span>{' '}
                before we roll camera.
              </h2>
              <p className="text-sm sm:text-[15px] text-[#55544F] leading-relaxed max-w-md">
                Everything you need to know about shoot timelines, transparent
                Meta ad spend, contracts, and working with our Raipur production
                crew.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenScheduler}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#181715] hover:text-[#E85A17] transition-colors cursor-pointer"
                >
                  <span>Have a specific project question? Book a 20-min call</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Interactive Accordion List */}
            <div className="lg:col-span-7 divide-y divide-[#111111]/12 border-y border-[#111111]/12">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full text-left flex items-start justify-between gap-6 cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85A17]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono-tech text-xs text-[#55544F] shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-base sm:text-[17px] font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#55544F] shrink-0 mt-1 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#E85A17]' : ''
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pl-8 sm:pl-9 pr-4 pt-3 text-sm text-[#55544F] leading-[1.72]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Strong Contact & Book a Call Section */}
      <section
        id="contact"
        className="border-b border-[#111111]/12 bg-[#EBE9E1]/65 py-16 sm:py-24"
      >
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="rounded-2xl overflow-hidden border border-[#111111]/12 bg-[#FAF9F6] grid grid-cols-1 lg:grid-cols-12">
            {/* Left Direct Contact & Book a Call Column (6 cols) */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 lg:border-r border-[#111111]/12 flex flex-col justify-between gap-10">
              <div className="space-y-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#E85A17] font-semibold">
                  Accepting 2 New Brands This Month · Raipur, CG
                </p>
                <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
                  Let’s build your next{' '}
                  <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                    growth
                  </span>{' '}
                  campaign.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#55544F] leading-relaxed max-w-md">
                  Book a direct 20-minute strategy call with our Raipur team, or
                  send your project brief to lock a shoot date this month.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <button
                    type="button"
                    onClick={onOpenScheduler}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book a Call</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenBrief}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 border border-[#181715]/20 bg-[#F6F5F0] hover:border-[#E85A17] hover:text-[#E85A17] text-[#181715] font-mono-tech text-xs rounded-md transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <span>Open Project Brief [{briefCount}]</span>
                  </button>
                </div>
              </div>

              {/* Direct Studio Coordinates */}
              <div className="pt-8 border-t border-[#111111]/12 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div className="space-y-1">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#E85A17]" />
                    <span>Phone & WhatsApp</span>
                  </p>
                  <a
                    href={`tel:${STUDIO_CONTACT.whatsappNumber}`}
                    className="font-mono-tech text-sm font-semibold text-[#181715] hover:text-[#E85A17] transition-colors inline-block"
                  >
                    {STUDIO_CONTACT.phoneDisplay}
                  </a>
                </div>

                <div className="space-y-1">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#E85A17]" />
                    <span>Email</span>
                  </p>
                  <a
                    href={`mailto:${STUDIO_CONTACT.email}`}
                    className="font-mono-tech text-sm text-[#181715] hover:text-[#E85A17] transition-colors inline-block"
                  >
                    {STUDIO_CONTACT.email}
                  </a>
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#E85A17]" />
                    <span>Studio Location</span>
                  </p>
                  <p className="text-sm text-[#181715]/90">
                    {STUDIO_CONTACT.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Quick Direct Inquiry Form (6 cols) */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 bg-[#F6F5F0] border-t lg:border-t-0 border-[#111111]/12">
              <div className="mb-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-1">
                  Direct Studio Inquiry
                </p>
                <h3 className="font-display text-xl font-semibold text-[#111111]">
                  Send a quick brief on WhatsApp
                </h3>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => {
                        setSenderName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="e.g., Rohan Verma"
                      className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-brand"
                      className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                    >
                      Business / Brand *
                    </label>
                    <input
                      id="contact-brand"
                      type="text"
                      value={brandName}
                      onChange={(e) => {
                        setBrandName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="e.g., Verma Jewellers"
                      className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="+91 98261 XXXXX"
                      className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-scope"
                      className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                    >
                      Primary Service
                    </label>
                    <select
                      id="contact-scope"
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] focus:outline-2 focus:outline-[#E85A17]"
                    >
                      {INQUIRY_SCOPES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                  >
                    Project Goals (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share your launch date, showroom/store location, or monthly target..."
                    className="w-full p-3.5 rounded-md border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17] resize-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="p-3 rounded-md border border-[#E85A17]/40 bg-[#E85A17]/8 text-xs font-medium text-[#111111]"
                  >
                    {formError}
                  </p>
                )}

                {isInquiryValid ? (
                  <a
                    href={whatsappInquiryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-11 px-5 bg-[#111111] hover:bg-[#E85A17] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Direct Inquiry on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={handleInvalidClick}
                    className="w-full h-11 px-5 bg-[#111111] hover:bg-[#E85A17] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Send Direct Inquiry on WhatsApp</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
