import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface FooterProps {
  briefCount: number;
  onNavigateHome: (section?: string) => void;
  onOpenWebsiteManagement: () => void;
  onOpenBrief: () => void;
  onOpenScheduler: () => void;
}

export function Footer({
  briefCount,
  onNavigateHome,
  onOpenWebsiteManagement,
  onOpenBrief,
  onOpenScheduler,
}: FooterProps) {
  return (
    <footer className="bg-[#F6F5F0] text-[#111111]">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 border-b border-[#111111]/12">
        {/* Studio Brand Column */}
        <div className="lg:col-span-5 space-y-4">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <span className="font-display text-base font-bold tracking-[0.04em] text-[#181715]">
              RAIPUR PROMO
            </span>
            <span className="font-mono-tech text-[10px] text-[#E85A17] font-medium">
              ● REC
            </span>
          </button>
          <p className="text-sm text-[#55544F] max-w-sm leading-relaxed">
            Grow Local. Go Global. Creative content production, Meta performance
            marketing, UI/UX design, and full-service website management studio
            in New Rajendra Nagar, Raipur.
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
              <button
                type="button"
                onClick={() => onNavigateHome('services')}
                className="hover:text-[#111111] transition-colors cursor-pointer"
              >
                Services &amp; Capabilities
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={onOpenWebsiteManagement}
                className="hover:text-[#E85A17] transition-colors cursor-pointer"
              >
                Website Management &amp; UI/UX
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateHome('work')}
                className="hover:text-[#111111] transition-colors cursor-pointer"
              >
                Case Studies
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateHome('pricing')}
                className="hover:text-[#111111] transition-colors cursor-pointer"
              >
                Growth Plans &amp; ROI
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateHome('founder')}
                className="hover:text-[#111111] transition-colors cursor-pointer"
              >
                About &amp; Founder
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigateHome('faq')}
                className="hover:text-[#111111] transition-colors cursor-pointer"
              >
                FAQ
              </button>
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
