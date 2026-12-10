import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  CLIENT_REVIEWS,
  FOUNDER_DATA,
  PROCESS_STEPS,
} from '../data/studioData';
import { StudioImage } from './StudioMedia';

interface ProcessFounderReviewsProps {
  onOpenScheduler: () => void;
}

export function ProcessFounderReviews({
  onOpenScheduler,
}: ProcessFounderReviewsProps) {
  return (
    <>
      {/* 4-Step Production Process Timeline */}
      <section id="process" className="border-b border-[#111111]/12 bg-[#EBE9E1]/60 py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
                Studio Workflow · From Brief to Scale
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
                Four disciplined steps.{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                  zero chaos.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-[15px] text-[#55544F] max-w-md leading-relaxed">
              Designed so business owners spend under three hours a month on set
              while their brand shows up with cinema polish every week.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-[#111111]/12 bg-[#FAF9F6] p-6 flex flex-col justify-between gap-7"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px] pb-3.5 mb-5 border-b border-[#111111]/12">
                    <span className="text-[#E85A17] font-semibold">
                      STEP {item.step}
                    </span>
                    <span className="text-[#55544F]">{item.duration}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#111111] mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#55544F] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#111111] pt-3.5 border-t border-[#111111]/10">
                  {idx < PROCESS_STEPS.length - 1
                    ? `Next → 0${idx + 2} ${PROCESS_STEPS[idx + 1].title}`
                    : 'Continuous Monthly Loop'}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us & Founder Feature */}
      <section id="founder" className="border-b border-[#111111]/12 bg-[#F6F5F0] py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#FAF9F6] grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Portrait Column (5 cols) */}
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#111111]/12 flex flex-col justify-between bg-[#EBE9E1]/60">
              <div className="px-6 py-3.5 border-b border-[#111111]/12 flex items-center justify-between font-mono-tech text-[11px]">
                <span className="text-[#111111] font-semibold uppercase">
                  About Raipur Promo
                </span>
                <span className="text-[#55544F]">New Rajendra Nagar</span>
              </div>

              <div className="aspect-[4/4] sm:aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[440px] bg-[#EBE9E1] overflow-hidden">
                <StudioImage
                  src={FOUNDER_DATA.portrait}
                  alt={`${FOUNDER_DATA.name}, ${FOUNDER_DATA.title}`}
                  fallbackTitle={FOUNDER_DATA.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="px-6 py-3.5 border-t border-[#111111]/12 bg-[#FAF9F6] flex items-center justify-between font-mono-tech text-[11px]">
                <span className="font-semibold text-[#111111]">
                  {FOUNDER_DATA.name}
                </span>
                <span className="text-[#55544F]">Founder & Creative Lead</span>
              </div>
            </div>

            {/* Editorial Copy & Quote Column (7 cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
                  Studio Philosophy · Capped Roster Model
                </p>

                <h2 className="font-display text-2xl sm:text-[1.8rem] lg:text-[1.95rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance mb-5">
                  Built for{' '}
                  <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                    ambitious
                  </span>{' '}
                  Raipur brands.
                </h2>

                <blockquote className="font-display text-lg sm:text-xl font-medium text-[#181715] leading-[1.45] text-balance mb-6">
                  “{FOUNDER_DATA.quote}”
                </blockquote>

                <div className="space-y-4 text-[15px] text-[#55544F] leading-[1.72] max-w-2xl">
                  {FOUNDER_DATA.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-7">
                <div className="grid grid-cols-1 sm:grid-cols-3 rounded-lg overflow-hidden border border-[#111111]/12 bg-[#EBE9E1]/60 divide-y sm:divide-y-0 sm:divide-x divide-[#111111]/12">
                  {FOUNDER_DATA.credentials.map((cred) => (
                    <div key={cred.label} className="p-4">
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#55544F]">
                        {cred.label}
                      </p>
                      <p className="font-mono-tech text-xs font-semibold text-[#111111] mt-1">
                        {cred.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#111111]/12">
                  <div>
                    <p className="font-display text-base font-semibold text-[#111111]">
                      {FOUNDER_DATA.name}
                    </p>
                    <p className="text-xs text-[#55544F] mt-0.5">
                      {FOUNDER_DATA.title}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenScheduler}
                    className="inline-flex items-center justify-center gap-2 h-11 px-5 bg-[#E85A17] hover:bg-[#181715] text-[#FAF9F6] text-xs font-semibold tracking-wide rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book Strategy Call with Ashutosh</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="border-b border-[#111111]/12 bg-[#EBE9E1]/60 py-16 sm:py-24">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#E85A17] font-semibold mb-3">
                Client Proof · Verified Raipur Founders
              </p>
              <h2 className="font-display text-2xl sm:text-[1.85rem] lg:text-[2.05rem] font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15] text-balance">
                Trusted by ambitious{' '}
                <span className="font-editorial-italic text-[#E85A17] text-[1.08em]">
                  local leaders.
                </span>
              </h2>
            </div>
            <p className="font-mono-tech text-[11px] text-[#55544F] uppercase tracking-wider">
              Automotive · Education · D2C Retail
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {CLIENT_REVIEWS.map((review, idx) => (
              <motion.article
                key={review.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-xl border border-[#111111]/12 bg-[#FAF9F6] p-6 sm:p-7 flex flex-col justify-between gap-7"
              >
                <div>
                  <div className="flex items-center justify-between font-mono-tech text-[11px] pb-4 mb-5 border-b border-[#111111]/12">
                    <span className="text-[#55544F]">{review.index}</span>
                    <span className="text-[#E85A17] font-semibold">
                      {review.outcome}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#111111] leading-[1.72]">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#111111]/10">
                  <p className="font-display text-base font-semibold text-[#111111]">
                    {review.author}
                  </p>
                  <p className="font-mono-tech text-xs text-[#55544F] mt-0.5">
                    {review.role}, {review.company}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
