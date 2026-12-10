import { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MessageSquare, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface CallSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  'Monthly Reels & Content Retainer',
  'Meta Ads & Raipur Lead Generation',
  'Brand Film / Product Shoot',
  'Business Website + Full Funnel',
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

export function CallSchedulerModal({
  isOpen,
  onClose,
}: CallSchedulerModalProps) {
  const businessDays = useMemo(() => getNextSevenBusinessDays(), []);
  const [selectedDayIso, setSelectedDayIso] = useState(businessDays[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [goal, setGoal] = useState(CALL_GOALS[0]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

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
    setError('');
  };

  if (!isOpen) return null;

  const whatsappConfirmText = [
    `Hi Raipur Promo, I just booked a Discovery Call (${bookingRef}).`,
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
    `Date: ${selectedDay.fullLabel}`,
    `Time: ${selectedSlot}`,
    `Primary Goal: ${goal}`,
    'Please confirm our slot!',
  ].join('\n');

  const whatsappUrl = `https://wa.me/${STUDIO_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    whatsappConfirmText
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/45 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheduler-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F6F5F0] border border-[#111111]/15 text-[#111111] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="sticky top-0 z-10 bg-[#F6F5F0]/95 backdrop-blur-md px-6 py-4 border-b border-[#111111]/12 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-mono-tech text-[11px]">
            <Calendar className="w-3.5 h-3.5 text-[#E85A17]" />
            <span className="uppercase tracking-wider text-[#111111]/90">
              Strategy Discovery Call · 20 Min · Raipur Studio
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center w-8 h-8 border border-[#111111]/18 bg-[#FAF9F6] hover:bg-[#111111] hover:text-[#FAF9F6] rounded-md transition-colors cursor-pointer"
            aria-label="Close booking scheduler"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {bookingRef ? (
          /* Confirmed Booking Pass */
          <div className="p-6 sm:p-7 space-y-6">
            <div className="p-6 rounded-xl border border-[#111111]/15 bg-[#FAF9F6]">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#111111]/12">
                <div className="flex items-center gap-2 text-[#E85A17] font-mono-tech text-[11px] font-medium uppercase tracking-wider">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Discovery Pass Confirmed</span>
                </div>
                <span className="font-mono-tech text-[11px] text-[#55544F]">
                  REF: {bookingRef}
                </span>
              </div>

              <h3
                id="scheduler-modal-title"
                className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#181715] mt-5"
              >
                You’re booked,{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  {name.trim().split(' ')[0]}.
                </span>
              </h3>
              <p className="text-sm text-[#55544F] mt-1.5 leading-relaxed">
                Ashutosh or our Lead Strategist will reach out at your chosen slot
                from {STUDIO_CONTACT.phoneDisplay}.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-5 border-t border-[#111111]/12 font-mono-tech text-xs">
                <div>
                  <p className="text-[#55544F] uppercase text-[10px]">Date</p>
                  <p className="text-sm font-medium text-[#111111] mt-0.5">
                    {selectedDay.fullLabel}
                  </p>
                </div>
                <div>
                  <p className="text-[#55544F] uppercase text-[10px]">Time Slot</p>
                  <p className="text-sm font-medium text-[#111111] mt-0.5">
                    {selectedSlot}
                  </p>
                </div>
                <div>
                  <p className="text-[#55544F] uppercase text-[10px]">Primary Goal</p>
                  <p className="text-sm font-medium text-[#111111] mt-0.5">{goal}</p>
                </div>
                <div>
                  <p className="text-[#55544F] uppercase text-[10px]">Your Phone</p>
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
                className="flex-1 h-11 px-5 bg-[#E85A17] hover:bg-[#111111] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md flex items-center justify-center gap-2 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>1-Click WhatsApp Confirmation</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="h-11 px-5 border border-[#111111]/20 bg-[#FAF9F6] hover:border-[#111111] text-[#111111] font-mono-tech text-xs uppercase tracking-wider rounded-md transition-colors cursor-pointer"
              >
                Book Another Slot
              </button>
            </div>
          </div>
        ) : (
          /* Booking Form */
          <form onSubmit={handleConfirm} className="p-6 sm:p-7 space-y-6">
            <div>
              <h3
                id="scheduler-modal-title"
                className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#181715]"
              >
                Book a{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                  discovery
                </span>{' '}
                call
              </h3>
              <p className="text-sm text-[#55544F] mt-1 leading-relaxed">
                Pick a convenient day and IST slot. Zero hard-selling—we’ll audit
                your current content and map out a 90-day Raipur growth plan.
              </p>
            </div>

            {/* Step 1: Date Picker */}
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-2.5">
                01. Select Date (Next 7 Business Days)
              </p>
              <div className="grid grid-cols-4 sm:grid-cols-7 gap-1.5">
                {businessDays.map((day) => {
                  const active = day.iso === selectedDayIso;
                  return (
                    <button
                      key={day.iso}
                      type="button"
                      onClick={() => setSelectedDayIso(day.iso)}
                      className={`py-2.5 px-2 rounded-md border flex flex-col items-center justify-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                          : 'bg-[#FAF9F6] text-[#111111] border-[#111111]/15 hover:border-[#111111]/45'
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
              <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F] mb-2.5 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#E85A17]" />
                <span>02. Select Time Slot (IST)</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const active = slot === selectedSlot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`h-10 px-3 border font-mono-tech text-xs rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-[#111111] text-[#FAF9F6] border-[#111111]'
                          : 'bg-[#FAF9F6] text-[#111111] border-[#111111]/15 hover:border-[#111111]/45'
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
                className="w-full h-11 px-3.5 border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] rounded-md focus:outline-2 focus:outline-[#E85A17]"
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
                  className="w-full h-11 px-3.5 border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] rounded-md placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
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
                  className="w-full h-11 px-3.5 border border-[#111111]/18 bg-[#FAF9F6] text-sm text-[#111111] rounded-md placeholder:text-[#55544F]/60 focus:outline-2 focus:outline-[#E85A17]"
                />
              </div>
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
                <strong className="text-[#111111]">
                  {selectedDay.dayNum} {selectedDay.month}
                </strong>{' '}
                · <strong className="text-[#E85A17]">{selectedSlot}</strong>
              </p>
              <button
                type="submit"
                className="h-11 px-6 bg-[#E85A17] hover:bg-[#111111] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Confirm Discovery Call →
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
