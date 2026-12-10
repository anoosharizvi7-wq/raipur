import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface BookCallPageProps {
  onNavigateHome: (section?: string) => void;
  onOpenBrief: () => void;
}

interface DayOption {
  iso: string;
  weekday: string;
  dayNum: string;
  month: string;
  fullLabel: string;
}

const TIME_SLOTS = [
  '11:00 AM IST',
  '2:30 PM IST',
  '5:00 PM IST',
  '7:00 PM IST',
];

const CALL_GOALS = [
  'Website Management, Maintenance & Speed Optimization',
  'Custom Website Development & UI/UX Design',
  'Meta Ads & Raipur Lead Generation',
  'Monthly Reels & Content Retainer',
  'Brand Film / Commercial Product Shoot',
];

const AUDIT_POINTS = [
  'Honest 20-minute review of your current website, UX flow, or Instagram funnel',
  'Clear roadmap for local Raipur & Chhattisgarh lead generation and conversion',
  'Exact scope, timeline, and transparent INR pricing—zero pushy sales tactics',
  'Direct consultation with Ashutosh Goswami & our technical/creative leads',
];

function getNextSevenBusinessDays(): DayOption[] {
  const days: DayOption[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);

  while (days.length < 7) {
    if (cursor.getDay() !== 0) {
      const weekday = cursor
        .toLocaleDateString('en-IN', { weekday: 'short' })
        .toUpperCase();
      const dayNum = String(cursor.getDate()).padStart(2, '0');
      const month = cursor
        .toLocaleDateString('en-IN', { month: 'short' })
        .toUpperCase();
      const fullLabel = cursor.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      days.push({
        iso: cursor.toISOString().slice(0, 10),
        weekday,
        dayNum,
        month,
        fullLabel,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function BookCallPage({
  onNavigateHome,
  onOpenBrief,
}: BookCallPageProps) {
  const businessDays = useMemo(() => getNextSevenBusinessDays(), []);
  const [selectedDayIso, setSelectedDayIso] = useState(
    businessDays[0]?.iso ?? ''
  );
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [goal, setGoal] = useState(CALL_GOALS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessUrl, setBusinessUrl] = useState('');
  const [error, setError] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const selectedDay =
    businessDays.find((d) => d.iso === selectedDayIso) || businessDays[0];

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }
    setError('');
    const code = `RP-${String(Math.floor(1000 + Math.random() * 9000))}`;
    setBookingRef(code);
  };

  const handleReset = () => {
    setBookingRef(null);
    setName('');
    setPhone('');
    setBusinessUrl('');
    setError('');
  };

  const whatsappConfirmText = [
    `Hi Raipur Promo, I just booked a Discovery Call (${bookingRef}).`,
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Date: ${selectedDay.fullLabel}`,
    `Time: ${selectedSlot}`,
    `Primary Goal: ${goal}`,
    businessUrl.trim() ? `Website / Brand: ${businessUrl.trim()}` : '',
    'Please confirm our slot!',
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    whatsappConfirmText
  )}`;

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
              Book a Discovery Call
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

      {/* Main 2-Column Booking Page */}
      <section className="py-12 sm:py-16 lg:py-20 border-b border-[#111111]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Context & Studio Details */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#E85A17] font-semibold mb-3">
                <Calendar className="w-3.5 h-3.5" />
                <span>Strategy Discovery Call · 20 Min · Raipur</span>
              </div>
              <h1 className="font-display text-3xl sm:text-[2.25rem] font-bold uppercase tracking-[-0.025em] text-[#181715] leading-[1.1]">
                Book a{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  discovery
                </span>{' '}
                call.
              </h1>
              <p className="text-sm sm:text-[15px] text-[#55544F] mt-3 leading-relaxed">
                Pick a convenient business day and IST time slot. We’ll review
                your website, content presence, or Meta ad funnel and map out a
                practical 90-day growth plan tailored to Raipur &amp; Chhattisgarh.
              </p>
            </div>

            <div className="rounded-xl border border-[#111111]/12 bg-[#FAF9F6] p-6 space-y-3.5">
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#181715] font-semibold">
                What We Cover In 20 Minutes
              </p>
              <ul className="space-y-2.5 text-sm text-[#55544F]">
                {AUDIT_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#E85A17] shrink-0 mt-0.5"
                      strokeWidth={2.2}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#111111]/12 bg-[#EBE9E1]/60 p-6 space-y-3 text-sm">
              <p className="font-mono-tech text-[10px] uppercase tracking-widest text-[#55544F]">
                Direct Studio Desk
              </p>
              <div className="flex items-center gap-2.5 text-[#181715]">
                <Phone className="w-4 h-4 text-[#E85A17] shrink-0" />
                <a
                  href={`tel:${STUDIO_CONTACT.whatsappNumber}`}
                  className="font-mono-tech font-semibold hover:text-[#E85A17] transition-colors"
                >
                  {STUDIO_CONTACT.phoneDisplay}
                </a>
              </div>
              <div className="flex items-start gap-2.5 text-[#55544F]">
                <MapPin className="w-4 h-4 text-[#E85A17] shrink-0 mt-0.5" />
                <span>{STUDIO_CONTACT.address}</span>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onOpenBrief}
                  className="font-mono-tech text-xs text-[#E85A17] hover:underline cursor-pointer"
                >
                  Prefer building a custom quote first? Open Project Brief →
                </button>
              </div>
            </div>
          </div>

          {/* Right Interactive Booking Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#111111]/15 bg-[#FAF9F6] p-6 sm:p-8 lg:p-9">
              {bookingRef ? (
                <div className="space-y-6">
                  <div className="p-6 rounded-xl border border-[#111111]/15 bg-[#F6F5F0]">
                    <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#111111]/12">
                      <div className="flex items-center gap-2 text-[#E85A17] font-mono-tech text-[11px] font-semibold uppercase tracking-wider">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Discovery Pass Confirmed</span>
                      </div>
                      <span className="font-mono-tech text-[11px] text-[#55544F]">
                        REF: {bookingRef}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#181715] mt-5">
                      You’re booked,{' '}
                      <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                        {name.trim().split(' ')[0]}.
                      </span>
                    </h2>
                    <p className="text-sm text-[#55544F] mt-2 leading-relaxed">
                      Ashutosh or our Lead Strategist will connect with you at
                      your selected slot from {STUDIO_CONTACT.phoneDisplay}.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-5 border-t border-[#111111]/12 font-mono-tech text-xs">
                      <div>
                        <p className="text-[#55544F] uppercase text-[10px]">
                          Date
                        </p>
                        <p className="text-sm font-medium text-[#111111] mt-0.5">
                          {selectedDay.fullLabel}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#55544F] uppercase text-[10px]">
                          Time Slot
                        </p>
                        <p className="text-sm font-medium text-[#111111] mt-0.5">
                          {selectedSlot}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#55544F] uppercase text-[10px]">
                          Primary Goal
                        </p>
                        <p className="text-sm font-medium text-[#111111] mt-0.5">
                          {goal}
                        </p>
                      </div>
                      <div>
                        <p className="text-[#55544F] uppercase text-[10px]">
                          Your Phone
                        </p>
                        <p className="text-sm font-medium text-[#111111] mt-0.5">
                          {phone.trim()}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-11 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>1-Click WhatsApp Confirmation</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="h-11 px-5 border border-[#111111]/20 bg-[#F6F5F0] hover:border-[#111111] text-[#111111] font-mono-tech text-xs uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                    >
                      Book Another Slot
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleConfirm} className="space-y-6">
                  {/* Step 1: Date Picker */}
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-3">
                      01. Select Date (Next 7 Business Days)
                    </p>
                    <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                      {businessDays.map((day) => {
                        const active = day.iso === selectedDayIso;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => setSelectedDayIso(day.iso)}
                            className={`py-2.5 px-2 rounded-md border flex flex-col items-center justify-center transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#181715] text-[#FAF9F6] border-[#181715]'
                                : 'bg-[#F6F5F0] text-[#181715] border-[#111111]/15 hover:border-[#111111]/45'
                            }`}
                          >
                            <span
                              className={`font-mono-tech text-[10px] ${
                                active ? 'text-[#FF8A4C]' : 'text-[#55544F]'
                              }`}
                            >
                              {day.weekday}
                            </span>
                            <span className="font-mono-tech text-base font-semibold leading-tight mt-0.5">
                              {day.dayNum}
                            </span>
                            <span className="font-mono-tech text-[10px] opacity-75">
                              {day.month}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Time Slot */}
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-3 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#E85A17]" />
                      <span>02. Select Time Slot (IST)</span>
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const active = slot === selectedSlot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`h-10 px-3 border font-mono-tech text-xs rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                              active
                                ? 'bg-[#181715] text-[#FAF9F6] border-[#181715]'
                                : 'bg-[#F6F5F0] text-[#181715] border-[#111111]/15 hover:border-[#111111]/45'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Primary Goal */}
                  <div>
                    <label
                      htmlFor="scheduler-goal"
                      className="block font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-2"
                    >
                      03. Primary Growth Goal
                    </label>
                    <select
                      id="scheduler-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full h-11 px-3.5 border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] rounded-md focus:outline-2 focus:outline-[#E85A17]"
                    >
                      {CALL_GOALS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Step 4: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="scheduler-name"
                        className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="scheduler-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="e.g., Vivek Sahu"
                        className="w-full h-11 px-3.5 border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] rounded-md placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="scheduler-phone"
                        className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                      >
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="scheduler-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (error) setError('');
                        }}
                        placeholder="e.g., +91 98261 XXXXX"
                        className="w-full h-11 px-3.5 border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] rounded-md placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="scheduler-url"
                      className="block font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F] mb-1.5"
                    >
                      Business Name or Current Website URL (Optional)
                    </label>
                    <input
                      id="scheduler-url"
                      type="text"
                      value={businessUrl}
                      onChange={(e) => setBusinessUrl(e.target.value)}
                      placeholder="e.g., yourbrand.in or @instagramhandle"
                      className="w-full h-11 px-3.5 border border-[#111111]/18 bg-[#F6F5F0] text-sm text-[#111111] rounded-md placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="p-3 rounded-md border border-[#E85A17]/40 bg-[#E85A17]/8 text-xs font-medium text-[#111111]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#111111]/12">
                    <p className="font-mono-tech text-xs text-[#55544F]">
                      Selected:{' '}
                      <strong className="text-[#181715]">
                        {selectedDay.dayNum} {selectedDay.month}
                      </strong>{' '}
                      ·{' '}
                      <strong className="text-[#E85A17]">{selectedSlot}</strong>
                    </p>
                    <button
                      type="submit"
                      className="h-11 px-6 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Confirm Discovery Call →
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
