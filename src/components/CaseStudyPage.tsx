import { ArrowLeft, ArrowUpRight, Check, Plus } from 'lucide-react';
import { CASE_STUDIES, formatINR } from '../data/studioData';
import { BriefItem, CaseStudy } from '../types/studio';
import { StudioImage } from './StudioMedia';

interface CaseStudyPageProps {
  study: CaseStudy;
  onNavigateHome: (section?: string) => void;
  onSelectCaseStudy: (caseStudyId: string) => void;
  onBookSimilarShoot: (item: BriefItem) => void;
  onOpenScheduler: () => void;
}

export function CaseStudyPage({
  study,
  onNavigateHome,
  onSelectCaseStudy,
  onBookSimilarShoot,
  onOpenScheduler,
}: CaseStudyPageProps) {
  const moreStudies = CASE_STUDIES.filter((c) => c.id !== study.id).slice(0, 3);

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
            <button
              type="button"
              onClick={() => onNavigateHome('work')}
              className="hover:text-[#111111] transition-colors cursor-pointer"
            >
              Case Studies
            </button>
            <span>/</span>
            <span className="text-[#E85A17] font-semibold">{study.client}</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigateHome('work')}
            className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-wider text-[#181715] hover:text-[#E85A17] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Case Studies</span>
          </button>
        </div>
      </div>

      {/* Hero Split */}
      <section className="border-b border-[#111111]/12 py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="rounded-xl overflow-hidden border border-[#111111]/15 bg-[#FAF9F6] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto bg-[#EBE9E1] border-b lg:border-b-0 lg:border-r border-[#111111]/12 overflow-hidden">
              <StudioImage
                src={study.image}
                alt={`${study.client} — ${study.title}`}
                fallbackTitle={study.client}
                className="w-full h-full object-cover min-h-[300px]"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#EBE9E1]/60 gap-8">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E85A17] font-semibold mb-2">
                  CASE STUDY [{study.index}] · {study.category}
                </p>
                <p className="font-mono-tech text-xs text-[#55544F] mb-3">
                  {study.client} · {study.location} · {study.year}
                </p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#181715] leading-[1.15]">
                  {study.title}
                </h1>
                <p className="font-mono-tech text-xs text-[#55544F] mt-3">
                  Format: {study.format}
                </p>
              </div>

              <div className="border-t border-[#111111]/15 pt-6">
                <p className="font-mono-tech text-4xl font-semibold text-[#E85A17]">
                  {study.headlineMetric}
                </p>
                <p className="text-sm font-medium text-[#181715] mt-1 mb-6">
                  {study.headlineMetricLabel}
                </p>

                <div className="grid grid-cols-3 gap-4 border-t border-[#111111]/15 pt-5">
                  {study.secondaryMetrics.map((metric) => (
                    <div key={metric.label}>
                      <p className="font-mono-tech text-base font-semibold text-[#181715]">
                        {metric.value}
                      </p>
                      <p className="text-[11px] text-[#55544F] mt-0.5">
                        {metric.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brief, Execution, Deliverables, Results */}
      <section className="border-b border-[#111111]/12 bg-[#FAF9F6] py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#111111]/12 bg-[#F6F5F0] p-6 sm:p-8 space-y-3">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E85A17] font-semibold">
                01. The Client Brief
              </h2>
              <p className="text-sm sm:text-[15px] text-[#181715] leading-relaxed">
                {study.brief}
              </p>
            </div>

            <div className="rounded-xl border border-[#111111]/12 bg-[#F6F5F0] p-6 sm:p-8 space-y-3">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#E85A17] font-semibold">
                02. Studio Production &amp; Execution
              </h2>
              <p className="text-sm sm:text-[15px] text-[#181715] leading-relaxed">
                {study.execution}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#111111]/12 bg-[#EBE9E1]/50 p-6 sm:p-8 space-y-4">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F] font-semibold">
                03. Exact Deliverables Produced
              </h2>
              <ul className="space-y-3 text-sm sm:text-[15px] text-[#181715]">
                {study.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#E85A17] shrink-0 mt-1"
                      strokeWidth={2.2}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#111111]/12 bg-[#F6F5F0] p-6 sm:p-8 space-y-4">
              <h2 className="font-mono-tech text-[11px] uppercase tracking-widest text-[#55544F] font-semibold">
                04. Verified Campaign Results
              </h2>
              <ul className="space-y-3 text-sm sm:text-[15px] text-[#181715]">
                {study.results.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="font-mono-tech text-xs text-[#E85A17] font-semibold mt-1 shrink-0"
                      aria-hidden="true"
                    >
                      →
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Recommended Package CTA */}
          <div className="rounded-xl bg-[#181715] text-[#FAF9F6] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FF8A4C]">
                Recommended Package for Similar Results
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold mt-1">
                {study.recommendedBriefItem.name} ·{' '}
                <span className="font-mono-tech text-lg text-[#FF8A4C]">
                  {formatINR(study.recommendedBriefItem.price)}
                  {study.recommendedBriefItem.billing === 'monthly'
                    ? '/mo'
                    : ' one-time'}
                </span>
              </p>
              <p className="text-xs sm:text-sm text-[#FAF9F6]/75 mt-1">
                {study.recommendedBriefItem.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onBookSimilarShoot(study.recommendedBriefItem)}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 bg-[#E85A17] hover:bg-[#FAF9F6] text-[#FAF9F6] hover:text-[#181715] text-xs font-semibold tracking-wide rounded-md transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Book a Similar Shoot</span>
              </button>
              <button
                type="button"
                onClick={onOpenScheduler}
                className="h-11 px-5 border border-[#FAF9F6]/25 hover:border-[#FAF9F6] text-[#FAF9F6] text-xs font-medium rounded-md transition-colors cursor-pointer"
              >
                Book Strategy Call
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies */}
      <section className="border-b border-[#111111]/12 bg-[#EBE9E1]/55 py-14 sm:py-20">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-10 space-y-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-[#181715]">
              More verified{' '}
              <span className="font-editorial-italic text-[#E85A17] text-[1.06em]">
                case studies
              </span>
            </h2>
            <button
              type="button"
              onClick={() => onNavigateHome('work')}
              className="font-mono-tech text-xs uppercase tracking-wider text-[#181715] hover:text-[#E85A17] transition-colors cursor-pointer"
            >
              All Work [06]
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {moreStudies.map((item) => (
              <article
                key={item.id}
                className="group rounded-xl overflow-hidden border border-[#111111]/12 bg-[#FAF9F6] hover:border-[#111111]/35 transition-colors flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(item.id)}
                  className="flex flex-col flex-1 text-left w-full cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#EBE9E1] border-b border-[#111111]/10">
                    <StudioImage
                      src={item.image}
                      alt={`${item.client} — ${item.title}`}
                      fallbackTitle={item.client}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                    <div>
                      <p className="font-mono-tech text-[11px] text-[#55544F] mb-1">
                        {item.client} · {item.category}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#181715] group-hover:text-[#E85A17] transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <div className="pt-3 border-t border-[#111111]/10 flex items-center justify-between">
                      <span className="font-mono-tech text-sm font-semibold text-[#E85A17]">
                        {item.headlineMetric}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[#181715] group-hover:text-[#E85A17] transition-colors">
                        <span>Inspect</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
