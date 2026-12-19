export const BRAND = {
  company: 'GENVIBE SOLUTIONS',
  tagline: 'Technology that works for your business.',
  brandLine: 'BUILD. OPERATE. GROW.',
  focus: 'DIGITAL MARKETING & GROWTH',
  catalogueLabel: 'SERVICE & PRICE CATALOGUE',
  marketsLine: 'SRI LANKA | USA | UK | UAE | INDIA',
  website: 'www.genvibesolutions.com',
  phone: '+94 71 594 6881',
  colors: {
    navy: '#092653',
    darkBlue: '#142D4E',
    green: '#62C900',
    lightGreen: '#8BD93B',
    white: '#FFFFFF',
    offWhite: '#F7F9F5',
  },
} as const;

export interface ServiceCategoryOverview {
  number: string;
  title: string;
  summary: string;
  pageNumber: number;
}

export const SERVICE_CATEGORIES_OVERVIEW: ServiceCategoryOverview[] = [
  {
    number: '01',
    title: 'Social Media & Content',
    summary: 'Social media management, content planning, creative design, captions, scheduling and content production.',
    pageNumber: 11,
  },
  {
    number: '02',
    title: 'SEO & Online Visibility',
    summary: 'Search engine optimisation, local SEO, website visibility and Google Business Profile support.',
    pageNumber: 12,
  },
  {
    number: '03',
    title: 'Digital Advertising & Lead Generation',
    summary: 'Paid advertising, campaign management, audience targeting, campaign optimisation and lead-generation support.',
    pageNumber: 14,
  },
  {
    number: '04',
    title: 'Branding & Creative',
    summary: 'Brand development, online branding, visual consistency, marketing content and creative design.',
    pageNumber: 15,
  },
  {
    number: '05',
    title: 'Analytics & Reporting',
    summary: 'Marketing performance measurement, website analytics, tracking implementation and reporting.',
    pageNumber: 16,
  },
];

export const VIDEO_SHOOT_NOTE = 'Per video shoot: LKR 10,000 (10% off)';

export interface PackageData {
  id: string;
  number: string;
  name: string;
  originalPriceLkr: string;
  discountPercent: string;
  priceLkr: string;
  pricePrefix?: string;
  billingCycle: string;
  pageNumber: number;
  isRecommended?: boolean;
  recommendedLabel?: string;
  bestFor: string;
  includedTitle: string;
  included: string[];
  notIncluded?: string[];
  note?: string;
  pricingNote?: string;
  videoShootNote: string;
  positioning: string;
  shortPositioning: string;
}

export const PACKAGES: PackageData[] = [
  {
    id: 'digital-presence',
    number: '01',
    name: 'DIGITAL PRESENCE',
    originalPriceLkr: 'LKR 55,000',
    discountPercent: '18.18%',
    priceLkr: 'LKR 45,000',
    billingCycle: 'PER MONTH',
    pageNumber: 3,
    bestFor: 'Startups and small businesses establishing a consistent online presence.',
    includedTitle: 'Included services',
    included: [
      'Management of one social media platform.',
      '8 designed social media posts per month.',
      '4 story designs per month.',
      'Captions and content calendar.',
      'Content scheduling.',
      'Basic profile optimisation.',
      'Google Business Profile review.',
      'Basic monthly performance report.',
    ],
    notIncluded: [
      'Ongoing SEO campaigns.',
      'Advertising management.',
      'Video production.',
      'Full community management.',
    ],
    videoShootNote: VIDEO_SHOOT_NOTE,
    positioning: 'An accessible starting option for small businesses.',
    shortPositioning: 'An accessible starting option for small businesses.',
  },
  {
    id: 'growth-essentials',
    number: '02',
    name: 'GROWTH ESSENTIALS',
    originalPriceLkr: 'LKR 100,000',
    discountPercent: '25%',
    priceLkr: 'LKR 75,000',
    billingCycle: 'PER MONTH',
    pageNumber: 4,
    bestFor: 'Growing businesses that need stronger content output and improved online visibility.',
    includedTitle: 'Included services',
    included: [
      'Management of up to 2 social media platforms.',
      '12 designed posts per month.',
      '2 short-form video edits using client-provided footage.',
      '8 stories per month.',
      'Captions, hashtags and scheduling.',
      'Basic community management.',
      'Google Business Profile optimisation.',
      'Basic SEO support.',
      'Keyword research for up to 10 target keywords.',
      'On-page SEO optimisation for up to 3 pages.',
      'One advertising campaign channel setup.',
      'Monthly analytics report.',
      'One monthly strategy call.',
    ],
    note: 'Ongoing advertising management is not included and will be quoted separately.',
    videoShootNote: VIDEO_SHOOT_NOTE,
    positioning: 'Suitable for businesses developing their online presence.',
    shortPositioning: 'Suitable for businesses developing their online presence.',
  },
  {
    id: 'performance-growth',
    number: '03',
    name: 'PERFORMANCE GROWTH',
    originalPriceLkr: 'LKR 150,000',
    discountPercent: '16.67%',
    priceLkr: 'LKR 125,000',
    billingCycle: 'PER MONTH',
    pageNumber: 5,
    isRecommended: true,
    recommendedLabel: 'RECOMMENDED CORE PACKAGE',
    bestFor: 'Growing and established businesses that want social media, SEO and paid advertising working together.',
    includedTitle: 'Included services',
    included: [
      'Management of up to 3 social media platforms.',
      '16 designed posts per month.',
      '4 short-form video edits using client-provided footage.',
      '12 stories per month.',
      'Content calendar and scheduling.',
      'Standard community management within agreed working hours.',
      'SEO management for up to 10 target keywords.',
      'Local SEO support.',
      'Google Business Profile management.',
      'Meta Ads management for up to 1 campaign.',
      '4 advertising creative variations.',
      'Conversion tracking review.',
      'One SEO article per month.',
      'Competitor monitoring.',
      'Monthly performance report.',
      'One monthly strategy call.',
    ],
    note: 'Advertising budget is not included.',
    videoShootNote: VIDEO_SHOOT_NOTE,
    positioning: "GenVibe's recommended core solution for coordinated digital marketing.",
    shortPositioning: "GenVibe's recommended core package for coordinated marketing.",
  },
  {
    id: 'business-growth',
    number: '04',
    name: 'BUSINESS GROWTH',
    originalPriceLkr: 'LKR 250,000',
    discountPercent: '26%',
    priceLkr: 'LKR 185,000',
    billingCycle: 'PER MONTH',
    pageNumber: 6,
    bestFor: 'Established businesses seeking multi-channel marketing and lead generation.',
    includedTitle: 'Included services',
    included: [
      'Management of up to 4 social media platforms.',
      '20 designed posts per month.',
      '6 short-form video edits.',
      '16 stories per month.',
      'Advanced community management.',
      'SEO management for up to 20 target keywords.',
      'On-page SEO optimisation for up to 10 pages.',
      'Technical SEO monitoring and local SEO.',
      '2 SEO articles per month.',
      'Google Business Profile management.',
      'Meta and Google Ads management.',
      'Up to 3 active advertising campaigns.',
      '6 advertising creative variations.',
      'Lead-generation strategy.',
      'Landing-page and conversion recommendations.',
      'Analytics dashboard.',
      '2 monthly strategy meetings.',
    ],
    note: 'Advertising budget is not included.',
    videoShootNote: VIDEO_SHOOT_NOTE,
    positioning: 'For businesses requiring stronger multi-channel marketing and lead generation.',
    shortPositioning: 'For businesses requiring stronger multi-channel marketing and lead generation.',
  },
  {
    id: 'premium-growth-partner',
    number: '05',
    name: 'PREMIUM GROWTH PARTNER',
    originalPriceLkr: 'LKR 350,000',
    discountPercent: '21.43%',
    priceLkr: 'LKR 275,000',
    billingCycle: 'PER MONTH',
    pageNumber: 7,
    bestFor: 'Businesses requiring a coordinated outsourced marketing team.',
    includedTitle: 'Included services',
    included: [
      'Management of up to 5 social media platforms.',
      '24 designed posts per month.',
      '8 short-form video edits.',
      '20 stories per month.',
      'Advanced community management.',
      'SEO management for up to 30 target keywords.',
      'Technical and on-page SEO.',
      '3 SEO articles per month.',
      'Meta, Google and one additional advertising platform.',
      'Up to 5 active advertising campaigns.',
      '10 advertising creative variations.',
      'Retargeting campaign management.',
      'Lead funnel optimisation.',
      'Conversion rate optimisation recommendations.',
      'Advanced analytics dashboard.',
      'Weekly performance summaries.',
      'Weekly review and optimisation meeting.',
    ],
    note: 'Advertising budget is not included.',
    videoShootNote: VIDEO_SHOOT_NOTE,
    positioning: 'Comprehensive outsourced marketing support.',
    shortPositioning: 'For businesses requiring comprehensive outsourced marketing support.',
  },
  {
    id: 'enterprise-custom-growth',
    number: '06',
    name: 'ENTERPRISE / CUSTOM GROWTH',
    pricePrefix: 'FROM',
    originalPriceLkr: 'LKR 500,000',
    discountPercent: '20%',
    priceLkr: 'LKR 400,000',
    billingCycle: 'PER MONTH',
    pageNumber: 8,
    bestFor: 'Multi-location businesses, larger organisations and companies with complex marketing requirements.',
    includedTitle: 'Possible services',
    included: [
      'Multiple brands, locations or countries.',
      'Dedicated account management.',
      'Multi-market SEO and content strategy.',
      'Multi-channel advertising.',
      'Custom creative production.',
      'Advanced analytics and attribution.',
      'Marketing automation.',
      'Lead management and CRM integration.',
      'Conversion rate optimisation programmes.',
      'Custom reporting and performance reviews.',
      'Defined service-level agreements.',
    ],
    pricingNote: 'Final pricing is determined following a business consultation and scope assessment.',
    videoShootNote: VIDEO_SHOOT_NOTE,
    positioning: 'For larger organizations with specific marketing requirements.',
    shortPositioning: 'For larger organizations with specific marketing requirements.',
  },
];

export interface ComparisonRow {
  deliverable: string;
  digitalPresence: string;
  growthEssentials: string;
  performanceGrowth: string;
  businessGrowth: string;
  premiumGrowthPartner: string;
}

export const PACKAGE_COMPARISON_ROWS: ComparisonRow[] = [
  {
    deliverable: 'Monthly price (LKR)',
    digitalPresence: '45,000',
    growthEssentials: '75,000',
    performanceGrowth: '125,000',
    businessGrowth: '185,000',
    premiumGrowthPartner: '275,000',
  },
  {
    deliverable: 'Social platforms',
    digitalPresence: '1',
    growthEssentials: '2',
    performanceGrowth: '3',
    businessGrowth: '4',
    premiumGrowthPartner: '5',
  },
  {
    deliverable: 'Designed posts',
    digitalPresence: '8',
    growthEssentials: '12',
    performanceGrowth: '16',
    businessGrowth: '20',
    premiumGrowthPartner: '24',
  },
  {
    deliverable: 'Short video edits',
    digitalPresence: '–',
    growthEssentials: '2',
    performanceGrowth: '4',
    businessGrowth: '6',
    premiumGrowthPartner: '8',
  },
  {
    deliverable: 'Stories',
    digitalPresence: '4',
    growthEssentials: '8',
    performanceGrowth: '12',
    businessGrowth: '16',
    premiumGrowthPartner: '20',
  },
  {
    deliverable: 'Content calendar',
    digitalPresence: 'Yes',
    growthEssentials: 'Yes',
    performanceGrowth: 'Yes',
    businessGrowth: 'Yes',
    premiumGrowthPartner: 'Yes',
  },
  {
    deliverable: 'Scheduling',
    digitalPresence: 'Yes',
    growthEssentials: 'Yes',
    performanceGrowth: 'Yes',
    businessGrowth: 'Yes',
    premiumGrowthPartner: 'Yes',
  },
  {
    deliverable: 'Community management',
    digitalPresence: '–',
    growthEssentials: 'Basic',
    performanceGrowth: 'Standard',
    businessGrowth: 'Advanced',
    premiumGrowthPartner: 'Advanced',
  },
  {
    deliverable: 'Google Business Profile',
    digitalPresence: 'Review',
    growthEssentials: 'Optimise',
    performanceGrowth: 'Manage',
    businessGrowth: 'Manage',
    premiumGrowthPartner: 'Manage',
  },
  {
    deliverable: 'SEO',
    digitalPresence: '–',
    growthEssentials: 'Basic',
    performanceGrowth: 'Up to 10 keywords',
    businessGrowth: 'Up to 20 keywords',
    premiumGrowthPartner: 'Up to 30 keywords',
  },
  {
    deliverable: 'SEO articles',
    digitalPresence: '–',
    growthEssentials: '–',
    performanceGrowth: '1',
    businessGrowth: '2',
    premiumGrowthPartner: '3',
  },
  {
    deliverable: 'Paid advertising',
    digitalPresence: '–',
    growthEssentials: 'Setup only',
    performanceGrowth: 'Meta, 1 campaign',
    businessGrowth: 'Meta + Google',
    premiumGrowthPartner: 'Meta + Google + 1 platform',
  },
  {
    deliverable: 'Active campaigns',
    digitalPresence: '–',
    growthEssentials: '–',
    performanceGrowth: 'Up to 1',
    businessGrowth: 'Up to 3',
    premiumGrowthPartner: 'Up to 5',
  },
  {
    deliverable: 'Monthly reporting',
    digitalPresence: 'Basic',
    growthEssentials: 'Standard',
    performanceGrowth: 'Detailed',
    businessGrowth: 'Advanced',
    premiumGrowthPartner: 'Executive',
  },
  {
    deliverable: 'Review meetings',
    digitalPresence: '–',
    growthEssentials: '1',
    performanceGrowth: '1',
    businessGrowth: '2',
    premiumGrowthPartner: 'Weekly',
  },
];

export interface UsdStartingRateRow {
  packageName: string;
  monthlyUsdStartingPrice: string;
  highlight?: boolean;
}

export const INTERNATIONAL_USD_STARTING_RATES: UsdStartingRateRow[] = [
  { packageName: 'Digital Presence', monthlyUsdStartingPrice: '$399' },
  { packageName: 'Growth Essentials', monthlyUsdStartingPrice: '$699' },
  { packageName: 'Performance Growth', monthlyUsdStartingPrice: '$999', highlight: true },
  { packageName: 'Business Growth', monthlyUsdStartingPrice: '$1,499' },
  { packageName: 'Premium Growth Partner', monthlyUsdStartingPrice: '$2,499' },
  { packageName: 'Enterprise / Custom Growth', monthlyUsdStartingPrice: 'From $4,000' },
];

export interface CountryPricingRow {
  packageName: string;
  usaUsd: string;
  ukGbp: string;
  uaeAed: string;
  indiaUsd: string;
  highlight?: boolean;
}

export const COUNTRY_SPECIFIC_PRICING: CountryPricingRow[] = [
  { packageName: 'Digital Presence', usaUsd: '$499', ukGbp: '£399', uaeAed: 'AED 1,799', indiaUsd: '$299' },
  { packageName: 'Growth Essentials', usaUsd: '$799', ukGbp: '£649', uaeAed: 'AED 2,899', indiaUsd: '$499' },
  { packageName: 'Performance Growth', usaUsd: '$1,099', ukGbp: '£899', uaeAed: 'AED 3,999', indiaUsd: '$699', highlight: true },
  { packageName: 'Business Growth', usaUsd: '$1,699', ukGbp: '£1,399', uaeAed: 'AED 6,199', indiaUsd: '$999' },
  { packageName: 'Premium Growth Partner', usaUsd: '$2,799', ukGbp: '£2,299', uaeAed: 'AED 10,299', indiaUsd: '$1,699' },
  { packageName: 'Enterprise / Custom', usaUsd: 'From $4,500', ukGbp: 'From £3,500', uaeAed: 'From AED 16,500', indiaUsd: 'From $2,500' },
];

export const INTERNATIONAL_MARKET_NOTES = [
  {
    market: 'USA',
    note: 'Pricing targets small and medium-sized businesses seeking professional marketing support.',
  },
  {
    market: 'UK',
    note: "Prices are quoted in GBP, with applicable VAT handled according to the client's billing requirements.",
  },
  {
    market: 'UAE',
    note: 'Prices are quoted in AED where possible. Arabic-language content and additional local-market requirements are separately scoped.',
  },
  {
    market: 'India',
    note: 'Pricing is adjusted for local purchasing power, with deliverables aligned to the agreed budget.',
  },
] as const;

export interface ServiceRateRow {
  service: string;
  usd: string;
  lkr: string;
  billing: string;
}

export const SOCIAL_MEDIA_SERVICES: ServiceRateRow[] = [
  { service: 'Social account setup', usd: '$100', lkr: '8,000', billing: 'One-time' },
  { service: 'Social media strategy', usd: '$200', lkr: '20,000', billing: 'One-time' },
  { service: 'One-platform management', usd: '$250', lkr: '30,000', billing: 'Monthly' },
  { service: 'Two-platform management', usd: '$400', lkr: '45,000', billing: 'Monthly' },
  { service: 'Three-platform management', usd: '$550', lkr: '60,000', billing: 'Monthly' },
  { service: 'Five-platform management', usd: '$900', lkr: '100,000', billing: 'Monthly' },
  { service: 'Community management', usd: '$150', lkr: '15,000', billing: 'Monthly' },
  { service: 'Content calendar', usd: '$100', lkr: '10,000', billing: 'Monthly' },
  { service: '10 social media designs', usd: '$150', lkr: '12,000', billing: 'Per batch' },
  { service: 'Promotional graphic', usd: '$25', lkr: '2,500', billing: 'Per design' },
  { service: '10 social media captions', usd: '$75', lkr: '6,000', billing: 'Per batch' },
  { service: 'Short video editing', usd: '$50', lkr: '5,000', billing: 'Per video' },
  { service: 'Promotional video editing', usd: '$100', lkr: '10,000', billing: 'Per video' },
  { service: 'Monthly content creation', usd: '$350', lkr: '35,000', billing: 'Monthly' },
];

export const SEO_SERVICES: ServiceRateRow[] = [
  { service: 'SEO audit', usd: '$250', lkr: '25,000', billing: 'One-time' },
  { service: 'Technical SEO audit', usd: '$350', lkr: '35,000', billing: 'One-time' },
  { service: 'On-page SEO', usd: '$200', lkr: '20,000', billing: 'Per scope' },
  { service: 'Off-page SEO management', usd: '$250', lkr: '25,000', billing: 'Monthly' },
  { service: 'Keyword research', usd: '$150', lkr: '15,000', billing: 'One-time' },
  { service: 'Monthly SEO management', usd: '$500', lkr: '50,000', billing: 'Monthly' },
  { service: 'Local SEO management', usd: '$300', lkr: '30,000', billing: 'Monthly' },
  { service: 'Google Business Profile setup', usd: '$100', lkr: '8,000', billing: 'One-time' },
  { service: 'Google Business Profile optimisation', usd: '$150', lkr: '12,000', billing: 'One-time' },
  { service: 'Monthly Google Business Profile management', usd: '$150', lkr: '12,000', billing: 'Monthly' },
  { service: 'Review monitoring and responses', usd: '$100', lkr: '10,000', billing: 'Monthly' },
  { service: 'Local listings and citations', usd: '$150', lkr: '15,000', billing: 'Monthly' },
  { service: 'Website visibility audit', usd: '$200', lkr: '20,000', billing: 'One-time' },
  { service: 'Website SEO optimisation', usd: '$300', lkr: '30,000', billing: 'Project' },
  { service: 'Website content optimisation', usd: '$200', lkr: '20,000', billing: 'Project' },
  { service: 'Organic traffic strategy', usd: '$250', lkr: '25,000', billing: 'Project' },
  { service: 'Website traffic monitoring', usd: '$150', lkr: '15,000', billing: 'Monthly' },
  { service: 'Conversion rate optimisation audit', usd: '$250', lkr: '25,000', billing: 'One-time' },
  { service: 'Website performance report', usd: '$100', lkr: '10,000', billing: 'Monthly' },
];

export const ADVERTISING_SERVICES: ServiceRateRow[] = [
  { service: 'Meta Ads setup', usd: '$100', lkr: '8,000', billing: 'One-time' },
  { service: 'Google Ads setup', usd: '$150', lkr: '12,000', billing: 'One-time' },
  { service: 'Meta Ads management', usd: '$350', lkr: '35,000', billing: 'Monthly' },
  { service: 'Google Ads management', usd: '$400', lkr: '40,000', billing: 'Monthly' },
  { service: 'TikTok Ads management', usd: '$300', lkr: '30,000', billing: 'Monthly' },
  { service: 'LinkedIn Ads management', usd: '$450', lkr: '45,000', billing: 'Monthly' },
  { service: 'Retargeting management', usd: '$200', lkr: '20,000', billing: 'Monthly' },
  { service: 'Campaign optimization', usd: '$150', lkr: '15,000', billing: 'Monthly' },
  { service: 'Lead-generation strategy', usd: '$200', lkr: '20,000', billing: 'One-time' },
  { service: 'Campaign setup', usd: '$150', lkr: '15,000', billing: 'One-time' },
  { service: 'Meta lead-generation management', usd: '$350', lkr: '35,000', billing: 'Monthly' },
  { service: 'Google lead-generation management', usd: '$400', lkr: '40,000', billing: 'Monthly' },
  { service: 'Landing-page optimisation', usd: '$300', lkr: '30,000', billing: 'Project' },
  { service: 'Lead funnel optimisation', usd: '$250', lkr: '25,000', billing: 'Project' },
  { service: 'Lead tracking setup', usd: '$150', lkr: '15,000', billing: 'One-time' },
  { service: 'Monthly lead reporting', usd: '$150', lkr: '15,000', billing: 'Monthly' },
];

export const BRANDING_SERVICES: ServiceRateRow[] = [
  { service: 'Brand audit', usd: '$200', lkr: '20,000', billing: 'One-time' },
  { service: 'Brand strategy', usd: '$350', lkr: '35,000', billing: 'One-time' },
  { service: 'Brand messaging', usd: '$200', lkr: '20,000', billing: 'One-time' },
  { service: 'Voice and tone guidelines', usd: '$150', lkr: '15,000', billing: 'One-time' },
  { service: 'Brand identity', usd: '$500', lkr: '50,000', billing: 'Project' },
  { service: 'Brand guideline document', usd: '$250', lkr: '25,000', billing: 'Project' },
  { service: 'Brand consistency management', usd: '$200', lkr: '20,000', billing: 'Monthly' },
  { service: 'Promotional graphic design', usd: '$25', lkr: '2,500', billing: 'Per design' },
  { service: 'Promotional video editing', usd: '$100', lkr: '10,000', billing: 'Per video' },
  { service: 'Website copywriting', usd: '$150', lkr: '15,000', billing: 'Per page' },
];

export const ANALYTICS_SERVICES: ServiceRateRow[] = [
  { service: 'Google Analytics 4 (GA4) setup', usd: '$100', lkr: '10,000', billing: 'One-time' },
  { service: 'Google Tag Manager setup', usd: '$100', lkr: '10,000', billing: 'One-time' },
  { service: 'Conversion tracking setup', usd: '$150', lkr: '15,000', billing: 'One-time' },
  { service: 'Monthly campaign report', usd: '$100', lkr: '10,000', billing: 'Monthly' },
  { service: 'Analytics dashboard setup', usd: '$300', lkr: '30,000', billing: 'One-time' },
  { service: 'Dashboard management', usd: '$150', lkr: '15,000', billing: 'Monthly' },
  { service: 'ROI analysis', usd: '$200', lkr: '20,000', billing: 'Monthly' },
  { service: 'Competitor performance analysis', usd: '$200', lkr: '20,000', billing: 'One-time' },
];

export const OPTIONAL_ADDONS: ServiceRateRow[] = [
  { service: 'Additional social media platform', usd: '$150', lkr: '15,000', billing: 'Monthly' },
  { service: 'Additional 5 post designs', usd: '$75', lkr: '6,000', billing: 'Per batch' },
  { service: 'Additional short video edit', usd: '$50', lkr: '5,000', billing: 'Per video' },
  { service: 'Additional SEO article', usd: '$100', lkr: '10,000', billing: 'Per article' },
  { service: 'Additional SEO target keywords', usd: '$75', lkr: '7,500', billing: 'Monthly' },
  { service: 'Additional advertising campaign', usd: '$100', lkr: '10,000', billing: 'Monthly' },
  { service: 'Additional landing-page optimisation', usd: '$200', lkr: '20,000', billing: 'Project' },
  { service: 'Additional reporting dashboard', usd: '$150', lkr: '15,000', billing: 'Setup' },
  { service: 'Email marketing campaign', usd: '$150', lkr: '15,000', billing: 'Per campaign' },
  { service: 'Email automation setup', usd: '$300', lkr: '30,000', billing: 'Project' },
  { service: 'Monthly email marketing management', usd: '$250', lkr: '25,000', billing: 'Monthly' },
  { service: 'Marketing strategy workshop', usd: '$250', lkr: '25,000', billing: 'Per session' },
  { service: 'Competitor research report', usd: '$200', lkr: '20,000', billing: 'Per report' },
  { service: 'Marketing consultation', usd: '$100', lkr: '10,000', billing: 'Per hour' },
];

export interface CommercialPolicy {
  index: string;
  area: string;
  policy: string;
}

export const COMMERCIAL_POLICIES: CommercialPolicy[] = [
  {
    index: '01',
    area: 'Advertising budget',
    policy: 'Paid separately by the client directly to Meta, Google, TikTok or LinkedIn.',
  },
  {
    index: '02',
    area: 'Setup fees',
    policy: 'Charged separately unless expressly included in the agreed package.',
  },
  {
    index: '03',
    area: 'Payment terms',
    policy: 'Monthly packages are payable in advance.',
  },
  {
    index: '04',
    area: 'Initial contract',
    policy: 'A three-month initial term is recommended for ongoing packages.',
  },
  {
    index: '05',
    area: 'SEO engagement',
    policy: 'A six-month evaluation period is recommended for meaningful SEO assessment.',
  },
  {
    index: '06',
    area: 'Revisions',
    policy: 'Revision limits will be defined in the agreed project scope.',
  },
  {
    index: '07',
    area: 'Unused deliverables',
    policy: 'Unused monthly deliverables do not automatically roll over unless agreed in writing.',
  },
  {
    index: '08',
    area: 'Photography and video shoots',
    policy: 'Production, location, talent and travel costs are quoted separately.',
  },
  {
    index: '09',
    area: 'Influencers and creators',
    policy: 'Influencer, creator and talent fees are excluded unless specifically quoted.',
  },
  {
    index: '10',
    area: 'Software subscriptions',
    policy: 'Third-party software and subscription fees are excluded unless specifically included.',
  },
  {
    index: '11',
    area: 'Website development',
    policy: 'Website development is quoted separately as a project.',
  },
  {
    index: '12',
    area: 'Landing-page development',
    policy: 'Separately quoted unless included in the agreed scope.',
  },
  {
    index: '13',
    area: 'Taxes',
    policy: 'Applicable taxes are charged according to the relevant laws and billing jurisdiction.',
  },
  {
    index: '14',
    area: 'Currency',
    policy: 'Sri Lankan clients are quoted in LKR; international clients are quoted using the relevant market currency.',
  },
];

export const ADDITIONAL_CONDITIONS: string[] = [
  'Clients retain ownership of their advertising accounts and pay advertising platforms directly.',
  'GenVibe receives the necessary access to manage agreed campaigns.',
  'All deliverables, timelines and responsibilities are confirmed before work begins.',
  'Any additional work outside the agreed package will be discussed and approved before implementation.',
  'Creative assets, tracking data, reporting dashboards and website access arrangements will be defined in the client agreement.',
];

export interface PackageRecommendationProfile {
  id: string;
  requirement: string;
  packageName: string;
  packageId: string;
  originalPriceLkr: string;
  discountPercent: string;
  priceLkr: string;
  videoShootNote: string;
  salesPositioning: string;
  pageNumber: number;
}

export const PACKAGE_RECOMMENDATIONS: PackageRecommendationProfile[] = [
  {
    id: 'rec-presence',
    requirement: 'I need a professional online presence.',
    packageName: 'DIGITAL PRESENCE',
    packageId: 'digital-presence',
    originalPriceLkr: 'LKR 55,000',
    discountPercent: '18.18%',
    priceLkr: 'LKR 45,000 / month',
    videoShootNote: VIDEO_SHOOT_NOTE,
    salesPositioning: 'An accessible starting option for small businesses.',
    pageNumber: 3,
  },
  {
    id: 'rec-essentials',
    requirement: 'I need consistent social content and better visibility.',
    packageName: 'GROWTH ESSENTIALS',
    packageId: 'growth-essentials',
    originalPriceLkr: 'LKR 100,000',
    discountPercent: '25%',
    priceLkr: 'LKR 75,000 / month',
    videoShootNote: VIDEO_SHOOT_NOTE,
    salesPositioning: 'Suitable for businesses developing their online presence.',
    pageNumber: 4,
  },
  {
    id: 'rec-performance',
    requirement: 'I need SEO, social media and paid campaigns working together.',
    packageName: 'PERFORMANCE GROWTH',
    packageId: 'performance-growth',
    originalPriceLkr: 'LKR 150,000',
    discountPercent: '16.67%',
    priceLkr: 'LKR 125,000 / month',
    videoShootNote: VIDEO_SHOOT_NOTE,
    salesPositioning: "GenVibe's recommended core package for coordinated marketing.",
    pageNumber: 5,
  },
  {
    id: 'rec-business',
    requirement: 'I need more leads and stronger campaign performance.',
    packageName: 'BUSINESS GROWTH',
    packageId: 'business-growth',
    originalPriceLkr: 'LKR 250,000',
    discountPercent: '26%',
    priceLkr: 'LKR 185,000 / month',
    videoShootNote: VIDEO_SHOOT_NOTE,
    salesPositioning: 'For businesses requiring stronger multi-channel marketing and lead generation.',
    pageNumber: 6,
  },
  {
    id: 'rec-premium',
    requirement: 'I want an outsourced marketing team.',
    packageName: 'PREMIUM GROWTH PARTNER',
    packageId: 'premium-growth-partner',
    originalPriceLkr: 'LKR 350,000',
    discountPercent: '21.43%',
    priceLkr: 'LKR 275,000 / month',
    videoShootNote: VIDEO_SHOOT_NOTE,
    salesPositioning: 'For businesses requiring comprehensive outsourced marketing support.',
    pageNumber: 7,
  },
  {
    id: 'rec-enterprise',
    requirement: 'I operate across multiple locations, countries or brands.',
    packageName: 'ENTERPRISE / CUSTOM GROWTH',
    packageId: 'enterprise-custom-growth',
    originalPriceLkr: 'LKR 500,000',
    discountPercent: '20%',
    priceLkr: 'From LKR 400,000 / month',
    videoShootNote: VIDEO_SHOOT_NOTE,
    salesPositioning: 'For larger organizations with specific marketing requirements.',
    pageNumber: 8,
  },
];

export interface CataloguePageMeta {
  pageNumber: number;
  index: number; // 0-based
  id: string;
  title: string;
  section: string;
  tocGroup: string;
  accentStyle: 'cover' | 'editorial' | 'package' | 'featured' | 'matrix' | 'service' | 'terms' | 'back';
  isHard?: boolean;
}

export const CATALOGUE_PAGES: CataloguePageMeta[] = [
  { pageNumber: 1, index: 0, id: 'cover', title: 'Front Cover', section: 'Cover', tocGroup: 'Cover', accentStyle: 'cover', isHard: true },
  { pageNumber: 2, index: 1, id: 'introduction', title: 'About GenVibe Digital Marketing', section: 'Introduction', tocGroup: 'Introduction', accentStyle: 'editorial' },
  { pageNumber: 3, index: 2, id: 'pkg-01', title: '01 · Digital Presence', section: 'Monthly Packages', tocGroup: 'Individual packages', accentStyle: 'package' },
  { pageNumber: 4, index: 3, id: 'pkg-02', title: '02 · Growth Essentials', section: 'Monthly Packages', tocGroup: 'Individual packages', accentStyle: 'package' },
  { pageNumber: 5, index: 4, id: 'pkg-03', title: '03 · Performance Growth', section: 'Monthly Packages', tocGroup: 'Individual packages', accentStyle: 'featured' },
  { pageNumber: 6, index: 5, id: 'pkg-04', title: '04 · Business Growth', section: 'Monthly Packages', tocGroup: 'Individual packages', accentStyle: 'package' },
  { pageNumber: 7, index: 6, id: 'pkg-05', title: '05 · Premium Growth Partner', section: 'Monthly Packages', tocGroup: 'Individual packages', accentStyle: 'package' },
  { pageNumber: 8, index: 7, id: 'pkg-06', title: '06 · Enterprise / Custom Growth', section: 'Monthly Packages', tocGroup: 'Individual packages', accentStyle: 'package' },
  { pageNumber: 9, index: 8, id: 'comparison', title: 'Find the Right Package', section: 'Package Comparison', tocGroup: 'Package comparison', accentStyle: 'matrix' },
  { pageNumber: 10, index: 9, id: 'international', title: 'International Markets', section: 'Global Pricing', tocGroup: 'International pricing', accentStyle: 'matrix' },
  { pageNumber: 11, index: 10, id: 'srv-social', title: 'Social Media & Content', section: 'Individual Services', tocGroup: 'Social Media & Content', accentStyle: 'service' },
  { pageNumber: 12, index: 11, id: 'srv-seo-1', title: 'SEO & Online Visibility (I)', section: 'Individual Services', tocGroup: 'SEO & Online Visibility', accentStyle: 'service' },
  { pageNumber: 13, index: 12, id: 'srv-seo-2', title: 'SEO & Online Visibility (II)', section: 'Individual Services', tocGroup: 'SEO & Online Visibility', accentStyle: 'service' },
  { pageNumber: 14, index: 13, id: 'srv-ads', title: 'Advertising & Lead Generation', section: 'Individual Services', tocGroup: 'Advertising & Lead Generation', accentStyle: 'service' },
  { pageNumber: 15, index: 14, id: 'srv-brand', title: 'Branding & Creative', section: 'Individual Services', tocGroup: 'Branding & Creative', accentStyle: 'service' },
  { pageNumber: 16, index: 15, id: 'srv-analytics', title: 'Analytics & Reporting', section: 'Individual Services', tocGroup: 'Analytics & Reporting', accentStyle: 'service' },
  { pageNumber: 17, index: 16, id: 'addons-1', title: 'Optional Add-Ons (I)', section: 'Supplementary', tocGroup: 'Add-ons', accentStyle: 'service' },
  { pageNumber: 18, index: 17, id: 'addons-2', title: 'Optional Add-Ons (II)', section: 'Supplementary', tocGroup: 'Add-ons', accentStyle: 'service' },
  { pageNumber: 19, index: 18, id: 'terms-1', title: 'Working With GenVibe (I)', section: 'Commercial Terms', tocGroup: 'Commercial Terms', accentStyle: 'terms' },
  { pageNumber: 20, index: 19, id: 'terms-2', title: 'Working With GenVibe (II)', section: 'Commercial Terms', tocGroup: 'Commercial Terms', accentStyle: 'terms' },
  { pageNumber: 21, index: 20, id: 'recommendation', title: 'Which Package Is Right For You?', section: 'Advisory Guide', tocGroup: 'Package Recommendations', accentStyle: 'editorial' },
  { pageNumber: 22, index: 21, id: 'back-cover', title: 'Contact & Back Cover', section: 'Contact', tocGroup: 'Contact', accentStyle: 'back', isHard: true },
];

export interface TocShortcut {
  label: string;
  pageIndex: number;
  pageLabel: string;
}

export const TOC_SHORTCUTS: TocShortcut[] = [
  { label: 'Cover', pageIndex: 0, pageLabel: 'P. 01' },
  { label: 'Introduction', pageIndex: 1, pageLabel: 'P. 02' },
  { label: 'Package 01 · Digital Presence', pageIndex: 2, pageLabel: 'P. 03' },
  { label: 'Package 02 · Growth Essentials', pageIndex: 3, pageLabel: 'P. 04' },
  { label: 'Package 03 · Performance Growth', pageIndex: 4, pageLabel: 'P. 05' },
  { label: 'Package 04 · Business Growth', pageIndex: 5, pageLabel: 'P. 06' },
  { label: 'Package 05 · Premium Growth Partner', pageIndex: 6, pageLabel: 'P. 07' },
  { label: 'Package 06 · Enterprise / Custom', pageIndex: 7, pageLabel: 'P. 08' },
  { label: 'Package Comparison', pageIndex: 8, pageLabel: 'P. 09' },
  { label: 'International Pricing', pageIndex: 9, pageLabel: 'P. 10' },
  { label: 'Social Media & Content', pageIndex: 10, pageLabel: 'P. 11' },
  { label: 'SEO & Online Visibility', pageIndex: 11, pageLabel: 'P. 12–13' },
  { label: 'Advertising & Lead Generation', pageIndex: 13, pageLabel: 'P. 14' },
  { label: 'Branding & Creative', pageIndex: 14, pageLabel: 'P. 15' },
  { label: 'Analytics & Reporting', pageIndex: 15, pageLabel: 'P. 16' },
  { label: 'Add-ons', pageIndex: 16, pageLabel: 'P. 17–18' },
  { label: 'Commercial Terms', pageIndex: 18, pageLabel: 'P. 19–20' },
  { label: 'Package Recommendations', pageIndex: 20, pageLabel: 'P. 21' },
  { label: 'Contact', pageIndex: 21, pageLabel: 'P. 22' },
];
