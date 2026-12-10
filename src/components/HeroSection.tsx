import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import {
  CLIENT_TICKER_NAMES,
  HERO_CAMPAIGNS,
  STUDIO_METRICS,
} from '../data/studioData';
import { StudioImage } from './StudioMedia';

interface HeroSectionProps {
  onInspectCaseStudy: (caseStudyId: string) => void;
  onOpenScheduler: () => void;
}

export function HeroSection({
  onInspectCaseStudy,
  onOpenScheduler,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCampaign = HERO_CAMPAIGNS[activeIndex];

  return (
    <section id="top" className="border-b border-[#111111]/12 bg-[#F6F5F0]">
      {/* Balanced Editorial Split Hero */}
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#55544F]">
              Grow Local.{' '}
              <span className="text-[#E85A17] font-semibold">Go Global.</span> ·
              New Rajendra Nagar, Raipur
            </p>

            <h1 className="font-display font-bold uppercase text-[#181715] leading-[1.1] text-[clamp(1.9rem,3.35vw,3.05rem)] tracking-[-0.02em] text-balance max-w-xl">
              Cinema-grade{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                content
              </span>{' '}
              built for{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                measurable
              </span>{' '}
              brand growth.
            </h1>

            <p className="text-[15px] sm:text-base text-[#55544F] leading-[1.72] max-w-lg">
              Raipur Promo is a creative production and performance marketing
              agency in Chhattisgarh. We script, shoot, edit, and scale{' '}
              <span className="text-[#181715] font-medium">
                commercial reels, founder films, and Meta ad funnels
              </span>{' '}
              that turn local attention into walk-ins and revenue.
            </p>

            {/* Primary & Secondary Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenScheduler}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-[13px] font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#181715]"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Discovery Call</span>
              </button>

              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 border border-[#111111]/20 bg-[#FAF9F6] hover:border-[#111111] text-[#111111] text-[13px] font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <span>Build Your Package</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Clean Unboxed Capabilities Line */}
            <div className="pt-6 border-t border-[#111111]/12 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono-tech text-[11px] uppercase tracking-wider text-[#55544F]">
              <span>4K Commercial Reels</span>
              <span aria-hidden="true" className="text-[#111111]/25">·</span>
              <span>Brand & Founder Films</span>
              <span aria-hidden="true" className="text-[#111111]/25">·</span>
              <span>Meta Performance Ads</span>
            </div>
          </motion.div>

          {/* Right Interactive Showreel & Campaign Metrics Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#FAF9F6]">
              {/* Card Top Strip */}
              <div className="px-5 py-3.5 border-b border-[#111111]/12 flex items-center justify-between gap-4 bg-[#EBE9E1]/55">
                <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#111111] font-medium">
                  Studio Showreel · Live Proof
                </span>
                <span className="font-mono-tech text-[11px] text-[#55544F]">
                  0{activeIndex + 1} / 0{HERO_CAMPAIGNS.length}
                </span>
              </div>

              {/* Clickable Natural Photography Frame */}
              <div className="relative aspect-[4/3] bg-[#EBE9E1] overflow-hidden group">
                <button
                  type="button"
                  onClick={() => onInspectCaseStudy(activeCampaign.caseStudyId)}
                  className="block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#E85A17]"
                  aria-label={`Inspect ${activeCampaign.client} full case study`}
                >
                  <StudioImage
                    key={activeCampaign.id}
                    src={activeCampaign.image}
                    alt={`${activeCampaign.client} — ${activeCampaign.campaignName}`}
                    fallbackTitle={activeCampaign.client}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/82 via-[#111111]/15 to-transparent" />

                  <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] tracking-wider text-[#F6F5F0] bg-[#111111]/75 backdrop-blur-sm px-2.5 py-1 rounded">
                      {activeCampaign.frameSpec}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-wider text-[#FAF9F6] bg-[#E85A17] px-2.5 py-1 rounded">
                      VIEW
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#F6F5F0]/80 mb-1">
                      {activeCampaign.client}
                    </p>
                    <p className="font-display text-base font-medium text-[#F6F5F0] leading-snug">
                      {activeCampaign.campaignName}
                    </p>
                  </div>
                </button>
              </div>

              {/* 3-Column Metrics Row */}
              <div className="grid grid-cols-3 border-t border-[#111111]/12 divide-x divide-[#111111]/12 bg-[#FAF9F6]">
                <div className="p-4">
                  <p className="font-mono-tech text-lg font-semibold text-[#E85A17]">
                    {activeCampaign.primaryStat}
                  </p>
                  <p className="text-[11px] text-[#55544F] mt-0.5 leading-snug">
                    {activeCampaign.primaryLabel}
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono-tech text-lg font-semibold text-[#111111]">
                    {activeCampaign.secondaryStat}
                  </p>
                  <p className="text-[11px] text-[#55544F] mt-0.5 leading-snug">
                    {activeCampaign.secondaryLabel}
                  </p>
                </div>
                <div className="p-4">
                  <p className="font-mono-tech text-lg font-semibold text-[#111111]">
                    {activeCampaign.tertiaryStat}
                  </p>
                  <p className="text-[11px] text-[#55544F] mt-0.5 leading-snug">
                    {activeCampaign.tertiaryLabel}
                  </p>
                </div>
              </div>

              {/* Campaign Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Switch featured Raipur campaign"
                className="grid grid-cols-3 border-t border-[#111111]/12 divide-x divide-[#111111]/12 bg-[#EBE9E1]"
              >
                {HERO_CAMPAIGNS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`py-3 px-3 text-left font-mono-tech text-[11px] tracking-wider transition-colors cursor-pointer whitespace-nowrap truncate ${
                        isActive
                          ? 'bg-[#111111] text-[#F6F5F0]'
                          : 'text-[#55544F] hover:text-[#111111] hover:bg-[#FAF9F6]'
                      }`}
                    >
                      <span
                        className={
                          isActive ? 'text-[#FF8A4C] mr-1.5' : 'text-[#55544F]/70 mr-1.5'
                        }
                      >
                        0{idx + 1}
                      </span>
                      {item.client.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Width 4-Column Unified Metrics Strip */}
      <div className="border-t border-[#111111]/12 bg-[#FAF9F6]">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#111111]/12">
            {STUDIO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-6 sm:py-7 ${
                  idx % 2 === 1 ? 'pl-6 lg:pl-8' : 'pr-6 lg:pr-8'
                } ${idx > 0 ? 'lg:pl-8' : ''}`}
              >
                <p className="font-mono-tech text-2xl sm:text-[1.75rem] font-semibold text-[#111111]">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-[13px] text-[#55544F] mt-1 font-medium">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Clean Monochrome Client Marquee */}
      <div className="border-t border-[#111111]/12 bg-[#EBE9E1] overflow-hidden py-3.5">
        <div className="animate-marquee" aria-label="Featured Raipur Promo clients">
          {[0, 1].map((dupIdx) => (
            <div
              key={dupIdx}
              className="flex items-center shrink-0"
              aria-hidden={dupIdx === 1}
            >
              {CLIENT_TICKER_NAMES.map((clientName) => (
                <div key={`${dupIdx}-${clientName}`} className="flex items-center">
                  <span className="font-display text-xs sm:text-[13px] font-medium uppercase tracking-[0.14em] px-7 sm:px-9 text-[#111111]/85 whitespace-nowrap">
                    {clientName}
                  </span>
                  <span
                    className="text-[#E85A17] font-mono-tech text-[10px] select-none"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
