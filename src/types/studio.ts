export type BillingCycle = 'monthly' | 'one-time';

export type PortfolioCategory = 'All' | 'Reels & Video' | 'Brand Films' | 'Product & Ads';

export type PricingTab = 'all' | 'content' | 'ads' | 'websites';

export type AdIndustryKey =
  | 'automotive'
  | 'education'
  | 'retail'
  | 'realestate'
  | 'd2c';

export type AppRoute =
  | { page: 'home'; section?: string }
  | { page: 'service'; serviceId: string }
  | { page: 'website-management' }
  | { page: 'case-study'; caseStudyId: string }
  | { page: 'brief' }
  | { page: 'book-call' };

export interface BriefItem {
  id: string;
  name: string;
  category: string;
  price: number;
  billing: BillingCycle;
  summary: string;
  metaAdBudget?: number;
  metaIndustry?: string;
}

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All'>;
  location: string;
  year: string;
  format: string;
  image?: string;
  visualType?: 'photo' | 'ad-storyboard';
  headlineMetric: string;
  headlineMetricLabel: string;
  secondaryMetrics: { label: string; value: string }[];
  brief: string;
  execution: string;
  deliverables: string[];
  results: string[];
  recommendedBriefItem: BriefItem;
}

export interface FeatureDetail {
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  startingPrice: string;
  startingPriceNumeric: number;
  billing: BillingCycle;
  timeline: string;
  idealFor: string;
  previewImage?: string;
  secondaryImage?: string;
  previewCaption: string;
  overview: string[];
  whyItMatters: string;
  detailedFeatures: FeatureDetail[];
  benefits: FeatureDetail[];
  processSteps: ServiceProcessStep[];
  deliverables: string[];
  productionNotes: string;
  briefItem: BriefItem;
}

export interface WebsitePillar {
  id: string;
  number: string;
  serviceId: string;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

export interface WebsiteManagementContent {
  eyebrow: string;
  introParagraphs: string[];
  importanceTitle: string;
  importanceBody: string[];
  importanceStats: { value: string; label: string; detail: string }[];
  pillars: WebsitePillar[];
  coreFeatures: FeatureDetail[];
  businessBenefits: FeatureDetail[];
  workflowSteps: { step: string; duration: string; title: string; description: string }[];
}

export interface PricingPlan {
  id: string;
  code: string;
  name: string;
  group: Exclude<PricingTab, 'all'>;
  price: number;
  billing: BillingCycle;
  popular?: boolean;
  tagline: string;
  features: string[];
  turnaround: string;
}

export interface AdIndustryBenchmark {
  key: AdIndustryKey;
  label: string;
  cpmMin: number;
  cpmMax: number;
  cplMin: number;
  cplMax: number;
  conversionNote: string;
  sampleHook: string;
}

export interface HeroCampaignMetric {
  id: string;
  caseStudyId: string;
  client: string;
  campaignName: string;
  image: string;
  frameSpec: string;
  primaryStat: string;
  primaryLabel: string;
  secondaryStat: string;
  secondaryLabel: string;
  tertiaryStat: string;
  tertiaryLabel: string;
  summary: string;
}

export interface ReviewItem {
  id: string;
  index: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
