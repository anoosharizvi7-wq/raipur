import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface FooterProps {
  briefCount: number;
  onOpenBrief: () => void;
  onOpenScheduler: () => void;
}

export function Footer({
  briefCount,
  onOpenBrief,
  onOpenScheduler,
}: FooterProps) {
  return (
    <footer className="bg-[#F6F5F0] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#111111]/12">
        {/* Studio Brand Column */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="font-display text-base font-bold tracking-[0.04em] text-[#181715]">
              RAIPUR PROMO
            </span>
            <span className="font-mono-tech text-[10px] text-[#E85A17] font-medium">
              ● REC
            </span>
          </div>
          <p className="text-sm text-[#55544F] max-w-sm leading-relaxed">
            Grow Local. Go Global. Creative content production, brand films, and
            Meta performance marketing studio in New Rajendra Nagar, Raipur.
          </p>
          <p className="font-mono-tech text-xs text-[#55544F]/90">
            {STUDIO_CONTACT.address}
          </p>
        </div>

        {/* Navigation Links */}
        <div className="lg:col-span-3 space-y-4">
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F]">
            Navigation
          </p>
          <ul className="space-y-2.5 text-sm text-[#55544F]">
            <li>
              <a
                href="#services"
                className="hover:text-[#111111] transition-colors"
              >
                Services & Capabilities
              </a>
            </li>
            <li>
              <a
                href="#work"
                className="hover:text-[#111111] transition-colors"
              >
                Case Studies
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="hover:text-[#111111] transition-colors"
              >
                Growth Plans & ROI
              </a>
            </li>
            <li>
              <a
                href="#founder"
                className="hover:text-[#111111] transition-colors"
              >
                About & Founder
              </a>
            </li>
            <li>
              <a
                href="#faq"
                className="hover:text-[#111111] transition-colors"
              >
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Direct Actions & Channels */}
        <div className="lg:col-span-4 space-y-4">
          <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F]">
            Connect
          </p>
          <div className="space-y-2 text-sm text-[#55544F]">
            <p>
              <a
                href={`tel:${STUDIO_CONTACT.whatsappNumber}`}
                className="font-mono-tech font-semibold text-[#181715] hover:text-[#E85A17] transition-colors"
              >
                {STUDIO_CONTACT.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="hover:text-[#181715] transition-colors"
              >
                {STUDIO_CONTACT.email}
              </a>
            </p>
            <p>
              <a
                href={STUDIO_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#181715] transition-colors"
              >
                <span>{STUDIO_CONTACT.instagramHandle}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={onOpenScheduler}
              className="h-9 px-4 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold rounded-md transition-colors cursor-pointer"
            >
              Book a Call
            </button>
            <button
              type="button"
              onClick={onOpenBrief}
              className="h-9 px-4 border border-[#111111]/20 bg-[#FAF9F6] hover:border-[#111111] text-[#111111] font-mono-tech text-xs rounded-md transition-colors cursor-pointer"
            >
              Brief [{briefCount}]
            </button>
          </div>
        </div>
      </div>

      {/* Quiet Copyright Strip */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono-tech text-[11px] text-[#55544F]">
        <span>© 2026 Raipur Promo. All rights reserved.</span>
        <span>
          Founded by {STUDIO_CONTACT.founderName} · Raipur, Chhattisgarh
        </span>
      </div>
    </footer>
  );
}
