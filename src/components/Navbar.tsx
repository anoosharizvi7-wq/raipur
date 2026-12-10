import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';

interface NavbarProps {
  briefCount: number;
  onOpenBrief: () => void;
  onOpenScheduler: () => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'About', href: '#founder' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar({
  briefCount,
  onOpenBrief,
  onOpenScheduler,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Studio Utility Strip */}
      <div className="bg-[#111111] text-[#F6F5F0]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-2 flex items-center justify-between gap-4 font-mono-tech text-[11px] tracking-wide">
          <div className="truncate">
            <span>RAIPUR, CG ({STUDIO_CONTACT.coords})</span>
            <span className="hidden md:inline text-[#F6F5F0]/40 mx-2.5">·</span>
            <span className="hidden md:inline text-[#F6F5F0]/90">
              Accepting 2 new brands this month
            </span>
          </div>
          <a
            href={`tel:${STUDIO_CONTACT.whatsappNumber}`}
            className="whitespace-nowrap shrink-0 text-[#F6F5F0] hover:text-[#FF8A4C] transition-colors"
          >
            {STUDIO_CONTACT.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Sticky Warm Cream Navbar */}
      <header className="sticky top-0 z-40 bg-[#F6F5F0]/90 backdrop-blur-md border-b border-[#111111]/12">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Geometric Brand Wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E85A17]"
          >
            <span className="font-display text-base sm:text-[17px] font-bold tracking-[0.04em] text-[#181715]">
              RAIPUR PROMO
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] font-medium tracking-wider text-[#E85A17]">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#E85A17] animate-rec-dot"
                aria-hidden="true"
              />
              REC
            </span>
          </a>

          {/* Zone 2: Clean Single-Line Anchor Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#55544F]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 py-1 hover:text-[#111111] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Live Brief Counter + Primary Book a Call CTA */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenBrief}
              className="h-9 px-3.5 border border-[#181715]/20 bg-[#FAF9F6] hover:border-[#E85A17] hover:text-[#E85A17] text-[#181715] font-mono-tech text-xs font-medium tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85A17]"
              aria-label={`Open project brief drawer with ${briefCount} items`}
            >
              Brief [{briefCount}]
            </button>

            <button
              type="button"
              onClick={onOpenScheduler}
              className="hidden sm:inline-flex items-center justify-center h-9 px-4 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85A17]"
            >
              Book a Call
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 border border-[#111111]/20 bg-[#FAF9F6] text-[#111111] hover:border-[#111111] rounded-md transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#111111]/12 bg-[#F6F5F0]">
            <div className="px-5 py-4 flex flex-col divide-y divide-[#111111]/10">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 text-sm font-medium text-[#181715] hover:text-[#E85A17] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenScheduler();
                  }}
                  className="w-full h-11 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
                >
                  Book a Call
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
