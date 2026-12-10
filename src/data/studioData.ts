import {
  AdIndustryBenchmark,
  CaseStudy,
  FaqItem,
  HeroCampaignMetric,
  PricingPlan,
  ReviewItem,
  ServiceItem,
  WebsiteManagementContent,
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
    secondaryImage: '/src/assets/images/light_auto_commercial_1796843733652.jpg',
    previewCaption: '9:16 4K Cinema · Scripted Hooks · Sound Design',
    overview: [
      'Short-form vertical video is now the primary discovery channel for buyers across Raipur and Chhattisgarh. Yet most businesses publish shaky phone clips or repetitive template graphics that audiences swipe past in under a second.',
      'Raipur Promo builds a repeatable monthly vertical production engine around your real store, showroom, staff, and products. We handle every step—from writing Hinglish and English opening hooks to lighting your location with cinema gear and editing high-retention cuts tailored for Instagram Reels and YouTube Shorts.',
    ],
    whyItMatters:
      'Consistent, high-craft short-form video builds daily familiarity before a prospect ever steps into your store or clicks your ad. When local buyers recognize your face, showroom quality, and offers on Reels, price resistance drops and inbound inquiries convert dramatically faster.',
    detailedFeatures: [
      {
        title: 'Hook-First Scriptwriting & Shot Blocking',
        description:
          'Every reel begins with a tested 3-second visual or spoken hook designed around local buyer questions, seasonal offers, and common objections.',
      },
      {
        title: 'On-Location 4K Gimbal & Lighting Crew',
        description:
          'Our crew arrives at your showroom, clinic, or boutique with 4K cinema cameras, Ronin stabilizers, LED key lights, and crisp wireless lavalier audio.',
      },
      {
        title: 'Retention Editing, Motion Captions & Audio',
        description:
          'Dynamic pacing, bilingual readability captions for sound-off viewers, subtle motion graphics, and commercial sound design that holds watch-time past 100%.',
      },
      {
        title: 'Paid-Ad Ready Hook Variations',
        description:
          'Top-performing organic reels are delivered with clean CTA end-frames so they can plug straight into Meta lead-generation campaigns without re-shooting.',
      },
    ],
    benefits: [
      {
        title: 'Under 3 Hours of Founder Time Per Month',
        description:
          'Because scripts and shot lists are approved beforehand, one structured shoot day captures an entire month of content without disrupting daily operations.',
      },
      {
        title: 'Higher Walk-Ins & Direct DM Inquiries',
        description:
          'Clear local context and genuine on-location storytelling drive qualified shoppers from Raipur neighborhoods straight to WhatsApp and your physical store.',
      },
      {
        title: 'Category-Leading Brand Perception',
        description:
          'Cinema-grade lighting and color grading immediately separate your business from competitors relying on amateur clips and recycled Canva banners.',
      },
      {
        title: 'Compounding Organic & Paid Performance',
        description:
          'Reels that earn high saves and shares organically consistently achieve 30–50% lower cost-per-lead when scaled inside Meta Ads Manager.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Monthly Angle & Script Deck',
        description:
          'We research local trends, competitor offers, and your sales priorities to deliver a written script and shot sheet for fast WhatsApp approval.',
      },
      {
        step: '02',
        title: 'Scheduled On-Location Shoot Day',
        description:
          'Our director, camera operator, and lighting assistant film all planned reels in one disciplined 3–4 hour block at your business premises.',
      },
      {
        step: '03',
        title: '72-Hour Post-Production & Grading',
        description:
          'Footage is cut for retention, color-graded for natural skin tones and crisp product detail, captioned, and exported in platform-native 4K.',
      },
      {
        step: '04',
        title: 'Publishing Calendar & Insights Review',
        description:
          'We review watch-time, saves, shares, and DM triggers at month-end so next month’s scripts double down on your highest-converting themes.',
      },
    ],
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
    secondaryImage: '/src/assets/images/natural_bridal_editorial_1796842036944.jpg',
    previewCaption: '2-Camera Interview Rig · Broadcast Audio · Color Grade',
    overview: [
      'High-ticket buyers—whether parents choosing an academy, brides booking couture, or B2B clients evaluating a regional manufacturer—rarely buy on price alone. They buy based on trust in the leadership and infrastructure behind the brand.',
      'Our Brand & Founder Films pair documentary interview direction with atmospheric B-roll of your team, craft, and facility. Instead of stiff teleprompter readings, we guide natural, authoritative conversations that position your brand as the clear leader in Chhattisgarh.',
    ],
    whyItMatters:
      'A flagship brand film works 24/7 across your website homepage, WhatsApp sales proposals, YouTube channel, and Meta retargeting ads—answering skepticism and earning credibility before your sales team even picks up the phone.',
    detailedFeatures: [
      {
        title: 'Narrative Storyboarding & Guided Interviewing',
        description:
          'We conduct a pre-shoot discovery interview to pull out your strongest differentiators, client wins, and founder philosophy—zero robotic scripts.',
      },
      {
        title: 'Dual-Camera 4K Cinema & Broadcast Audio',
        description:
          'Shot on matched cinema lenses with soft key lighting and dual-redundancy boom + lavalier audio for documentary polish.',
      },
      {
        title: 'B-Roll Visual Proof of Infrastructure & Craft',
        description:
          'Slow-motion detail shots of your workspace, staff interactions, machinery, or customer experience cut seamlessly over the story.',
      },
      {
        title: 'Multi-Format Master + Social Cutdowns',
        description:
          'Receive a widescreen 16:9 flagship film for websites and YouTube alongside 4 vertical 9:16 social cutdowns for Instagram and Meta retargeting.',
      },
    ],
    benefits: [
      {
        title: 'Shorter Sales Cycles on High-Ticket Offers',
        description:
          'Prospects who watch a 2-minute founder film arrive on calls pre-sold on your authority and quality standards.',
      },
      {
        title: 'Reusable Asset Across Every Channel',
        description:
          'Deploy one production across your landing page hero, showroom TV screens, investor decks, WhatsApp follow-ups, and paid retargeting.',
      },
      {
        title: 'Authentic Human Differentiation',
        description:
          'Competitors can copy discounts and ad copy, but they cannot replicate your founder’s voice, team culture, and real facility.',
      },
      {
        title: 'Long Shelf-Life ROI',
        description:
          'A timeless brand film remains effective for 12–24 months, delivering compounding authority from a single one-time investment.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Story Discovery & Outline',
        description:
          'We interview the founder, define the target viewer’s core fears and desires, and map out the narrative arc and B-roll checklist.',
      },
      {
        step: '02',
        title: 'Location Lighting & Pre-Production',
        description:
          'We scout framing angles, natural daylight windows, wardrobe notes, and schedule key team members for minimal operational interruption.',
      },
      {
        step: '03',
        title: 'Full-Day 2-Camera Shoot',
        description:
          'Capture relaxed sit-down interviews, dynamic facility walkthroughs, and authentic customer or craft moments in 4K.',
      },
      {
        step: '04',
        title: 'Editorial Cut, Color Grade & Sound Mix',
        description:
          'Licensed cinematic score, dialogue mastering, bespoke color grading, and delivery of widescreen plus vertical cutdowns.',
      },
    ],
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
    secondaryImage: '/src/assets/images/light_textile_campaign_1796843732147.jpg',
    previewCaption: 'Studio Set Styling · Macro Lenses · High-Res Retouching',
    overview: [
      'Online buyers cannot touch fabric weave, smell a hand-poured candle, or feel jewellery weight—your photography does 100% of the tactile selling. Flat, poorly lit catalogue photos immediately cap what customers are willing to pay.',
      'Our commercial product shoots combine custom surface styling, natural and sculpted studio lighting, and macro optics to highlight texture, packaging craft, and true-to-life color accuracy across e-commerce listings, Instagram feeds, and WhatsApp catalogues.',
    ],
    whyItMatters:
      'Upgrading product visuals routinely lifts landing-page and WhatsApp catalogue conversion rates while enabling brands to command healthier margins and stand shoulder-to-shoulder with national D2C labels.',
    detailedFeatures: [
      {
        title: 'Custom Art Direction & Surface Styling',
        description:
          'Travertine stone, linen, warm timber, botanical accents, and tailored props chosen specifically to elevate your brand palette.',
      },
      {
        title: 'True-Color Macro & Editorial Optics',
        description:
          'Calibrated lighting and macro lenses preserve exact textile dyes, metallic finishes, and packaging typography without harsh glare.',
      },
      {
        title: 'Live Tethered Approval On Set',
        description:
          'Review every frame in real time on a calibrated monitor during the shoot so angles and compositions match your exact vision.',
      },
      {
        title: 'Multi-Channel Web, Print & Marketplace Exports',
        description:
          'Delivered in crisp high-resolution print files alongside fast-loading WebP/JPEG crops sized for websites, Amazon/Shopify, and WhatsApp.',
      },
    ],
    benefits: [
      {
        title: 'Higher Perceived Product Value',
        description:
          'Editorial lighting and styling justify premium pricing and attract corporate gifting and higher-ticket customers.',
      },
      {
        title: 'Lower Return Rates Through Color Accuracy',
        description:
          'True-to-life color calibration ensures sarees, jewellery, and packaging arrive looking exactly as promised online.',
      },
      {
        title: 'Stronger Click-Through on Paid Carousel Ads',
        description:
          'Clean, high-contrast product hero frames stop scrolling feeds and outperform cluttered text-heavy discount graphics.',
      },
      {
        title: 'Cohesive Visual Library for 6+ Months',
        description:
          'One studio pack equips your website banners, product cards, print brochures, and festive campaigns simultaneously.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Moodboard & Prop Planning',
        description:
          'We lock lighting style, background surfaces, SKU count, and exact shot list (hero, detail, scale, and lifestyle angles).',
      },
      {
        step: '02',
        title: 'Studio Set Build & Styling',
        description:
          'Products are prepped, steamed, or cleaned and arranged on custom sets in our New Rajendra Nagar studio or on location.',
      },
      {
        step: '03',
        title: 'Tethered Commercial Shoot',
        description:
          'Each SKU is photographed across multiple clean commercial and editorial compositions with real-time framing sign-off.',
      },
      {
        step: '04',
        title: 'Precision Retouching & Delivery',
        description:
          'Dust removal, color matching, subtle contrast grading, and neatly organized folders ready for web, ads, and print.',
      },
    ],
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
    previewImage: '/src/assets/images/hero_ad_creative_review_1796922800975.jpg',
    secondaryImage: '/src/assets/images/hero_meta_ads_desk_1796922801455.jpg',
    previewCaption: 'Editorial Grid Design · 12 Reels + 12 Posts · Strategy Call',
    overview: [
      'A neglected or visually inconsistent Instagram profile silently turns away customers who search your brand after seeing a hoarding, referral, or Meta ad. Posting sporadically without a visual system dilutes trust.',
      'Our full-service Social Media Management combines two monthly studio shoot days with disciplined editorial grid design, copywriting, local SEO hashtags, peak-time publishing, and monthly analytics reviews—acting as your dedicated Raipur creative department.',
    ],
    whyItMatters:
      'Your social profile acts as your brand’s living showroom. Consistent storytelling, educational carousels, and founder visibility keep your business top-of-mind when local buyers are ready to enquire.',
    detailedFeatures: [
      {
        title: '12 Reels + 12 Editorial Posts Every Month',
        description:
          'A balanced content mix spanning product showcases, customer proof, educational carousels, and behind-the-scenes culture.',
      },
      {
        title: 'Cohesive Brand Grid & Typography System',
        description:
          'Every static post and carousel follows a unified visual language so your profile reads like a modern national brand.',
      },
      {
        title: 'Conversion Copywriting & Local Discovery SEO',
        description:
          'Captions engineered for saves, comments, and DM triggers paired with geo-relevant Raipur & Chhattisgarh keywords.',
      },
      {
        title: 'Monthly Strategy & Performance Audit',
        description:
          'Clear breakdown of reach, profile visits, saves, website clicks, and DM inquiries—paired with an action plan for the next 30 days.',
      },
    ],
    benefits: [
      {
        title: 'Zero Content Gaps or Missed Festivals',
        description:
          'Festive launches, seasonal sales, and showroom events are planned weeks ahead so you never scramble at the last minute.',
      },
      {
        title: 'One Accountable Team for Shoot, Design & Posting',
        description:
          'Eliminate the friction of coordinating separate freelance videographers, graphic designers, and social managers.',
      },
      {
        title: 'Stronger Profile-to-Inquiry Conversion',
        description:
          'Optimized bios, pinned proof reels, story highlights, and clear CTAs turn profile visitors into WhatsApp conversations.',
      },
      {
        title: 'Predictable Month-to-Month Retainer',
        description:
          'Full studio firepower for a fraction of the cost of hiring an in-house creative team, with transparent month-to-month terms.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Profile Audit & Visual Direction',
        description:
          'We refine your bio, highlight covers, content pillars, and visual grid rules for instant first-impression trust.',
      },
      {
        step: '02',
        title: 'Monthly Content Calendar Approval',
        description:
          'You receive the full month’s reel scripts, carousel outlines, and publishing schedule before production begins.',
      },
      {
        step: '03',
        title: '2 Shoot Days + Full Design Production',
        description:
          'We film all video assets on location and design matching static/carousel graphics with cohesive brand typography.',
      },
      {
        step: '04',
        title: 'Scheduled Publishing & Monthly Strategy Call',
        description:
          'Consistent peak-time posting, community guidance, and a 1-on-1 monthly review call with Ashutosh and your strategist.',
      },
    ],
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
    secondaryImage: '/src/assets/images/hero_lead_gen_funnel_1796922795097.jpg',
    previewCaption: 'Geo-Fenced Targeting · Instant Forms · WhatsApp Funnels',
    overview: [
      'Boosting posts with the blue Instagram button burns ad budget on random likes without generating qualified buyer conversations. Profitable Meta advertising requires proper Business Manager architecture, conversion tracking, disciplined audience testing, and creative hooks that pre-qualify intent.',
      'Raipur Promo builds and manages full-funnel Facebook, Instagram, and Click-to-WhatsApp lead generation campaigns tailored specifically to Raipur, Bhilai, Durg, Bilaspur, and national D2C buyers—with 100% transparent ad spend billed directly to your own Meta account.',
    ],
    whyItMatters:
      'When your creatives, targeting, and WhatsApp/landing-page follow-up work as one system, digital marketing stops being an expense and becomes a measurable, predictable pipeline of daily test-rides, bookings, and sales.',
    detailedFeatures: [
      {
        title: 'Meta Business Manager, Pixel & CAPI Setup',
        description:
          'Clean account ownership in your name, verified domain events, and server/browser tracking so Meta’s algorithm optimizes for real buyers.',
      },
      {
        title: 'Hyper-Local Geo-Fencing & Intent Filtering',
        description:
          'Precision radius targeting around key Raipur/CG neighborhoods combined with qualifying instant-form questions to cut junk leads.',
      },
      {
        title: 'Structured Creative & Hook A/B Testing',
        description:
          'We test multiple video hooks, headlines, and offers weekly—pausing fatigued ads early and scaling winning ad sets.',
      },
      {
        title: 'WhatsApp & CRM Instant Lead Routing',
        description:
          'Every new lead lands directly on your sales team’s WhatsApp or Google Sheet within seconds so follow-up happens while intent is hot.',
      },
    ],
    benefits: [
      {
        title: 'Flat ₹5,000/mo Fee With Zero Ad-Spend Markup',
        description:
          'Every rupee of media budget goes directly to Meta from your card or UPI—complete billing transparency from day one.',
      },
      {
        title: 'Higher Lead Quality, Not Just Cheap Clicks',
        description:
          'Multi-step qualification questions and clear pricing cues filter out window shoppers and prioritize serious local buyers.',
      },
      {
        title: 'Weekly CPL & ROAS Accountability',
        description:
          'Plain-English weekly reports showing exact spend, leads generated, cost per lead, and next week’s optimization moves.',
      },
      {
        title: 'Seamless Sync With Our Video Production Crew',
        description:
          'Because the same studio films your reels and runs your ads, winning ad scripts are shot and refreshed rapidly without agency silos.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Account Audit & Tracking Foundation',
        description:
          'Audit past campaigns, configure Meta Pixel/WhatsApp Business API links, and align on target Cost Per Lead benchmarks.',
      },
      {
        step: '02',
        title: 'Offer Positioning & Ad Funnel Build',
        description:
          'Write high-clarity ad copy, structure cold + retargeting ad sets, and design qualifying lead forms or landing page triggers.',
      },
      {
        step: '03',
        title: '48-Hour Launch & Daily Bid Monitoring',
        description:
          'Launch multi-creative tests, monitor CPM/CTR/CPL daily, and protect budget from underperforming placements.',
      },
      {
        step: '04',
        title: 'Weekly Optimization & Budget Scaling',
        description:
          'Rotate fresh creative hooks, refine retargeting pools, and scale winning ad sets profitably as sales feedback comes in.',
      },
    ],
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
    title: 'Website Development',
    subtitle: 'Fast, conversion-engineered business sites & landing pages wired to WhatsApp',
    startingPrice: '₹10,000',
    startingPriceNumeric: 10000,
    billing: 'one-time',
    timeline: '7–14 Business Days Launch',
    idealFor: 'Growing Local Businesses, Showrooms, Clinics, Real Estate & D2C Brands',
    previewImage: '/src/assets/images/web_development_studio_1796927373010.jpg',
    secondaryImage: '/src/assets/images/web_management_ops_1796927372659.jpg',
    previewCaption: 'Clean Modern Code · Mobile-First Speed · Local SEO Ready',
    overview: [
      'Over 82% of Raipur and Indian buyers inspect a business website on their mobile phone before calling or visiting. If your site loads slowly, looks outdated, or breaks on smaller screens, paid ad clicks and Google searches leak directly to competitors.',
      'We design and engineer custom, lightning-fast responsive websites from scratch—structured around clear service positioning, local SEO metadata, fast Core Web Vitals, Google Maps showroom embeds, and frictionless WhatsApp and form lead capture.',
    ],
    whyItMatters:
      'Your website is the only digital real estate you truly own. Unlike social algorithms that fluctuate weekly, a well-engineered website anchors your brand authority on Google Search and turns paid Meta traffic into booked appointments.',
    detailedFeatures: [
      {
        title: 'Custom Mobile-First Frontend Architecture',
        description:
          'Clean, modern responsive code built to load in under 2 seconds on 4G mobile networks—never bloated, fragile templates.',
      },
      {
        title: 'Dedicated Service & Lead-Capture Funnels',
        description:
          'Every service, portfolio showcase, and offer gets focused, scannable page hierarchy wired straight to WhatsApp and CRM forms.',
      },
      {
        title: 'Technical & Local Raipur SEO Foundation',
        description:
          'Semantic HTML headings, structured schema metadata, clean URLs, compressed images, and Google Business Profile alignment.',
      },
      {
        title: 'Analytics, Meta Pixel & Conversion Tracking',
        description:
          'Pre-wired with Google Analytics and Meta Pixel events so every form submission and WhatsApp tap is accurately attributed.',
      },
    ],
    benefits: [
      {
        title: 'Higher Conversion Rate From Existing Ad Spend',
        description:
          'Sending Meta and Google traffic to fast, credible landing pages lowers acquisition cost without increasing your ad budget.',
      },
      {
        title: 'Instant Credibility With High-Ticket Prospects',
        description:
          'Editorial typography, authentic photography, and clear service specs establish immediate authority over template competitors.',
      },
      {
        title: 'Stronger Organic Google Search Visibility',
        description:
          'Clean semantic code and fast load times help your business rank for high-intent local service searches across Chhattisgarh.',
      },
      {
        title: 'Built to Scale With Your Growth',
        description:
          'Modular architecture makes it effortless to add new service pages, case studies, blogs, or seasonal landing pages anytime.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Discovery, Sitemap & Copy Architecture',
        description:
          'Define business goals, target audiences, required pages, and persuasive copy structured to answer real buyer questions.',
      },
      {
        step: '02',
        title: 'Visual UI System & Responsive Layout',
        description:
          'Craft clean desktop and mobile layouts aligned with your brand colors, typography, and authentic commercial photography.',
      },
      {
        step: '03',
        title: 'Full Engineering, SEO & WhatsApp Integration',
        description:
          'Develop responsive pages, optimize assets for sub-2s speed, wire lead forms/WhatsApp CTAs, and implement on-page SEO.',
      },
      {
        step: '04',
        title: 'Cross-Device QA, Launch & Handover',
        description:
          'Test across iOS, Android, and desktop browsers, configure SSL/domain DNS, launch live, and include post-launch support.',
      },
    ],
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
  {
    id: 'srv-uiux',
    number: '07',
    title: 'UI/UX Design & Prototyping',
    subtitle: 'Conversion-focused user journeys, wireframes & editorial design systems',
    startingPrice: '₹12,000',
    startingPriceNumeric: 12000,
    billing: 'one-time',
    timeline: '6–10 Business Days Delivery',
    idealFor: 'Web Redesigns, SaaS Products, D2C Stores & High-Converting Landing Pages',
    previewImage: '/src/assets/images/uiux_design_workspace_1796927373999.jpg',
    secondaryImage: '/src/assets/images/web_development_studio_1796927373010.jpg',
    previewCaption: 'Wireframes · Design Systems · Conversion UX Audits',
    overview: [
      'Good UI/UX design is not just about making screens look stylish—it is about removing confusion so visitors understand what you offer, trust your expertise, and take action within seconds.',
      'Our UI/UX Design studio maps real customer journeys, conducts usability audits, builds interactive desktop and mobile wireframes, and delivers refined visual design systems with clear typography, accessible contrast, and conversion-tested page structures.',
    ],
    whyItMatters:
      'Every extra click, cluttered layout, or ambiguous button silently kills inquiries. Intentional UI/UX turns the exact same website traffic into significantly more calls, bookings, and sales while elevating how buyers perceive your entire brand.',
    detailedFeatures: [
      {
        title: 'User Journey Mapping & Information Architecture',
        description:
          'Organize navigation, service hierarchies, and proof placement so first-time visitors find answers effortlessly without hunting.',
      },
      {
        title: 'Low-Fidelity Wireframes & Conversion Flows',
        description:
          'Validate page structure, headline hierarchy, form friction, and CTA positioning before visual styling or coding begins.',
      },
      {
        title: 'High-Fidelity Responsive UI & Design Systems',
        description:
          'Consistent typography scales, color palettes, spacing grids, button states, and reusable components built for desktop and mobile.',
      },
      {
        title: 'Usability & Accessibility Audit (WCAG AA)',
        description:
          'Readable font sizes, high-contrast color ratios, thumb-friendly mobile targets, and clean distraction-free layouts.',
      },
    ],
    benefits: [
      {
        title: 'Lower Bounce Rates & Longer Engagement',
        description:
          'Clear visual hierarchy and calm spacing invite visitors to read your services deeply instead of backing out in 5 seconds.',
      },
      {
        title: 'Faster, Error-Free Development Handoff',
        description:
          'Developers receive exact spacing, responsive breakpoints, and component states—eliminating guesswork and costly rework.',
      },
      {
        title: 'Consistent Brand Identity Across Every Screen',
        description:
          'Your website, landing pages, and digital marketing creatives share one cohesive, unmistakably premium visual signature.',
      },
      {
        title: 'Higher Form & Booking Completion Rates',
        description:
          'Frictionless multi-step flows and trust cues adjacent to CTAs directly increase completed inquiries and scheduled calls.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'UX Audit & Buyer Research',
        description:
          'Analyze your current site drop-offs, competitor benchmarks, and top buyer questions to uncover conversion bottlenecks.',
      },
      {
        step: '02',
        title: 'Sitemap & Wireframe Blueprints',
        description:
          'Map logical page flows and wireframe every core desktop and mobile screen with focused content hierarchy.',
      },
      {
        step: '03',
        title: 'Visual UI Direction & Prototyping',
        description:
          'Apply editorial typography, curated color accents, realistic photography layouts, and interactive click-through prototypes.',
      },
      {
        step: '04',
        title: 'Design System & Dev-Ready Specs',
        description:
          'Deliver organized Figma/component specs with responsive rules, typography tokens, and interaction guidelines.',
      },
    ],
    deliverables: [
      'Complete UX audit, sitemap & conversion user-flow diagrams',
      'Interactive desktop & mobile wireframes for core pages',
      'High-fidelity UI mockups & reusable brand design system',
      'Developer-ready spacing, typography & asset specifications',
    ],
    productionNotes:
      'Can be commissioned standalone for your internal engineering team or bundled seamlessly with Raipur Promo’s Website Development build.',
    briefItem: {
      id: 'service-uiux',
      name: 'UI/UX Design & Prototyping Pack',
      category: 'Websites & UI/UX',
      price: 12000,
      billing: 'one-time',
      summary: 'UX audit, wireframes, responsive UI system & interactive prototype',
    },
  },
  {
    id: 'srv-web-management',
    number: '08',
    title: 'Website Management & Maintenance',
    subtitle: '24/7 uptime monitoring, security hardening, speed tuning & monthly updates',
    startingPrice: '₹4,500/mo',
    startingPriceNumeric: 4500,
    billing: 'monthly',
    timeline: 'Ongoing Monthly Care · Same-Day Priority Support',
    idealFor: 'Businesses Running Ads, Active Service Sites & Growing Local Brands',
    previewImage: '/src/assets/images/web_management_ops_1796927372659.jpg',
    secondaryImage: '/src/assets/images/web_maintenance_audit_1796927373863.jpg',
    previewCaption: '99.9% Uptime Care · Security & Backups · Speed & Updates',
    overview: [
      'Launching a website is only day one. Without ongoing technical management, websites gradually slow down, SSL certificates expire, contact forms break silently, plugins or dependencies become vulnerable, and outdated offers hurt brand credibility.',
      'Raipur Promo’s Website Management & Maintenance service acts as your dedicated technical operations team—handling proactive 24/7 uptime monitoring, automated off-site cloud backups, security patching, Core Web Vitals speed tuning, regular content/banner updates, and monthly health reporting so your website stays fast, secure, and lead-ready every single day.',
    ],
    whyItMatters:
      'Even two hours of unnoticed downtime or a broken inquiry form during an active Meta Ad campaign wastes hard-earned budget and loses high-intent customers permanently. Proactive website management protects your revenue, search rankings, and reputation year-round.',
    detailedFeatures: [
      {
        title: '24/7 Uptime & Lead-Form Health Monitoring',
        description:
          'Automated checks alert our engineers immediately if your site slows down or goes offline, plus routine testing of every contact form and WhatsApp CTA.',
      },
      {
        title: 'Automated Daily Off-Site Cloud Backups',
        description:
          'Encrypted daily restore points stored securely off-server so your entire website can be recovered within minutes if anything ever fails.',
      },
      {
        title: 'Security Hardening, SSL & Dependency Updates',
        description:
          'Proactive vulnerability patching, HTTPS/SSL renewal checks, malware scanning, and clean framework/plugin updates tested safely before going live.',
      },
      {
        title: 'Monthly Content, Offer & Speed Optimization',
        description:
          'Fast turnaround for updating pricing, festival banners, team photos, new portfolio items, and compressing media to preserve 90+ PageSpeed scores.',
      },
    ],
    benefits: [
      {
        title: 'Zero Lost Leads From Broken Forms or Downtime',
        description:
          'Continuous monitoring guarantees your digital storefront stays live and responsive whenever prospects click from Google or Meta ads.',
      },
      {
        title: 'Sustained Google Rankings & Fast Mobile Loads',
        description:
          'Ongoing Core Web Vitals optimization and technical SEO hygiene protect and steadily grow your organic search visibility.',
      },
      {
        title: 'Always-Fresh Content Without Waiting on Freelancers',
        description:
          'Send a WhatsApp note with a new festive offer, case study, or service update and our team publishes it cleanly within 24–48 hours.',
      },
      {
        title: 'Predictable Monthly Care at a Fraction of In-House Cost',
        description:
          'Get reliable engineering, design polish, and performance reporting for ₹4,500/mo—no full-time developer payroll required.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Full Technical Baseline & Security Audit',
        description:
          'We inspect hosting health, SSL configuration, Core Web Vitals speed scores, broken links, and backup readiness during onboarding.',
      },
      {
        step: '02',
        title: 'Monitoring & Automated Backup Wiring',
        description:
          'Deploy 24/7 uptime alerts, daily encrypted cloud backups, security headers, and analytics/conversion tracking verification.',
      },
      {
        step: '03',
        title: 'Ongoing Updates, Patches & Content Edits',
        description:
          'Every month we run safe technical updates, verify all inquiry forms, optimize new images, and publish your requested content changes.',
      },
      {
        step: '04',
        title: 'Monthly Health, Speed & Traffic Report',
        description:
          'Receive a clear plain-English monthly report detailing uptime percentage, speed scores, completed updates, and traffic/lead trends.',
      },
    ],
    deliverables: [
      '24/7 uptime monitoring, SSL checks & daily cloud backups',
      'Monthly security patches, speed tuning & broken-link audits',
      'Up to 4 hours/month of content, banner, service & offer updates',
      'Monthly website health, Core Web Vitals & traffic analytics report',
    ],
    productionNotes:
      'Available both for websites built by Raipur Promo and existing business websites needing reliable ongoing technical management.',
    briefItem: {
      id: 'web-care-retainer',
      name: 'Website Management & Care Retainer',
      category: 'Website Management',
      price: 4500,
      billing: 'monthly',
      summary: '24/7 uptime monitoring, backups, security updates, speed tuning & monthly content edits',
    },
  },
];

export const WEBSITE_MANAGEMENT_DATA: WebsiteManagementContent = {
  eyebrow: 'Website Management · Development · UI/UX · Maintenance',
  introParagraphs: [
    'A modern business website is not a one-time brochure you publish and forget—it is your highest-leverage sales asset, search-engine foundation, and paid-advertising destination. Every visitor arriving from Google Search, Instagram, or a Meta lead campaign judges your brand’s professionalism within three seconds.',
    'Raipur Promo delivers end-to-end Website Management, Custom Web Development, Conversion-Focused UI/UX Design, and Proactive Website Maintenance under one roof. Whether you need a new high-converting digital storefront or a dependable technical team to manage, secure, update, and optimize your existing site every month, we keep your web presence fast, trustworthy, and engineered for leads.',
  ],
  importanceTitle: 'Why Ongoing Website Management Is Non-Negotiable for Growing Brands',
  importanceBody: [
    'Many businesses invest in launching a website only to leave it unmanaged for months. Over time, unoptimized images slow mobile load speeds past 5 seconds, outdated offers linger past festive seasons, SSL or domain renewals slip, inquiry forms break silently, and Google quietly drops sluggish sites below faster local competitors.',
    'Structured website management eliminates these hidden revenue leaks. By combining proactive security, automated backups, speed optimization, fresh content publishing, and monthly conversion tracking, your website stays as sharp on day 365 as it was on launch day—protecting every rupee you invest in SEO and Meta Ads.',
  ],
  importanceStats: [
    {
      value: '99.9%',
      label: 'Target Uptime Protection',
      detail: 'Continuous availability monitoring with instant engineering alerts so campaigns never hit a dead page.',
    },
    {
      value: '< 2.0s',
      label: 'Mobile Load Benchmark',
      detail: 'Compressed media, clean code, and Core Web Vitals tuning built for Indian 4G/5G mobile visitors.',
    },
    {
      value: '24–48h',
      label: 'Content & Offer Turnaround',
      detail: 'Fast, clean updates whenever you launch a new service, festive banner, price sheet, or portfolio case study.',
    },
    {
      value: 'Daily',
      label: 'Encrypted Cloud Backups',
      detail: 'Automated off-site restore points and proactive security checks protecting business data and customer trust.',
    },
  ],
  pillars: [
    {
      id: 'pillar-management',
      number: '01',
      serviceId: 'srv-web-management',
      title: 'Website Management Services',
      tagline: 'End-to-end operational ownership of uptime, content, analytics, and performance.',
      image: '/src/assets/images/web_management_ops_1796927372659.jpg',
      imageAlt: 'Website operations manager monitoring uptime, speed scores, and publishing calendar',
      summary:
        'We oversee your entire digital storefront month after month—keeping service pages current, publishing seasonal offers, tracking traffic and conversion funnels, and ensuring every landing page supports your active marketing campaigns.',
      highlights: [
        'Monthly content, banner, pricing & case study publishing',
        'Google Analytics, Meta Pixel & WhatsApp click tracking',
        'Hosting coordination, domain/DNS & email deliverability care',
      ],
    },
    {
      id: 'pillar-development',
      number: '02',
      serviceId: 'srv-websites',
      title: 'Website Development',
      tagline: 'Clean, modern, mobile-first web engineering built for speed and search visibility.',
      image: '/src/assets/images/web_development_studio_1796927373010.jpg',
      imageAlt: 'Web developers reviewing clean code alongside live responsive desktop and mobile website',
      summary:
        'We build bespoke responsive business websites and dedicated Meta ad landing pages using clean modern engineering—free from bloated templates—so every page loads instantaneously, ranks cleanly on local Google Search, and drives direct calls.',
      highlights: [
        'Custom responsive 5-to-10+ page architecture & landing funnels',
        'Semantic on-page local SEO & Core Web Vitals optimization',
        'Direct WhatsApp inquiry routing, lead forms & CRM/Sheet sync',
      ],
    },
    {
      id: 'pillar-uiux',
      number: '03',
      serviceId: 'srv-uiux',
      title: 'UI/UX Design & Prototyping',
      tagline: 'Intentional layouts, clear typography, and effortless conversion journeys.',
      image: '/src/assets/images/uiux_design_workspace_1796927373999.jpg',
      imageAlt: 'UI/UX designer crafting responsive website wireframes, typography grids, and mobile layouts',
      summary:
        'Every visual decision is engineered around buyer clarity. We map user journeys, remove navigation friction, design consistent brand systems, and structure proof next to every call-to-action so visitors move naturally from curiosity to inquiry.',
      highlights: [
        'Sitemap planning, user-flow mapping & low-fidelity wireframes',
        'Editorial typography, accessible WCAG AA contrast & visual grids',
        'Mobile-thumb ergonomics & frictionless multi-step lead flows',
      ],
    },
    {
      id: 'pillar-maintenance',
      number: '04',
      serviceId: 'srv-web-management',
      title: 'Website Maintenance & Security',
      tagline: 'Preventative technical care that keeps your site secure, backed up, and bug-free.',
      image: '/src/assets/images/web_maintenance_audit_1796927373863.jpg',
      imageAlt: 'Website maintenance engineer verifying 96 speed score, automated backups, and security checks',
      summary:
        'Proactive technical hygiene stops problems before customers ever notice them. We run scheduled security updates, verify SSL certificates, test every inquiry form, clear broken links, and maintain daily cloud restore points.',
      highlights: [
        'Daily off-site encrypted cloud backups & rapid rollback protection',
        'SSL certificate monitoring, security headers & safe dependency patches',
        'Monthly broken-link scans, form testing & PageSpeed audits',
      ],
    },
  ],
  coreFeatures: [
    {
      title: '24/7 Uptime & Server Health Monitoring',
      description:
        'Automated pings monitor your website continuously around the clock. If hosting slows or drops, our technical team is alerted immediately to investigate and restore service before leads are lost.',
    },
    {
      title: 'Automated Daily Off-Site Cloud Backups',
      description:
        'Your files, assets, and configurations are backed up daily to secure off-server storage with versioned history—giving you rapid disaster recovery in minutes rather than days.',
    },
    {
      title: 'Security Hardening, SSL & Safe Patching',
      description:
        'We manage HTTPS/SSL certificate health, patch software and library vulnerabilities in a controlled staging workflow, and protect inquiry forms against spam bots and malicious scripts.',
    },
    {
      title: 'Core Web Vitals & Speed Optimization',
      description:
        'Routine image compression, script auditing, caching hygiene, and layout-shift fixes keep mobile load speeds snappy—boosting both Google search rankings and Meta ad landing-page quality.',
    },
    {
      title: 'Scheduled Content, Offer & Page Updates',
      description:
        'Keep your website aligned with your business reality. We update service descriptions, seasonal campaign banners, new testimonials, team members, and portfolio additions with consistent design polish.',
    },
    {
      title: 'Monthly Analytics, SEO & Conversion Reporting',
      description:
        'Receive a concise monthly executive report summarizing uptime, speed scores, top-visited pages, inquiry button clicks, and practical recommendations to improve conversion rates.',
    },
  ],
  businessBenefits: [
    {
      title: 'Protects Paid Ad Spend & Lead Pipelines',
      description:
        'Every Meta or Google ad click costs real money. Proactive monitoring and fast mobile loading ensure paid visitors land on a crisp, working page that converts instead of bouncing.',
    },
    {
      title: 'Builds Compounding Local Search Authority',
      description:
        'Search engines reward websites that stay fast, secure (HTTPS), error-free, and regularly updated with fresh, structured content—steadily lowering your reliance on paid ads alone.',
    },
    {
      title: 'Eliminates Technical Stress for Founders',
      description:
        'You never have to troubleshoot expired SSL warnings, broken forms, or unresponsive freelance developers. One dedicated Raipur team owns your technical health end-to-end.',
    },
    {
      title: 'Consistent Brand Quality Across Every Touchpoint',
      description:
        'When your website management, UI/UX design, video production, and Meta Ads are run by the same studio, your brand story, offers, and visual identity stay 100% unified.',
    },
  ],
  workflowSteps: [
    {
      step: '01',
      duration: 'Day 01–02',
      title: 'Technical, UX & Conversion Audit',
      description:
        'We evaluate your current web presence (or project brief), auditing mobile speed, visual hierarchy, SEO fundamentals, security status, and lead capture leaks.',
    },
    {
      step: '02',
      duration: 'Day 03–06',
      title: 'Architecture, Copy & UI/UX Design',
      description:
        'Map clear dedicated page structures, write informative non-generic service copy, and design responsive layouts paired with realistic visual photography.',
    },
    {
      step: '03',
      duration: 'Day 07–12',
      title: 'Clean Development & Lead Wiring',
      description:
        'Engineer responsive pages with clean code, sub-2s asset optimization, on-page local SEO metadata, WhatsApp routing, and Meta Pixel/Analytics tracking.',
    },
    {
      step: '04',
      duration: 'Launch Week',
      title: 'QA Testing, Security & Backup Setup',
      description:
        'Test across real iOS, Android, and desktop viewports, verify every form and button, enable SSL/security protections, and activate 24/7 uptime + daily backup monitoring.',
    },
    {
      step: '05',
      duration: 'Monthly Ongoing',
      title: 'Proactive Care, Updates & Reporting',
      description:
        'Execute routine patches, publish requested content/offer updates within 24–48 hours, audit speed scores, and deliver clear monthly performance reports.',
    },
  ],
};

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
      'Up to 5 Custom Designed Dedicated Pages',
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
    popular: true,
    tagline: 'High-converting editorial web platform for scaling ad funnels.',
    turnaround: '12–16 Days Delivery',
    features: [
      'Up to 10 Bespoke Pages & Landing Funnels',
      'Custom Conversion-First UI/UX Architecture',
      'Multi-Step Lead Forms & CRM / Sheet Sync',
      'Blog Architecture & Advanced Local SEO',
      '3 Months Priority Support & Updates',
    ],
  },
  {
    id: 'web-care-retainer',
    code: 'CARE 03',
    name: 'Website Management & Care',
    group: 'websites',
    price: 4500,
    billing: 'monthly',
    tagline: 'Proactive uptime monitoring, security, speed tuning & monthly edits.',
    turnaround: 'Ongoing Monthly Retainer',
    features: [
      '24/7 Uptime Monitoring & SSL Verification',
      'Automated Daily Off-Site Cloud Backups',
      'Core Web Vitals Speed & Security Patching',
      'Up to 4 Hrs/Mo Content, Offer & Page Updates',
      'Monthly Website Health & Traffic Report',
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
