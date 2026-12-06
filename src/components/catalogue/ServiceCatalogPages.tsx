import React from 'react';
import {
  ADVERTISING_SERVICES,
  ANALYTICS_SERVICES,
  BRANDING_SERVICES,
  OPTIONAL_ADDONS,
  SEO_SERVICES,
  SOCIAL_MEDIA_SERVICES,
  type ServiceRateRow,
} from '../../data/catalogue';
import { PageShell } from './PageShell';

interface ServiceRateTableProps {
  rows: ServiceRateRow[];
  compact?: boolean;
}

const ServiceRateTable: React.FC<ServiceRateTableProps> = ({ rows, compact = false }) => {
  const cellPad = compact ? 'py-1.5 px-2.5' : 'py-2 px-3';
  const fontSize = compact ? 'text-[9.2px]' : 'text-[9.8px]';
  return (
    <div className="bg-white border border-[#092653]/15 overflow-hidden">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-[#092653] text-white">
            <th className="py-2 px-3 text-[7.5px] font-bold tracking-[0.14em] uppercase text-left w-[45%]">
              Service Name
            </th>
            <th className="py-2 px-2 text-[7.5px] font-bold tracking-[0.1em] uppercase text-right w-[19%] whitespace-nowrap">
              International USD
            </th>
            <th className="py-2 px-2 text-[7.5px] font-bold tracking-[0.1em] uppercase text-right w-[18%] whitespace-nowrap">
              Sri Lanka LKR
            </th>
            <th className="py-2 px-3 text-[7.5px] font-bold tracking-[0.1em] uppercase text-right w-[18%] whitespace-nowrap">
              Billing
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr
              key={row.service}
              className={`border-t border-[#092653]/8 ${
                idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/80'
              }`}
            >
              <td className={`${cellPad} ${fontSize} font-medium text-[#092653]`}>
                {row.service}
              </td>
              <td className={`${cellPad} text-right font-mono-gv font-semibold ${fontSize} text-[#142D4E] whitespace-nowrap`}>
                {row.usd}
              </td>
              <td className={`${cellPad} text-right font-mono-gv font-bold ${fontSize} text-[#092653] whitespace-nowrap`}>
                {row.lkr}
              </td>
              <td className={`${cellPad} text-right text-[8px] font-semibold uppercase tracking-wider text-[#4B5E7A] whitespace-nowrap`}>
                {row.billing}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

/**
 * Page 11 — SOCIAL MEDIA & CONTENT
 * Art direction: Bold social-inspired poster with oversized typography and
 * original geometric graphic composition (no generic social icons).
 */
export const SocialMediaServicesPage: React.FC = () => {
  return (
    <PageShell pageNumber={11} sectionLabel="11 · Social Media & Content" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div className="relative flex items-start justify-between border-b border-[#092653]/15 pb-4">
          <div className="max-w-[365px]">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-gv font-bold text-[12px] text-[#62C900]">01</span>
              <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#142D4E]">
                INDIVIDUAL SERVICE CATALOGUE
              </span>
            </div>
            <h2 className="mt-1.5 font-sans-gv font-extrabold text-[27px] leading-[1.03] tracking-[-0.03em] text-[#092653]">
              SOCIAL MEDIA &amp; CONTENT
            </h2>
            <p className="mt-2 text-[10px] leading-[1.5] text-[#142D4E]/85">
              Social media management, content planning, creative design, captions,
              scheduling and content production.
            </p>
          </div>

          {/* Original geometric staggered feed/grid artwork */}
          <svg viewBox="0 0 110 92" className="w-[104px] h-[86px] shrink-0" aria-hidden="true">
            <rect x="6" y="6" width="44" height="44" fill="#092653" />
            <rect x="56" y="6" width="44" height="22" fill="#62C900" />
            <rect x="56" y="34" width="44" height="44" fill="#F7F9F5" stroke="#092653" strokeWidth="1.5" />
            <rect x="6" y="56" width="44" height="22" fill="#8BD93B" />
            <circle cx="28" cy="28" r="10" fill="#62C900" />
          </svg>
        </div>

        <div className="my-auto py-2">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#092653]">
              Standing Rate Schedule · USD &amp; LKR
            </h3>
            <span className="text-[8px] font-mono-gv text-[#62C900] font-semibold">
              ITEMS 01–14
            </span>
          </div>
          <ServiceRateTable rows={SOCIAL_MEDIA_SERVICES} compact />
        </div>

        <div className="flex items-center justify-between border-t border-[#092653]/10 pt-2.5 text-[8.5px] text-[#4B5E7A]">
          <span>All individual services can be commissioned standalone or paired with monthly packages.</span>
          <span className="font-mono-gv font-semibold text-[#092653]">14 SERVICES</span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 12 — SEO & ONLINE VISIBILITY (PART I)
 * Core & Local SEO (12 rows) — spaciously split across Pages 12 & 13 for crisp readability.
 */
export const SeoServicesPartOnePage: React.FC = () => {
  const firstBatch = SEO_SERVICES.slice(0, 12);
  return (
    <PageShell pageNumber={12} sectionLabel="12 · SEO & Visibility (I)" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        <div className="flex items-start justify-between bg-[#092653] text-white p-5 relative overflow-hidden">
          <svg
            viewBox="0 0 160 110"
            className="absolute right-0 top-0 h-full w-[150px] pointer-events-none"
            aria-hidden="true"
          >
            <circle cx="95" cy="55" r="36" stroke="#62C900" strokeWidth="3" fill="none" />
            <circle cx="95" cy="55" r="20" stroke="#8BD93B" strokeOpacity="0.55" strokeWidth="1.5" fill="none" />
            <line x1="120" y1="80" x2="148" y2="105" stroke="#62C900" strokeWidth="5" />
          </svg>

          <div className="relative z-10 max-w-[350px]">
            <div className="flex items-center gap-2">
              <span className="font-mono-gv font-bold text-[11px] text-[#8BD93B]">02 · PART I</span>
              <span className="text-[8.5px] font-bold tracking-[0.2em] uppercase text-white/75">
                SEARCH &amp; LOCAL PRESENCE
              </span>
            </div>
            <h2 className="mt-1.5 font-editorial font-semibold text-[25px] leading-[1.06] text-white">
              SEO &amp; ONLINE VISIBILITY
            </h2>
            <p className="mt-2 text-[10px] leading-[1.48] text-white/85">
              Search engine optimisation, local SEO, website visibility and Google
              Business Profile support.
            </p>
          </div>
        </div>

        <div className="my-auto py-3">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#092653]">
              Audits, Core SEO &amp; Google Business Profile
            </h3>
            <span className="text-[8px] font-mono-gv text-[#62C900] font-semibold">
              ITEMS 01–12 OF 19
            </span>
          </div>
          <ServiceRateTable rows={firstBatch} compact />
        </div>

        <div className="bg-white border border-[#092653]/12 px-4 py-2.5 flex items-center justify-between">
          <span className="text-[8.5px] text-[#142D4E]">
            Continued on facing page: Website Visibility, Content &amp; Conversion Optimisation.
          </span>
          <span className="text-[8.5px] font-mono-gv font-bold text-[#62C900]">
            CONT. PAGE 13 →
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 13 — SEO & ONLINE VISIBILITY (PART II)
 * Website Visibility, Content & CRO (rows 13–19) paired with editorial visibility graphic.
 */
export const SeoServicesPartTwoPage: React.FC = () => {
  const secondBatch = SEO_SERVICES.slice(12);
  return (
    <PageShell pageNumber={13} sectionLabel="13 · SEO & Visibility (II)" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div className="border-b border-[#092653]/12 pb-3 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <span className="font-mono-gv text-[10px] font-bold text-[#62C900]">
              02 · PART II
            </span>
            <h2 className="mt-1 font-sans-gv font-extrabold text-[20px] tracking-tight text-[#092653]">
              WEBSITE VISIBILITY &amp; ORGANIC GROWTH
            </h2>
          </div>
          <span className="text-[8px] font-mono-gv text-[#142D4E]/70 whitespace-nowrap shrink-0">
            ITEMS 13–19 OF 19
          </span>
        </div>

        <div className="mt-4">
          <ServiceRateTable rows={secondBatch} />
        </div>

        {/* Visual Editorial SEO Trajectory Composition */}
        <div className="my-auto pt-4">
          <div className="bg-[#F7F9F5] border border-[#092653]/12 p-5 grid grid-cols-12 gap-5 items-center">
            <div className="col-span-7">
              <p className="text-[8.5px] font-bold tracking-[0.2em] uppercase text-[#62C900]">
                SEARCH ARCHITECTURE
              </p>
              <h3 className="mt-1 font-editorial font-semibold text-[18px] leading-snug text-[#092653]">
                Structured for long-term search discoverability.
              </h3>
              <p className="mt-2 text-[9.5px] leading-[1.55] text-[#142D4E]/85">
                From technical site diagnostics and local map citations to conversion-focused
                content refinement, every SEO engagement follows measurable milestones.
              </p>
            </div>
            <div className="col-span-5 flex justify-end">
              <svg viewBox="0 0 180 120" className="w-[170px] h-[112px]" aria-hidden="true">
                <rect x="0" y="0" width="180" height="120" fill="#FFFFFF" stroke="#092653" strokeOpacity="0.1" />
                <line x1="16" y1="98" x2="164" y2="98" stroke="#092653" strokeOpacity="0.2" />
                <rect x="24" y="74" width="18" height="24" fill="#142D4E" />
                <rect x="52" y="60" width="18" height="38" fill="#092653" />
                <rect x="80" y="44" width="18" height="54" fill="#142D4E" />
                <rect x="108" y="30" width="18" height="68" fill="#62C900" />
                <rect x="136" y="16" width="18" height="82" fill="#8BD93B" />
                <path d="M33 68 L61 54 L89 38 L117 24 L145 12" stroke="#092653" strokeWidth="1.5" strokeDasharray="3 3" fill="none" />
              </svg>
            </div>
          </div>
        </div>

        <div className="bg-[#092653] text-white px-5 py-3 flex items-center justify-between">
          <span className="text-[9.5px] text-white/90">
            Recommended evaluation horizon for ongoing SEO engagements: 6 months.
          </span>
          <span className="text-[8.5px] font-mono-gv font-bold text-[#8BD93B]">
            19 SEO SERVICES
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 14 — DIGITAL ADVERTISING & LEAD GENERATION
 * Art direction: Bold advertising poster with dynamic targeting geometry.
 */
export const AdvertisingServicesPage: React.FC = () => {
  return (
    <PageShell pageNumber={14} sectionLabel="14 · Digital Advertising" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        <div className="relative flex items-center justify-between border-b-2 border-[#092653] pb-3.5">
          <div className="max-w-[375px]">
            <div className="flex items-center gap-2">
              <span className="font-mono-gv font-bold text-[12px] text-[#62C900]">03</span>
              <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#142D4E]">
                PAID MEDIA &amp; PERFORMANCE
              </span>
            </div>
            <h2 className="mt-1 font-sans-gv font-extrabold text-[23px] leading-[1.06] tracking-[-0.025em] text-[#092653]">
              DIGITAL ADVERTISING &amp; LEAD GENERATION
            </h2>
            <p className="mt-1.5 text-[9.6px] leading-[1.45] text-[#142D4E]/85">
              Paid advertising, campaign management, audience targeting, campaign
              optimisation and lead-generation support.
            </p>
          </div>

          {/* Dynamic targeting reticle artwork */}
          <svg viewBox="0 0 92 92" className="w-[82px] h-[82px] shrink-0" aria-hidden="true">
            <circle cx="46" cy="46" r="40" stroke="#092653" strokeWidth="2" fill="#FFFFFF" />
            <circle cx="46" cy="46" r="26" stroke="#62C900" strokeWidth="2.5" fill="none" />
            <circle cx="46" cy="46" r="10" fill="#092653" />
            <line x1="46" y1="0" x2="46" y2="18" stroke="#092653" strokeWidth="2" />
            <line x1="46" y1="74" x2="46" y2="92" stroke="#092653" strokeWidth="2" />
            <line x1="0" y1="46" x2="18" y2="46" stroke="#62C900" strokeWidth="2" />
            <line x1="74" y1="46" x2="92" y2="46" stroke="#62C900" strokeWidth="2" />
          </svg>
        </div>

        <div className="my-auto py-2.5">
          <ServiceRateTable rows={ADVERTISING_SERVICES} compact />
        </div>

        <div className="flex items-center justify-between text-[8.5px] text-[#142D4E]/80 border-t border-[#092653]/12 pt-2">
          <span>Ad spend is paid directly by the client to Meta, Google, TikTok or LinkedIn.</span>
          <span className="font-mono-gv font-bold text-[#092653]">16 SERVICES</span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 15 — BRANDING & CREATIVE
 * Art direction: Studio portfolio catalogue aesthetic with expressive editorial
 * serif typography and geometric forms.
 */
export const BrandingServicesPage: React.FC = () => {
  return (
    <PageShell pageNumber={15} sectionLabel="15 · Branding & Creative" surface="white">
      <div className="h-full flex flex-col justify-between">
        {/* Studio Masthead */}
        <div className="grid grid-cols-12 gap-4 items-center bg-[#F7F9F5] border border-[#092653]/12 p-5">
          <div className="col-span-8">
            <p className="text-[9px] font-bold tracking-[0.24em] uppercase text-[#62C900]">
              04 · STUDIO PORTFOLIO CATALOGUE
            </p>
            <h2 className="mt-1.5 font-editorial font-semibold text-[30px] leading-[1.03] text-[#092653]">
              Branding <span className="italic text-[#62C900]">&amp;</span> Creative
            </h2>
            <p className="mt-2 text-[10px] leading-[1.52] text-[#142D4E]">
              Brand development, online branding, visual consistency, marketing
              content and creative design.
            </p>
          </div>
          <div className="col-span-4 flex justify-end">
            <svg viewBox="0 0 110 110" className="w-[96px] h-[96px]" aria-hidden="true">
              <path d="M12 96C12 49.608 49.608 12 96 12V46C68.386 46 46 68.386 46 96H12Z" fill="#092653" />
              <circle cx="76" cy="76" r="22" fill="#62C900" />
              <circle cx="76" cy="76" r="9" fill="#FFFFFF" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-3 divide-x divide-[#092653]/12 border border-[#092653]/12 bg-white py-2.5 my-3">
          <div className="px-3">
            <span className="font-mono-gv text-[8.5px] font-bold text-[#62C900] block">01</span>
            <span className="text-[9.5px] font-bold text-[#092653]">Strategy &amp; Audit</span>
          </div>
          <div className="px-3">
            <span className="font-mono-gv text-[8.5px] font-bold text-[#62C900] block">02</span>
            <span className="text-[9.5px] font-bold text-[#092653]">Visual Identity</span>
          </div>
          <div className="px-3">
            <span className="font-mono-gv text-[8.5px] font-bold text-[#62C900] block">03</span>
            <span className="text-[9.5px] font-bold text-[#092653]">Creative Production</span>
          </div>
        </div>

        <div className="my-auto pb-2">
          <ServiceRateTable rows={BRANDING_SERVICES} />
        </div>

        {/* Typographic Studio Note */}
        <div className="border-t-2 border-[#092653] pt-3 flex items-center justify-between gap-4">
          <p className="font-editorial italic text-[13px] text-[#092653]">
            Visual identity, voice, and creative production crafted for commercial clarity.
          </p>
          <span className="font-mono-gv text-[9px] font-bold text-[#62C900] shrink-0">
            10 SERVICES
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 16 — ANALYTICS & REPORTING
 * Art direction: Refined data-inspired editorial poster using abstract chart geometry
 * and structured Swiss grids (distinctly not a software dashboard).
 */
export const AnalyticsServicesPage: React.FC = () => {
  return (
    <PageShell pageNumber={16} sectionLabel="16 · Analytics & Reporting" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between border-b border-[#092653]/15 pb-4">
            <div>
              <span className="font-mono-gv text-[11px] font-bold text-[#62C900]">
                05 · MEASUREMENT &amp; ATTRIBUTION
              </span>
              <h2 className="mt-1 font-sans-gv font-extrabold text-[27px] leading-[1.04] tracking-[-0.03em] text-[#092653]">
                ANALYTICS &amp; REPORTING
              </h2>
              <p className="mt-2 text-[10.2px] leading-[1.55] text-[#142D4E] max-w-[390px]">
                Marketing performance measurement, website analytics, tracking
                implementation and reporting.
              </p>
            </div>
            <div className="text-right border border-[#092653]/15 bg-white px-3 py-1.5 shrink-0">
              <span className="text-[7.5px] font-bold tracking-[0.2em] uppercase text-[#62C900] block">
                DISCIPLINE
              </span>
              <span className="font-mono-gv text-[22px] font-bold leading-none text-[#092653] block mt-0.5">
                05
              </span>
            </div>
          </div>

          {/* Abstract Data Grid Art Composition */}
          <div className="mt-4 bg-white border border-[#092653]/12 p-4 flex items-center justify-between gap-5">
            <svg viewBox="0 0 220 76" className="w-[210px] h-[72px] shrink-0" aria-hidden="true">
              <line x1="0" y1="18" x2="220" y2="18" stroke="#092653" strokeOpacity="0.08" />
              <line x1="0" y1="38" x2="220" y2="38" stroke="#092653" strokeOpacity="0.08" />
              <line x1="0" y1="58" x2="220" y2="58" stroke="#092653" strokeOpacity="0.16" />
              <rect x="10" y="34" width="16" height="24" fill="#142D4E" />
              <rect x="38" y="22" width="16" height="36" fill="#092653" />
              <rect x="66" y="40" width="16" height="18" fill="#142D4E" />
              <rect x="94" y="14" width="16" height="44" fill="#62C900" />
              <rect x="122" y="26" width="16" height="32" fill="#092653" />
              <rect x="150" y="8" width="16" height="50" fill="#62C900" />
              <rect x="178" y="18" width="16" height="40" fill="#8BD93B" />
            </svg>
            <div className="flex-1">
              <p className="text-[8.5px] font-bold tracking-[0.2em] uppercase text-[#62C900]">
                DECISION INTELLIGENCE
              </p>
              <p className="text-[10px] leading-[1.5] text-[#092653] mt-1 font-medium">
                Clean GA4 tagging, verified conversion events, and structured ROI
                reviews so every campaign rupee or dollar is accounted for.
              </p>
            </div>
          </div>
        </div>

        <div className="my-auto py-3">
          <ServiceRateTable rows={ANALYTICS_SERVICES} />
        </div>

        <div className="bg-[#092653] text-white px-5 py-3 flex items-center justify-between">
          <span className="text-[9.5px] text-white/90">
            Tracking, dashboard architecture &amp; executive reporting services.
          </span>
          <span className="font-mono-gv text-[9px] font-bold text-[#8BD93B]">
            08 SERVICES
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 17 — OPTIONAL SERVICES & ADD-ONS (PART I)
 * Group 1: Social, Content, SEO, Advertising & Reporting Extensions (8 items)
 */
export const AddOnsPartOnePage: React.FC = () => {
  const groupOne = OPTIONAL_ADDONS.slice(0, 8);
  return (
    <PageShell pageNumber={17} sectionLabel="17 · Optional Add-Ons (I)" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div>
          <p className="text-[9px] font-bold tracking-[0.24em] uppercase text-[#62C900]">
            SUPPLEMENTARY CATALOGUE · PART I
          </p>
          <h2 className="mt-1.5 font-editorial font-semibold text-[27px] leading-[1.06] text-[#092653]">
            EXTEND YOUR MARKETING CAPABILITIES
          </h2>
          <p className="mt-2 text-[10.5px] leading-[1.55] text-[#142D4E] border-b border-[#092653]/12 pb-3.5">
            Modular add-ons designed to scale creative output, expand search coverage,
            or add advertising capacity on top of any monthly retainer.
          </p>

          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                Group A · Channel, Creative &amp; Campaign Extensions
              </h3>
              <span className="font-mono-gv text-[8.5px] text-[#62C900] font-semibold">
                ADD-ONS 01–08
              </span>
            </div>
            <ServiceRateTable rows={groupOne} />
          </div>
        </div>

        <div className="bg-[#F7F9F5] border border-[#092653]/12 p-4 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#092653]">
              FLEXIBLE SCOPING
            </p>
            <p className="text-[9.5px] text-[#142D4E]/85 mt-1">
              Add-ons can be scheduled for seasonal campaigns or attached to ongoing monthly agreements.
            </p>
          </div>
          <span className="font-mono-gv text-[9px] font-bold text-[#62C900] shrink-0">
            CONT. PAGE 18 →
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 18 — OPTIONAL SERVICES & ADD-ONS (PART II)
 * Group 2: Email Marketing, Strategy Workshops & Advisory (6 items)
 */
export const AddOnsPartTwoPage: React.FC = () => {
  const groupTwo = OPTIONAL_ADDONS.slice(8);
  return (
    <PageShell pageNumber={18} sectionLabel="18 · Optional Add-Ons (II)" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#092653]/12 pb-3">
            <div>
              <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                SUPPLEMENTARY CATALOGUE · PART II
              </p>
              <h2 className="mt-1 font-sans-gv font-extrabold text-[23px] tracking-tight text-[#092653]">
                EMAIL, STRATEGY &amp; ADVISORY
              </h2>
            </div>
            <span className="font-mono-gv text-[9px] font-bold text-[#142D4E]/70">
              ADD-ONS 09–14
            </span>
          </div>

          <div className="mt-4">
            <ServiceRateTable rows={groupTwo} />
          </div>
        </div>

        {/* Organised Visual Grouping Summary */}
        <div className="my-auto py-4 grid grid-cols-3 gap-3">
          <div className="bg-white border border-[#092653]/12 p-3.5">
            <span className="font-mono-gv text-[11px] font-bold text-[#62C900]">01</span>
            <h4 className="text-[10.5px] font-bold text-[#092653] mt-1">
              Lifecycle &amp; Email
            </h4>
            <p className="text-[9px] leading-[1.45] text-[#142D4E]/80 mt-1">
              Single campaigns, automated sequences, and ongoing retention management.
            </p>
          </div>
          <div className="bg-white border border-[#092653]/12 p-3.5">
            <span className="font-mono-gv text-[11px] font-bold text-[#62C900]">02</span>
            <h4 className="text-[10.5px] font-bold text-[#092653] mt-1">
              Market Intelligence
            </h4>
            <p className="text-[9px] leading-[1.45] text-[#142D4E]/80 mt-1">
              Dedicated competitor research reports to benchmark positioning and ad messaging.
            </p>
          </div>
          <div className="bg-white border border-[#092653]/12 p-3.5">
            <span className="font-mono-gv text-[11px] font-bold text-[#62C900]">03</span>
            <h4 className="text-[10.5px] font-bold text-[#092653] mt-1">
              Executive Advisory
            </h4>
            <p className="text-[9px] leading-[1.45] text-[#142D4E]/80 mt-1">
              Focused strategy workshops and hourly senior marketing consultations.
            </p>
          </div>
        </div>

        <div className="bg-[#092653] text-white px-5 py-3.5 flex items-center justify-between">
          <span className="text-[9.5px] text-white/90">
            All 14 optional add-on services available across Sri Lanka &amp; International markets.
          </span>
          <span className="font-mono-gv text-[9px] font-bold text-[#8BD93B]">
            14 ADD-ONS TOTAL
          </span>
        </div>
      </div>
    </PageShell>
  );
};
