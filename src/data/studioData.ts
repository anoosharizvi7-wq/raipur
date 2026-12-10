import {
  AdIndustryBenchmark,
  CaseStudy,
  FaqItem,
  HeroCampaignMetric,
  PricingPlan,
  ReviewItem,
  ServiceItem,
} from '../types/studio';

export const HERO_BACKDROP_IMAGE =
  '/src/assets/images/hero_lead_gen_funnel_1796922795097.jpg';

export const STUDIO_CONTACT = {
  phoneDisplay: '+91 70007 44475',
  whatsappNumber: '917000744475',
  email: 'hello@raipurpromo.com',
  instagramHandle: '@raipur_promo',
  instagramUrl: 'https://instagram.com/raipur_promo',
  address: 'New Rajendra Nagar, Raipur, Chhattisgarh 492001',
  coords: '21.2514° N, 81.6296° E',
  founderName: 'Ashutosh Goswami',
  founderRole: 'Founder & Creative Lead',
};

export const STUDIO_METRICS = [
  { value: '50+', label: 'Local Brands Grown' },
  { value: '500+', label: 'Reels & Brand Films' },
  { value: '100+', label: 'Meta Ad Campaigns' },
  { value: '2+', label: 'Years in Chhattisgarh' },
];

export const CLIENT_TICKER_NAMES = [
  'Viswanath Honda',
  'Youth Icon Academy',
  'Glorya Candle',
  'Madhuram Mobile',
  'Sangita Textiles',
  'Om Designer Studio',
];

export const HERO_CAMPAIGNS: HeroCampaignMetric[] = [
  {
    id: 'hero-honda',
    caseStudyId: 'viswanath-honda',
    client: 'Viswanath Honda',
    campaignName: 'Meta Ads Lead Funnel & Test-Ride Campaigns',
    image: '/src/assets/images/hero_lead_gen_funnel_1796922795097.jpg',
    frameSpec: 'META ADS · LEAD GENERATION · RAIPUR',
    primaryStat: '4.8x',
    primaryLabel: 'Campaign ROAS',
    secondaryStat: '310+',
    secondaryLabel: 'Test-Ride Leads / 30d',
    tertiaryStat: '₹58',
    tertiaryLabel: 'Avg. Cost Per Lead',
    summary:
      'High-impact showroom reveal reels paired with hyper-local Raipur Meta lead forms.',
  },
  {
    id: 'hero-youth-icon',
    caseStudyId: 'youth-icon-academy',
    client: 'Youth Icon Academy',
    campaignName: 'Meta Admission Funnel & Lead Qualification',
    image: '/src/assets/images/hero_meta_ads_desk_1796922801455.jpg',
    frameSpec: 'PAID SOCIAL · ADMISSION LEADS · RAIPUR',
    primaryStat: '420+',
    primaryLabel: 'Counseling Inquiries',
    secondaryStat: '₹42',
    secondaryLabel: 'Cost Per Student Lead',
    tertiaryStat: '3.6x',
    tertiaryLabel: 'Batch Enrollment Lift',
    summary:
      'Documentary-grade founder storytelling that turned cold parent impressions into campus walk-ins.',
  },
  {
    id: 'hero-glorya',
    caseStudyId: 'glorya-candle',
    client: 'Glorya Candle',
    campaignName: 'Festive Meta Performance & ROAS Scaling',
    image: '/src/assets/images/hero_ad_creative_review_1796922800975.jpg',
    frameSpec: 'META ROAS · CREATIVE TESTING · RAIPUR',
    primaryStat: '5.2x',
    primaryLabel: 'Festive Season ROAS',
    secondaryStat: '2.9x',
    secondaryLabel: 'Catalogue Conversion',
    tertiaryStat: '180K+',
    tertiaryLabel: 'Organic Reel Views',
    summary:
      'Tactile macro candle photography and sensory reels engineered for Diwali gifting orders.',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'viswanath-honda',
    index: '01',
    client: 'Viswanath Honda',
    title: 'Automotive Launch Reel Campaign',
    category: 'Reels & Video',
    location: 'Raipur, CG',
    year: '2026',
    format: '9:16 Cinema Reels + Meta Lead Funnel',
    image: '/src/assets/images/light_auto_commercial_1796843733652.jpg',
    visualType: 'photo',
    headlineMetric: '310+',
    headlineMetricLabel: 'Qualified Test-Ride Leads in 30 Days',
    secondaryMetrics: [
      { label: 'Blended ROAS', value: '4.8x' },
      { label: 'Avg. CPL', value: '₹58' },
      { label: 'Local Reach', value: '4.2L+' },
    ],
    brief:
      'Viswanath Honda needed to break away from generic dealer graphics during a major flagship launch in Raipur and drive measurable showroom test-ride bookings within a 25 km radius.',
    execution:
      'We transformed the showroom floor after hours with overhead cinema softboxes and a 12-foot dolly track. Our team scripted 8 high-retention reveal hooks focused on real exhaust notes, EMI clarity, and 2-hour delivery turnaround, then wired every reel directly into a WhatsApp & Meta instant lead funnel.',
    deliverables: [
      '8 Cinema-Grade Showroom Launch Reels (4K 9:16)',
      '3 Paid Meta Ad Hook Variations per Offer',
      'Local Raipur Geo-Targeted Lead Form Funnel',
      'WhatsApp Automated Test-Ride Qualification Flow',
    ],
    results: [
      '310+ verified test-ride bookings generated in the first 30 days',
      'Cost per lead lowered by 44% compared to previous static dealer ads',
      'Over 420,000 targeted local views across Raipur and Naya Raipur',
    ],
    recommendedBriefItem: {
      id: 'content-growth',
      name: 'Content Growth Retainer',
      category: 'Content Retainers',
      price: 20000,
      billing: 'monthly',
      summary: '12 Reels, 12 Social Posts, Founder Videos, 2 Shoot Days',
    },
  },
  {
    id: 'youth-icon-academy',
    index: '02',
    client: 'Youth Icon Academy',
    title: 'Founder Branding & Student Admission Campaign',
    category: 'Brand Films',
    location: 'Raipur, CG',
    year: '2026',
    format: 'Documentary Founder Films + Meta Admission Ads',
    image: '/src/assets/images/bts_founder_interview_1796842034749.jpg',
    visualType: 'photo',
    headlineMetric: '420+',
    headlineMetricLabel: 'Student Counseling Inquiries in 45 Days',
    secondaryMetrics: [
      { label: 'Cost Per Inquiry', value: '₹42' },
      { label: 'Show-Up Rate', value: '68%' },
      { label: 'Video Watch Time', value: '71%' },
    ],
    brief:
      'Parents and students in Chhattisgarh rarely trust banner ads when choosing an academy. Youth Icon Academy needed authentic authority that showcased mentorship depth and student transformations.',
    execution:
      'We directed a 2-camera documentary series featuring the founder addressing real exam anxieties and career clarity, shot in crisp natural window light with broadcast boom audio. These authority films ran as top-of-funnel trust builders followed by retargeted admission counseling ads.',
    deliverables: [
      '1 Flagship Academy Brand Film (2 min 15 sec)',
      '10 Founder Authority Talking-Head Reels',
      '6 Student Result Testimonial Micro-Docs',
      'Full-Funnel Meta Admission Lead Campaign',
    ],
    results: [
      '420+ parent and student counseling inquiries in a single admission cycle',
      '₹42 average cost per qualified inquiry across Raipur & Bilaspur',
      '68% campus counseling show-up rate driven by pre-visit video trust',
    ],
    recommendedBriefItem: {
      id: 'service-brand-films',
      name: 'Brand & Founder Film Production',
      category: 'Production',
      price: 18000,
      billing: 'one-time',
      summary: 'Scripted founder film, 2-camera interview setup, color grade & cutdowns',
    },
  },
  {
    id: 'glorya-candle',
    index: '03',
    client: 'Glorya Candle',
    title: 'Artisanal Product Photography & Festive Reels',
    category: 'Product & Ads',
    location: 'Raipur, CG',
    year: '2025',
    format: 'Macro Studio Photography + Sensory Product Reels',
    image: '/src/assets/images/natural_candle_product_1796842033886.jpg',
    visualType: 'photo',
    headlineMetric: '5.2x',
    headlineMetricLabel: 'Festive Gifting Campaign ROAS',
    secondaryMetrics: [
      { label: 'Catalog Lift', value: '2.9x' },
      { label: 'Organic Views', value: '180K+' },
      { label: 'Repeat B2B Orders', value: '34' },
    ],
    brief:
      'Glorya Candle crafted premium soy-wax fragrances in Raipur, but flat phone photography was capping their pricing power and making festive corporate gifting pitches difficult.',
    execution:
      'We built a tactile travertine and directional tungsten studio set in New Rajendra Nagar. Using macro probe lenses and 60fps slow-motion flame captures, we shot an entire 24-SKU catalogue alongside 6 atmospheric gifting reels tailored for Instagram shopping and WhatsApp catalogues.',
    deliverables: [
      '45 Retouched Macro Product & Lifestyle Stills',
      '6 Slow-Motion Sensory Product Reels',
      'Festive Corporate Gifting Digital Lookbook',
      'Direct-to-WhatsApp Meta Carousel Ad Pack',
    ],
    results: [
      '5.2x return on ad spend during Diwali & wedding gifting quarter',
      '2.9x increase in catalogue-to-order conversion on WhatsApp Business',
      'Secured 34 bulk corporate and wedding hamper orders in Raipur',
    ],
    recommendedBriefItem: {
      id: 'service-product-photo',
      name: 'Product Photography & Macro Reels',
      category: 'Production',
      price: 12000,
      billing: 'one-time',
      summary: 'Studio set design, 25+ retouched stills & 4 product showcase reels',
    },
  },
  {
    id: 'madhuram-mobile',
    index: '04',
    client: 'Madhuram Mobile',
    title: 'Viral Short-Form Tech Reels',
    category: 'Reels & Video',
    location: 'Raipur, CG',
    year: '2026',
    format: 'High-Tempo Retail Reels + Offer Hooks',
    image: '/src/assets/images/bts_mobile_tabletop_1796842034798.jpg',
    visualType: 'photo',
    headlineMetric: '1.1M+',
    headlineMetricLabel: 'Local Raipur Organic Reel Views',
    secondaryMetrics: [
      { label: 'Walk-In Lift', value: '+64%' },
      { label: 'Reels Delivered', value: '36' },
      { label: 'Avg. Watch Hold', value: '82%' },
    ],
    brief:
      'Electronics retail in Raipur is intensely price-competitive. Madhuram Mobile wanted to become the city’s most recognizable destination for flagship smartphone upgrades and zero-down-payment EMI deals.',
    execution:
      'We paired brutalist tabletop cinematography on motorized sliders with fast-paced, charismatic in-store scripts in crisp Hinglish. Every reel opened with a 1.5-second visual pattern interrupt and closed with a clear store-visit incentive.',
    deliverables: [
      '12 Monthly Short-Form Tech & Offer Reels',
      'Flagship Launch Tabletop B-Roll Library',
      'In-Store Script Coaching & Hook Testing',
      'Hyper-Local Instagram Boost Strategy',
    ],
    results: [
      '1.1M+ combined views concentrated across Raipur, Durg, and Bhilai',
      '+64% monthly showroom walk-ins citing Instagram reels at checkout',
      'Sold out flagship launch inventory within 72 hours of reel drop',
    ],
    recommendedBriefItem: {
      id: 'content-starter',
      name: 'Content Starter Retainer',
      category: 'Content Retainers',
      price: 10000,
      billing: 'monthly',
      summary: '6 Reels, 6 Social Posts, Scripts & Strategy, 1 Shoot Day',
    },
  },
  {
    id: 'sangita-textiles',
    index: '05',
    client: 'Sangita Textiles',
    title: 'Festive Collection Meta Ad Creatives',
    category: 'Product & Ads',
    location: 'Raipur, CG',
    year: '2025',
    format: 'High-CTR Meta Carousels & Collection Ad System',
    image: '/src/assets/images/light_textile_campaign_1796843732147.jpg',
    visualType: 'photo',
    headlineMetric: '3.9%',
    headlineMetricLabel: 'Average Outbound Ad CTR (2.4x Industry Avg)',
    secondaryMetrics: [
      { label: 'Festive ROAS', value: '6.1x' },
      { label: 'WhatsApp Chats', value: '890+' },
      { label: 'Cost Per Chat', value: '₹19' },
    ],
    brief:
      'Ahead of Teej and Diwali, Sangita Textiles needed a scalable ad creative system capable of showcasing 100+ saree and ethnic collections to Raipur shoppers without creative fatigue.',
    execution:
      'We engineered a modular Swiss-editorial ad creative matrix: crisp fabric texture crops, transparent price/offer typography, and rapid-cut drape reels structured for Meta Advantage+ and Click-to-WhatsApp campaigns.',
    deliverables: [
      '18 High-CTR Static & Carousel Ad Creatives',
      '6 Rapid-Drape Collection Reels (15 sec)',
      'Click-to-WhatsApp Meta Ad Account Architecture',
      'Weekly Creative Refresh & ROAS Reporting',
    ],
    results: [
      '890+ direct WhatsApp shopping inquiries at ₹19 average cost per chat',
      '3.9% average link click-through rate across Raipur female audiences',
      '6.1x attributed festive showroom & WhatsApp order ROAS',
    ],
    recommendedBriefItem: {
      id: 'meta-ads-mgmt',
      name: 'Meta Performance Ads Management',
      category: 'Meta Ads',
      price: 5000,
      billing: 'monthly',
      summary: 'Campaign setup, Raipur audience targeting, ad copy & weekly optimization',
      metaAdBudget: 25000,
      metaIndustry: 'Retail & Fashion',
    },
  },
  {
    id: 'om-designer-studio',
    index: '06',
    client: 'Om Designer Studio',
    title: 'Bridal & Couture Film Series',
    category: 'Brand Films',
    location: 'Raipur, CG',
    year: '2026',
    format: 'Editorial Lookbook Films + Bridal Campaign',
    image: '/src/assets/images/natural_bridal_editorial_1796842036944.jpg',
    visualType: 'photo',
    headlineMetric: '48',
    headlineMetricLabel: 'High-Ticket Bridal Appointments Booked',
    secondaryMetrics: [
      { label: 'Avg. Order Value', value: '₹85K+' },
      { label: 'Saves Per Reel', value: '4.2K' },
      { label: 'Profile Visits', value: '94K+' },
    ],
    brief:
      'Om Designer Studio wanted to position its custom bridal lehengas and handwoven silk couture alongside metro designer houses, attracting brides across Chhattisgarh willing to book private studio consultations.',
    execution:
      'Shot on cinema primes in an architectural courtyard during golden hour with controlled negative fill and haze. We cut a 4-part bridal mood film series paired with tactile embroidery close-ups and calm editorial pacing.',
    deliverables: [
      '4 Editorial Bridal Couture Films (4K 24fps)',
      '30 High-Resolution Lookbook Stills',
      'Instagram Grid Curation & Launch Sequencing',
      'Private Consultation Retargeting Ads',
    ],
    results: [
      '48 private bridal couture consultations booked directly via Instagram & WhatsApp',
      'Average bridal reel saved over 4,200 times by brides-to-be in Central India',
      'Elevated average client ticket value past ₹85,000 per bridal trousseau',
    ],
    recommendedBriefItem: {
      id: 'content-growth',
      name: 'Content Growth Retainer',
      category: 'Content Retainers',
      price: 20000,
      billing: 'monthly',
      summary: '12 Reels, 12 Social Posts, Founder Videos, 2 Shoot Days',
    },
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'srv-reels',
    number: '01',
    title: 'Reels & Short-Form',
    subtitle: 'Scroll-stopping vertical cinema engineered for local reach & inquiries',
    startingPrice: '₹10,000/mo',
    startingPriceNumeric: 10000,
    billing: 'monthly',
    timeline: '1–2 Shoot Days / Month · 72hr Edit Turnaround',
    idealFor: 'Showrooms, Cafes, Retail Brands, Clinics & Local Leaders',
    previewImage:
      '/assets/aistudio/Gemini_Generated_Image_gxd3ytgxd3ytgxd3_d15253a7.jpeg',
    previewCaption: '9:16 4K Cinema · Scripted Hooks · Sound Design',
    deliverables: [
      '6 to 12 scripted short-form reels per month',
      'On-location lighting, cinema camera & wireless audio crew',
      'Hook-first editing, motion captions & custom sound design',
      'Monthly content calendar & trend adaptation for Raipur',
    ],
    productionNotes:
      'Every shoot day is pre-blocked with shot lists and approved Hinglish/English scripts so your team spends zero hours guessing on camera.',
    briefItem: {
      id: 'content-starter',
      name: 'Content Starter Retainer',
      category: 'Content Retainers',
      price: 10000,
      billing: 'monthly',
      summary: '6 Reels, 6 Social Posts, Scripts & Strategy, 1 Shoot Day',
    },
  },
  {
    id: 'srv-brand-films',
    number: '02',
    title: 'Brand & Founder Films',
    subtitle: 'Documentary-grade storytelling that builds instant category authority',
    startingPrice: '₹18,000',
    startingPriceNumeric: 18000,
    billing: 'one-time',
    timeline: '10 Days Concept to Final 4K Master',
    idealFor: 'Academies, Healthcare, Manufacturing, Couture & Founders',
    previewImage: '/src/assets/images/bts_founder_interview_1796842034749.jpg',
    previewCaption: '2-Camera Interview Rig · Broadcast Audio · Color Grade',
    deliverables: [
      'Narrative scripting & founder interview preparation',
      'Full-day 2-camera 4K production with cinema lighting rig',
      '1 flagship brand film (90–150 sec) + 4 vertical cutdowns',
      'Licensed score, professional mixing & film color grading',
    ],
    productionNotes:
      'Designed to sit at the top of your website, WhatsApp pitch deck, and Meta retargeting funnel so prospects trust you before the first call.',
    briefItem: {
      id: 'service-brand-films',
      name: 'Brand & Founder Film Production',
      category: 'Production',
      price: 18000,
      billing: 'one-time',
      summary: 'Flagship founder/brand film + 4 vertical social cutdowns',
    },
  },
  {
    id: 'srv-product-photo',
    number: '03',
    title: 'Product Photography',
    subtitle: 'Macro studio craft & styled commercial sets for D2C and catalogues',
    startingPrice: '₹12,000',
    startingPriceNumeric: 12000,
    billing: 'one-time',
    timeline: '5–7 Business Days Delivery',
    idealFor: 'D2C Brands, Jewellery, Textiles, Candles, F&B & Packaging',
    previewImage: '/src/assets/images/natural_candle_product_1796842033886.jpg',
    previewCaption: 'Studio Set Styling · Macro Lenses · High-Res Retouching',
    deliverables: [
      'Custom surface, prop & lighting art direction',
      '25+ high-resolution color-accurate retouched photographs',
      'E-commerce white/neutral cutouts + editorial hero frames',
      'Web, print & WhatsApp catalogue sized exports',
    ],
    productionNotes:
      'Shot in our New Rajendra Nagar studio or on location with tethered real-time preview so you approve every frame on set.',
    briefItem: {
      id: 'service-product-photo',
      name: 'Product Photography Studio Pack',
      category: 'Production',
      price: 12000,
      billing: 'one-time',
      summary: 'Art-directed studio set, 25+ retouched commercial product photos',
    },
  },
  {
    id: 'srv-social-mgmt',
    number: '04',
    title: 'Social Media Management',
    subtitle: 'Consistent visual identity, publishing cadence & monthly growth audits',
    startingPrice: '₹20,000/mo',
    startingPriceNumeric: 20000,
    billing: 'monthly',
    timeline: 'Ongoing Monthly Retainer · Weekly Check-ins',
    idealFor: 'Ambitious Local Businesses Scaling Consistent Brand Recall',
    previewImage: '/src/assets/images/natural_bridal_editorial_1796842036944.jpg',
    previewCaption: 'Editorial Grid Design · 12 Reels + 12 Posts · Strategy Call',
    deliverables: [
      '12 Reels + 12 high-craft carousel & static grid posts',
      'Founder branding videos & 2 dedicated shoot days per month',
      'Copywriting, local SEO hashtags & peak-time scheduling',
      'Monthly strategy call with reach, save & lead breakdown',
    ],
    productionNotes:
      'Our flagship Content Growth system built for founders who want one accountable Raipur team handling shoot, edit, design, and publishing.',
    briefItem: {
      id: 'content-growth',
      name: 'Content Growth Retainer',
      category: 'Content Retainers',
      price: 20000,
      billing: 'monthly',
      summary: '12 Reels, 12 Social Posts, Founder Videos, 2 Shoot Days',
    },
  },
  {
    id: 'srv-meta-ads',
    number: '05',
    title: 'Meta Ads & Lead Gen',
    subtitle: 'Hyper-local Raipur & Chhattisgarh performance campaigns built for ROI',
    startingPrice: '₹5,000/mo',
    startingPriceNumeric: 5000,
    billing: 'monthly',
    timeline: '48hr Campaign Launch · Weekly Optimization',
    idealFor: 'Dealerships, Coaching Institutes, Real Estate, Retail & D2C',
    previewImage:
      '/assets/aistudio/NAGA_EMPIRE__Situs_Games_Digital_Lengkap_Dengan_Apliaksi_Dan_Panduan_Instalasi_3f75ce42.jpg',
    previewCaption: 'Geo-Fenced Targeting · Instant Forms · WhatsApp Funnels',
    deliverables: [
      'Full Meta Business Manager & Pixel / CAPI setup',
      'Radius & interest targeting tailored to Raipur & CG cities',
      'A/B testing across hooks, ad copy & lead qualification forms',
      'Transparent weekly CPL, ROAS & lead quality scorecard',
    ],
    productionNotes:
      'Ad spend is paid directly to Meta from your account—zero hidden markups. Management fee stays a clean flat ₹5,000/mo.',
    briefItem: {
      id: 'meta-ads-mgmt',
      name: 'Meta Performance Ads Management',
      category: 'Meta Ads',
      price: 5000,
      billing: 'monthly',
      summary: 'Full Meta campaign setup, targeting, testing & weekly reporting',
      metaAdBudget: 20000,
      metaIndustry: 'Automotive',
    },
  },
  {
    id: 'srv-websites',
    number: '06',
    title: 'Websites & Landing Pages',
    subtitle: 'Fast, conversion-focused brand sites wired directly to WhatsApp & CRM',
    startingPrice: '₹10,000',
    startingPriceNumeric: 10000,
    billing: 'one-time',
    timeline: '7–14 Business Days Launch',
    idealFor: 'Local Businesses Upgrading Credibility & Ad Landing Speed',
    previewImage: '/src/assets/images/light_hero_studio_rig_1796843732648.jpg',
    previewCaption: 'Mobile-First Speed · WhatsApp Capture · Local SEO',
    deliverables: [
      'Custom responsive design (5-page Business or 10-page Lead-Gen)',
      'One-tap WhatsApp inquiry & Google Maps showroom embed',
      'On-page local Raipur SEO & lightning-fast load speeds',
      '1 to 3 months post-launch maintenance & edits included',
    ],
    productionNotes:
      'Stop sending paid Meta ad traffic to slow PDFs or broken links. Every website we build is engineered to convert mobile Raipur visitors into calls.',
    briefItem: {
      id: 'web-business',
      name: 'Business Website',
      category: 'Websites',
      price: 10000,
      billing: 'one-time',
      summary: 'Up to 5 pages, WhatsApp integration, Google Maps, Basic SEO',
    },
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'content-starter',
    code: 'PLAN 01',
    name: 'Content Starter',
    group: 'content',
    price: 10000,
    billing: 'monthly',
    tagline: 'Consistent studio-grade presence for growing local brands.',
    turnaround: '1 Shoot Day / Month',
    features: [
      '6 Studio-Produced Reels (4K 9:16)',
      '6 Editorial Social Posts & Carousels',
      'Monthly Scripts & Content Strategy',
      '1 Dedicated On-Location Shoot Day',
      'Monthly Performance Review Report',
    ],
  },
  {
    id: 'content-growth',
    code: 'PLAN 02',
    name: 'Content Growth',
    group: 'content',
    price: 20000,
    billing: 'monthly',
    popular: true,
    tagline: 'Full creative engine built to dominate category recall in Raipur.',
    turnaround: '2 Shoot Days / Month',
    features: [
      '12 Studio-Produced Reels (4K 9:16)',
      '12 Editorial Social Posts & Carousels',
      'Dedicated Founder Branding Videos',
      '2 Full On-Location / Studio Shoot Days',
      'Monthly 1-on-1 Growth Strategy Call',
    ],
  },
  {
    id: 'web-business',
    code: 'WEB 01',
    name: 'Business Website',
    group: 'websites',
    price: 10000,
    billing: 'one-time',
    tagline: 'Crisp digital storefront built for local trust and instant inquiries.',
    turnaround: '7–10 Days Delivery',
    features: [
      'Up to 5 Custom Designed Pages',
      'Direct WhatsApp Inquiry Integration',
      'Google Maps & Showroom Locator Embed',
      'Foundational On-Page Local SEO',
      '1 Month Post-Launch Technical Support',
    ],
  },
  {
    id: 'web-premium',
    code: 'WEB 02',
    name: 'Premium Lead-Gen Website',
    group: 'websites',
    price: 20000,
    billing: 'one-time',
    tagline: 'High-converting editorial web platform for scaling ad funnels.',
    turnaround: '12–16 Days Delivery',
    features: [
      'Up to 10 Bespoke Pages & Landing Funnels',
      'Custom Swiss-Editorial UI/UX Architecture',
      'Multi-Step Lead Forms & CRM / Sheet Sync',
      'Blog Architecture & Advanced Local SEO',
      '3 Months Priority Support & Updates',
    ],
  },
];

export const AD_INDUSTRY_BENCHMARKS: AdIndustryBenchmark[] = [
  {
    key: 'automotive',
    label: 'Automotive',
    cpmMin: 85,
    cpmMax: 125,
    cplMin: 55,
    cplMax: 95,
    conversionNote: 'Showroom test-ride & festive exchange lead forms across Raipur.',
    sampleHook: 'Showroom delivery reveal + zero-processing EMI breakdown',
  },
  {
    key: 'education',
    label: 'Education / Academy',
    cpmMin: 65,
    cpmMax: 105,
    cplMin: 35,
    cplMax: 68,
    conversionNote: 'Parent & student counseling inquiries for coaching and institutes.',
    sampleHook: 'Founder authority reel + free demo class registration form',
  },
  {
    key: 'retail',
    label: 'Retail & Fashion',
    cpmMin: 60,
    cpmMax: 95,
    cplMin: 18,
    cplMax: 42,
    conversionNote: 'Click-to-WhatsApp catalog chats & showroom walk-in offers.',
    sampleHook: 'Festive collection drape reel + direct WhatsApp price inquiry',
  },
  {
    key: 'realestate',
    label: 'Real Estate',
    cpmMin: 130,
    cpmMax: 190,
    cplMin: 140,
    cplMax: 260,
    conversionNote: 'High-intent site visit bookings for plots, villas & commercial spaces.',
    sampleHook: 'Drone walkthrough + RERA clarity & site-visit calendar',
  },
  {
    key: 'd2c',
    label: 'D2C / Cafes',
    cpmMin: 55,
    cpmMax: 90,
    cplMin: 24,
    cplMax: 55,
    conversionNote: 'Table bookings, gifting orders & repeat local Instagram recall.',
    sampleHook: 'Macro food/product sensory reel + weekend offer DM trigger',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery',
    duration: 'Day 01–02',
    description:
      'We audit your current Instagram, showroom/store offer, local Raipur competitors, and exact customer objections to lock a clear 90-day growth target.',
  },
  {
    step: '02',
    title: 'Scripting & Pre-Prod',
    duration: 'Day 03–06',
    description:
      'Every hook, script, location lighting plan, and ad angle is written and approved in advance—so shoot day runs with zero wasted hours.',
  },
  {
    step: '03',
    title: 'Shoot & Edit',
    duration: 'Day 07–14',
    description:
      'Our cinema crew captures 4K footage with controlled studio lighting and broadcast audio, then cuts, color-grades, and sound-designs every deliverable.',
  },
  {
    step: '04',
    title: 'Ad Scale & Reporting',
    duration: 'Ongoing Weekly',
    description:
      'Winning organic reels graduate into geo-targeted Meta ad campaigns with weekly cost-per-lead audits, creative refreshes, and direct WhatsApp lead tracking.',
  },
];

export const CLIENT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-honda',
    index: '01',
    quote:
      'Before Raipur Promo, our digital ads looked like every other dealership banner and brought cold calls. Ashutosh’s team walked into our showroom with real cinema lighting, scripted sharp Hindi-English reels, and delivered over 310 genuine test-ride inquiries in a single month.',
    author: 'Rahul Agrawal',
    role: 'Owner',
    company: 'Viswanath Honda',
    outcome: '310+ Test-Ride Leads · 4.8x ROAS',
  },
  {
    id: 'rev-youth',
    index: '02',
    quote:
      'Parents need trust before enrolling their children. Raipur Promo helped us put our teaching philosophy on camera without feeling scripted or stiff. Our admission season saw 420+ counseling inquiries, and most families had already watched our founder reels before walking in.',
    author: 'Sneha Sharma',
    role: 'Director',
    company: 'Youth Icon Academy',
    outcome: '420+ Inquiries · ₹42 Avg. CPL',
  },
  {
    id: 'rev-glorya',
    index: '03',
    quote:
      'The macro product photography and slow-motion reels completely transformed how buyers perceive Glorya Candle. During the festive gifting window, our WhatsApp catalogue conversions nearly tripled and we closed 34 corporate hamper orders across Chhattisgarh.',
    author: 'Amit Verma',
    role: 'Founder',
    company: 'Glorya Candle',
    outcome: '5.2x Festive ROAS · 2.9x Conversion Lift',
  },
];

export const FOUNDER_DATA = {
  name: 'Ashutosh Goswami',
  title: 'Founder & Creative Lead · Raipur Promo',
  portrait: '/src/assets/images/founder_studio_natural_1796842037055.jpg',
  quote:
    'My goal is simple: help every ambitious brand in Chhattisgarh grow with marketing that actually works.',
  bio: [
    'Too many businesses in Raipur either settle for template Canva posts or burn lakhs on out-of-state agencies that do not understand local buyer psychology. Raipur Promo was built in New Rajendra Nagar to close that gap with cinema-grade production and measurable Meta performance.',
    'We deliberately cap our active studio roster each month—accepting only 2 new brands at a time—so every client gets direct creative direction, real on-set crew discipline, and weekly revenue accountability.',
  ],
  credentials: [
    { label: 'Studio Base', value: 'New Rajendra Nagar, Raipur' },
    { label: 'Monthly Intake', value: 'Capped at 2 New Brands' },
    { label: 'Focus', value: 'Production + Performance Ads' },
  ],
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-turnaround',
    question: 'How fast do we receive edited reels and campaign assets after a shoot?',
    answer:
      'Standard short-form reels and social assets are delivered within 72 hours of shoot day. Flagship brand films and full product photography catalogues take 7 to 10 business days including color grading, sound design, and one round of revisions.',
  },
  {
    id: 'faq-shoot-prep',
    question: 'Do we need to write our own scripts or arrange camera gear?',
    answer:
      'Not at all. Raipur Promo handles concept ideation, Hinglish/English hook scripting, shot lists, 4K cinema cameras, studio lighting rigs, and wireless broadcast audio. You simply approve the monthly script sheet and block 3–4 hours for shoot day.',
  },
  {
    id: 'faq-ad-budget',
    question: 'Is the Meta ad spend included in the ₹5,000/mo management fee?',
    answer:
      'No—and that protects your transparency. Your ad budget (starting from ₹5,000/mo upward) is billed directly to Meta from your own ad account with zero agency markup. Our ₹5,000/mo fee covers strategy, audience geo-fencing, creative testing, and weekly lead optimization.',
  },
  {
    id: 'faq-contracts',
    question: 'Are we locked into long-term annual contracts?',
    answer:
      'Never. All monthly content retainers and Meta ad plans operate month-to-month with a simple 15-day notice window. Most Raipur clients stay with us for 12+ months because the leads and walk-ins speak for themselves.',
  },
  {
    id: 'faq-locations',
    question: 'Do you shoot outside New Rajendra Nagar or across Chhattisgarh?',
    answer:
      'Yes. While our studio hub is in New Rajendra Nagar, Raipur, our production crew shoots on-location across all of Raipur, Naya Raipur, Bhilai, Durg, and Bilaspur—and manages remote brand campaigns for clients nationwide.',
  },
  {
    id: 'faq-onboarding',
    question: 'How do we get started this month?',
    answer:
      'We cap onboarding at 2 new brands per month to preserve creative quality. Build your custom package in the Growth Configurator and send your brief via WhatsApp, or book a 20-minute Discovery Call with Ashutosh to lock your production slot.',
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}
