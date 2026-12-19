import React from 'react';
import { Check, Minus, Video } from 'lucide-react';
import {
  PACKAGES,
  SOCIAL_STARTER_PACKAGE,
  VIDEO_SHOOT_PAGE_INDEX,
} from '../../data/catalogue';
import { PageShell } from './PageShell';

interface PackagePosterProps {
  onNavigatePage?: (pageIndex: number) => void;
  isPreview?: boolean;
}

const VideoShootLink: React.FC<{
  label: string;
  onNavigatePage?: (pageIndex: number) => void;
  isPreview?: boolean;
  textClassName?: string;
}> = ({ label, onNavigatePage, isPreview = false, textClassName = 'text-[9.5px]' }) => {
  if (!onNavigatePage || isPreview) {
    return (
      <span className={`${textClassName} font-semibold text-[#092653] inline-flex items-center gap-1.5`}>
        <Video className="w-3.5 h-3.5 text-[#62C900] shrink-0" strokeWidth={2.25} />
        <span>{label}</span>
      </span>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onNavigatePage(VIDEO_SHOOT_PAGE_INDEX)}
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      className={`${textClassName} font-semibold text-[#092653] hover:text-[#62C900] transition-colors inline-flex items-center gap-1.5 cursor-pointer text-left underline decoration-[#62C900]/70 underline-offset-2`}
    >
      <Video className="w-3.5 h-3.5 text-[#62C900] shrink-0" strokeWidth={2.25} />
      <span>{label}</span>
    </button>
  );
};

/**
 * Page 03 — SOCIAL STARTER (Entry-Level Social Media Package)
 * Positioned before all existing monthly packages without altering any existing tier.
 */
export const SocialStarterPoster: React.FC = () => {
  const pkg = SOCIAL_STARTER_PACKAGE;
  return (
    <PageShell pageNumber={pkg.pageNumber} sectionLabel="Monthly Packages · Social Starter" surface="white">
      <div className="relative h-full flex flex-col justify-between">
        {/* Top Masthead */}
        <div className="flex items-start justify-between border-b border-[#092653]/12 pb-4">
          <div className="max-w-[345px]">
            <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
              {pkg.badge}
            </p>
            <h2 className="mt-1.5 font-sans-gv font-extrabold text-[33px] leading-[1.02] tracking-[-0.03em] text-[#092653]">
              {pkg.name}
            </h2>
            <p className="mt-2.5 text-[10.5px] leading-[1.52] text-[#142D4E]/90">
              {pkg.description}
            </p>
          </div>
          <div className="text-right select-none border border-[#62C900]/45 bg-[#F7F9F5] px-3.5 py-2.5 shrink-0">
            <span className="text-[7.5px] font-bold tracking-[0.2em] uppercase text-[#62C900] block">
              SOCIAL
            </span>
            <span className="font-editorial font-bold text-[21px] leading-none text-[#092653] block mt-1">
              Starter
            </span>
          </div>
        </div>

        {/* Monthly Price Band */}
        <div className="my-4 py-4.5 px-6 bg-[#092653] text-white flex items-center justify-between gap-4">
          <div>
            <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
              MONTHLY PRICE
            </p>
            <p className="mt-1 font-mono-gv font-bold text-[36px] leading-none tracking-[-0.02em] text-white whitespace-nowrap">
              {pkg.priceLkr}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="inline-block bg-[#62C900] text-[#092653] px-3 py-1 text-[9px] font-extrabold tracking-[0.18em] uppercase">
              {pkg.billingCycle}
            </span>
            <p className="mt-1.5 text-[9px] text-white/80">
              1 Platform · 6 Posts / Month
            </p>
          </div>
        </div>

        {/* Deliverables Table */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
              Deliverables
            </h3>
            <span className="font-mono-gv text-[8px] font-semibold text-[#62C900]">
              MONTHLY SNAPSHOT
            </span>
          </div>
          <div className="border border-[#092653]/15 overflow-hidden bg-white">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#142D4E] text-white">
                  <th className="py-1.5 px-3 text-[7.8px] font-bold tracking-[0.14em] uppercase text-left">
                    Deliverable
                  </th>
                  <th className="py-1.5 px-3 text-[7.8px] font-bold tracking-[0.14em] uppercase text-right">
                    Included
                  </th>
                </tr>
              </thead>
              <tbody>
                {pkg.deliverables.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={`border-t border-[#092653]/8 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/80'
                    }`}
                  >
                    <td className="py-1.5 px-3 text-[9.5px] font-medium text-[#092653]">
                      {row.label}
                    </td>
                    <td className="py-1.5 px-3 text-right font-mono-gv font-bold text-[9.5px] text-[#092653]">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Includes vs Not Included */}
        <div className="grid grid-cols-12 gap-5 flex-1 min-h-0">
          <div className="col-span-6 flex flex-col">
            <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653] pb-1.5 border-b border-[#092653]/15">
              Package Includes
            </h3>
            <ul className="mt-2.5 space-y-2">
              {pkg.included.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[9.8px] leading-[1.42] text-[#142D4E]">
                  <Check className="w-3.5 h-3.5 text-[#62C900] shrink-0 mt-0.5" strokeWidth={2.75} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 bg-[#F7F9F5]/80 border border-[#092653]/10 p-3.5 flex flex-col">
            <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#142D4E]/80 pb-1.5 border-b border-[#092653]/12">
              Not Included
            </h3>
            <ul className="mt-2.5 space-y-2">
              {pkg.notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[9.5px] leading-[1.4] text-[#4B5E7A]">
                  <Minus className="w-3.5 h-3.5 text-[#94A3B8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer Band */}
        <div className="mt-3 pt-3 border-t border-[#092653]/15 flex items-center justify-between gap-4">
          <p className="font-editorial italic text-[13px] text-[#092653]">
            Establish a consistent social media presence at an accessible entry rate.
          </p>
          <span className="text-[8.5px] font-mono-gv font-semibold text-[#092653]/65 uppercase whitespace-nowrap shrink-0">
            LKR · SRI LANKA
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 03 — Package 01: DIGITAL PRESENCE
 * Art direction: Minimalist, elegant, spacious Swiss poster with oversized 01,
 * strong green price emphasis, navy headline, approachable clarity.
 */
export const Package01Poster: React.FC<PackagePosterProps> = ({
  onNavigatePage,
  isPreview = false,
}) => {
  const pkg = PACKAGES[0];
  return (
    <PageShell pageNumber={pkg.pageNumber} sectionLabel="Package 01 · Entry Tier" surface="white">
      <div className="relative h-full flex flex-col justify-between">
        {/* Top Editorial Masthead + Oversized 01 */}
        <div className="flex items-start justify-between border-b border-[#092653]/12 pb-5">
          <div className="max-w-[330px]">
            <p className="text-[9.5px] font-bold tracking-[0.24em] uppercase text-[#62C900]">
              MONTHLY PACKAGE · ENTRY FOUNDATION
            </p>
            <h2 className="mt-2 font-sans-gv font-extrabold text-[34px] leading-[1.02] tracking-[-0.03em] text-[#092653]">
              {pkg.name}
            </h2>
            <p className="mt-3 text-[11px] leading-[1.55] text-[#142D4E]/85">
              <strong className="font-semibold text-[#092653]">Best for: </strong>
              {pkg.bestFor}
            </p>
          </div>
          <div className="text-right select-none border border-[#092653]/15 bg-[#F7F9F5] px-4 py-2.5 shrink-0">
            <span className="text-[8px] font-bold tracking-[0.22em] uppercase text-[#62C900] block">
              TIER
            </span>
            <span className="font-editorial font-bold text-[36px] leading-none text-[#092653] block mt-0.5">
              {pkg.number}
            </span>
          </div>
        </div>

        {/* Monumental Price Anchor */}
        <div className="my-4 py-5 px-7 bg-[#F7F9F5] border border-[#092653]/10 flex items-end justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#142D4E]/70">
                MONTHLY INVESTMENT
              </p>
              <span className="bg-[#62C900] text-[#092653] px-2 py-0.5 text-[8px] font-extrabold tracking-[0.12em] uppercase">
                {pkg.discountPercent} OFF
              </span>
            </div>
            <p className="mt-1.5 font-mono-gv text-[12px] text-[#4B5E7A] line-through leading-none">
              {pkg.originalPriceLkr}
            </p>
            <p className="mt-1 font-mono-gv font-bold text-[40px] leading-none tracking-[-0.03em] text-[#62C900]">
              {pkg.priceLkr}
            </p>
          </div>
          <div className="text-right">
            <span className="inline-block bg-[#092653] text-white px-3 py-1 text-[9.5px] font-bold tracking-[0.2em] uppercase">
              {pkg.billingCycle}
            </span>
            <p className="mt-2 text-[9.5px] text-[#142D4E]/75">
              1 Social Platform · Foundation Setup
            </p>
          </div>
        </div>

        {/* Spacious Two-Column Deliverables vs Exclusions */}
        <div className="grid grid-cols-12 gap-6 flex-1 min-h-0">
          <div className="col-span-7 flex flex-col">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#092653] pb-2 border-b border-[#092653]/15">
              {pkg.includedTitle}
            </h3>
            <ul className="mt-3 space-y-2.5">
              {pkg.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[11px] leading-[1.45] text-[#142D4E]">
                  <Check className="w-3.5 h-3.5 text-[#62C900] shrink-0 mt-0.5" strokeWidth={2.75} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-5 flex flex-col justify-between bg-[#F7F9F5]/75 p-4 border border-[#092653]/8">
            <div>
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#142D4E]/75 pb-2 border-b border-[#092653]/12">
                Not included
              </h3>
              <ul className="mt-3 space-y-2.5">
                {pkg.notIncluded?.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[10.5px] leading-[1.4] text-[#4B5E7A]">
                    <Minus className="w-3.5 h-3.5 text-[#94A3B8] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Scope summary & tier progress bar */}
            <div className="space-y-3">
              <div className="bg-white border border-[#092653]/10 p-3">
                <span className="text-[8px] font-bold tracking-[0.18em] uppercase text-[#62C900] block">
                  ENTRY SCOPE
                </span>
                <p className="text-[9.2px] leading-[1.45] text-[#142D4E] mt-1">
                  Focused single-platform management with consistent monthly visual creative and local search visibility.
                </p>
              </div>
              <div className="pt-3 border-t border-[#092653]/10 flex items-center justify-between">
                <span className="text-[8.5px] font-mono-gv uppercase tracking-widest text-[#142D4E]/75">
                  TIER 01
                </span>
                <div className="flex gap-1">
                  <span className="w-5 h-1.5 bg-[#62C900]" />
                  <span className="w-2 h-1.5 bg-[#092653]/20" />
                  <span className="w-2 h-1.5 bg-[#092653]/20" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Shoot Rate Note */}
        <div className="mt-4 bg-[#F7F9F5] border-l-2 border-[#62C900] px-3.5 py-2 flex items-center">
          <VideoShootLink
            label={pkg.videoShootNote}
            onNavigatePage={onNavigatePage}
            isPreview={isPreview}
            textClassName="text-[10px]"
          />
        </div>

        {/* Bottom Positioning Band */}
        <div className="mt-3 pt-3.5 border-t border-[#092653]/15 flex items-center justify-between">
          <div>
            <span className="text-[8.5px] font-bold tracking-[0.2em] uppercase text-[#62C900] block">
              POSITIONING
            </span>
            <p className="font-editorial italic text-[14px] text-[#092653] mt-0.5">
              {pkg.positioning}
            </p>
          </div>
          <span className="text-[9px] font-mono-gv font-semibold text-[#092653]/60 uppercase">
            LKR · SRI LANKA
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 04 — Package 02: GROWTH ESSENTIALS
 * Art direction: Energetic composition with diagonal geometry, layered typography,
 * visual movement, clear breakdown showing expansion beyond Digital Presence.
 */
export const Package02Poster: React.FC<PackagePosterProps> = ({
  onNavigatePage,
  isPreview = false,
}) => {
  const pkg = PACKAGES[1];
  return (
    <PageShell pageNumber={pkg.pageNumber} sectionLabel="Package 02 · Expansion Tier" surface="offwhite">
      <div className="relative h-full flex flex-col justify-between overflow-hidden">
        {/* Diagonal Geometric Visual Anchor */}
        <svg
          className="absolute -top-6 -right-10 w-[300px] h-[230px] pointer-events-none"
          viewBox="0 0 300 230"
          fill="none"
          aria-hidden="true"
        >
          <polygon points="85,0 300,0 300,195 15,195" fill="#092653" />
          <polygon points="155,0 300,0 300,120 105,120" fill="#142D4E" />
          <polygon points="10,165 245,35 262,62 27,192" fill="#62C900" />
          <polygon points="65,195 280,75 288,88 73,208" fill="#8BD93B" />
        </svg>

        {/* Top Asymmetric Layered Header */}
        <div className="relative z-10 flex items-start justify-between pt-1">
          <div className="max-w-[315px]">
            <p className="text-[9.5px] font-bold tracking-[0.24em] uppercase text-[#62C900]">
              PACKAGE {pkg.number} · MULTI-FORMAT MOMENTUM
            </p>
            <h2 className="mt-1.5 font-sans-gv font-extrabold text-[33px] leading-[0.98] tracking-[-0.03em] text-[#092653]">
              GROWTH
              <br />
              ESSENTIALS
            </h2>
            <p className="mt-2.5 text-[10.5px] leading-[1.5] text-[#142D4E]/90 bg-white/85 p-2.5 border border-[#092653]/10">
              <strong className="text-[#092653]">Best for: </strong>
              {pkg.bestFor}
            </p>
          </div>

          <div className="text-right text-white bg-[#092653]/95 border border-[#62C900]/50 px-4 py-2.5 shrink-0">
            <div className="flex items-center justify-end gap-2">
              <span className="font-mono-gv text-[9px] tracking-[0.18em] uppercase text-[#8BD93B]">
                TIER {pkg.number}
              </span>
              <span className="bg-[#62C900] text-[#092653] px-1.5 py-0.5 text-[7.5px] font-extrabold tracking-[0.08em] uppercase">
                {pkg.discountPercent} OFF
              </span>
            </div>
            <p className="mt-1 font-mono-gv text-[10.5px] leading-none text-white/65 line-through">
              {pkg.originalPriceLkr}
            </p>
            <p className="mt-1 font-mono-gv font-bold text-[25px] leading-none tracking-tight text-white whitespace-nowrap">
              {pkg.priceLkr}
            </p>
            <p className="mt-1 text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
              / MONTH
            </p>
          </div>
        </div>

        {/* Dynamic Escalation Strip comparing upgrade over Tier 01 */}
        <div className="relative z-10 mt-4 grid grid-cols-4 divide-x divide-[#092653]/12 bg-white border border-[#092653]/12 py-3">
          <div className="px-3">
            <span className="text-[8px] font-bold tracking-[0.16em] uppercase text-[#4B5E7A] block">
              PLATFORMS
            </span>
            <span className="font-mono-gv font-bold text-[13px] text-[#092653] whitespace-nowrap">Up to 2</span>
          </div>
          <div className="px-3">
            <span className="text-[8px] font-bold tracking-[0.16em] uppercase text-[#4B5E7A] block">
              POSTS + VIDEO
            </span>
            <span className="font-mono-gv font-bold text-[13px] text-[#62C900] whitespace-nowrap">12 + 2 Reels</span>
          </div>
          <div className="px-3">
            <span className="text-[8px] font-bold tracking-[0.16em] uppercase text-[#4B5E7A] block">
              SEO KEYWORDS
            </span>
            <span className="font-mono-gv font-bold text-[13px] text-[#092653] whitespace-nowrap">Up to 10</span>
          </div>
          <div className="px-3">
            <span className="text-[8px] font-bold tracking-[0.16em] uppercase text-[#4B5E7A] block">
              STRATEGY CALL
            </span>
            <span className="font-mono-gv font-bold text-[13px] text-[#092653] whitespace-nowrap">1 / Month</span>
          </div>
        </div>

        {/* Full Service Breakdown in 2 Balanced Columns */}
        <div className="relative z-10 mt-4 flex-1 min-h-0 bg-white border border-[#092653]/10 p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#092653] pb-2 border-b border-[#092653]/12">
              {pkg.includedTitle}
            </h3>
            <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {pkg.included.map((item, i) => (
                <div key={item} className="flex items-start gap-2 text-[10px] leading-[1.42] text-[#142D4E]">
                  <span className="font-mono-gv font-bold text-[9px] text-[#62C900] mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#092653]/10 space-y-1.5">
            <VideoShootLink
              label={pkg.videoShootNote}
              onNavigatePage={onNavigatePage}
              isPreview={isPreview}
              textClassName="text-[9.8px]"
            />
            <p className="text-[9.2px] text-[#4B5E7A]">
              <strong className="text-[#092653]">Note: </strong>
              {pkg.note}
            </p>
          </div>
        </div>

        {/* Bottom Positioning */}
        <div className="relative z-10 mt-4 flex items-center justify-between bg-[#092653] text-white px-5 py-3">
          <p className="text-[10.5px] font-medium text-white">
            {pkg.positioning}
          </p>
          <span className="text-[9px] font-mono-gv font-bold text-[#8BD93B] shrink-0">
            02 · GROWTH ESSENTIALS
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 05 — Package 03: PERFORMANCE GROWTH (VISUAL CENTREPIECE)
 * Art direction: Striking navy and green editorial composition, powerful LKR 125,000
 * price treatment, sophisticated recommendation marker, coordinated 3-pillar layout.
 */
export const Package03Poster: React.FC<PackagePosterProps> = ({
  onNavigatePage,
  isPreview = false,
}) => {
  const pkg = PACKAGES[2];
  return (
    <PageShell pageNumber={pkg.pageNumber} sectionLabel="Package 03 · Core Solution" surface="white">
      <div className="relative h-full flex flex-col justify-between">
        {/* Hero Architectural Navy Showcase Block */}
        <div className="relative bg-[#092653] text-white p-6 overflow-hidden">
          {/* Concentric coordinated-growth vector motif */}
          <svg
            className="absolute right-0 top-0 h-full w-[220px] pointer-events-none"
            viewBox="0 0 220 190"
            fill="none"
            aria-hidden="true"
          >
            <circle cx="170" cy="95" r="115" stroke="#62C900" strokeOpacity="0.28" strokeWidth="1.5" />
            <circle cx="170" cy="95" r="82" stroke="#8BD93B" strokeOpacity="0.38" strokeWidth="1.5" />
            <circle cx="170" cy="95" r="48" fill="#142D4E" stroke="#62C900" strokeWidth="2.5" />
            <path d="M150 95H190M170 75V115" stroke="#62C900" strokeWidth="2.5" />
          </svg>

          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 bg-[#62C900] text-[#092653] px-3 py-1 text-[9px] font-extrabold tracking-[0.2em] uppercase">
              <span className="w-1.5 h-1.5 bg-[#092653]" aria-hidden="true" />
              <span>{pkg.recommendedLabel}</span>
            </div>
            <span className="font-mono-gv text-[11px] font-bold tracking-[0.2em] text-[#8BD93B]">
              PACKAGE {pkg.number}
            </span>
          </div>

          <div className="relative z-10 mt-4 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h2 className="font-editorial font-bold text-[30px] leading-[0.98] tracking-[-0.02em] text-white">
                PERFORMANCE
                <br />
                <span className="text-[#8BD93B]">GROWTH</span>
              </h2>
              <p className="mt-2.5 text-[10px] leading-[1.45] text-white/85 max-w-[250px]">
                <strong className="text-[#8BD93B]">Best for: </strong>
                {pkg.bestFor}
              </p>
            </div>

            <div className="text-right shrink-0 bg-[#142D4E] border border-[#62C900]/50 px-3.5 py-2.5">
              <div className="flex items-center justify-end gap-2">
                <span className="text-[7.5px] font-bold tracking-[0.16em] uppercase text-[#8BD93B]">
                  CORE RATE
                </span>
                <span className="bg-[#8BD93B] text-[#092653] px-1.5 py-0.5 text-[7px] font-extrabold tracking-[0.06em] uppercase">
                  {pkg.discountPercent} OFF
                </span>
              </div>
              <p className="font-mono-gv text-[10px] leading-none text-white/65 line-through mt-1">
                {pkg.originalPriceLkr}
              </p>
              <p className="font-mono-gv font-bold text-[24px] leading-none text-white mt-1 whitespace-nowrap">
                {pkg.priceLkr}
              </p>
              <span className="text-[8.5px] font-bold tracking-[0.2em] uppercase text-[#62C900] block mt-1">
                / MONTH
              </span>
            </div>
          </div>
        </div>

        {/* Coordinated 3-Engine Deliverables Grid */}
        <div className="my-auto py-3 flex-1 min-h-0 flex flex-col justify-between">
          <div className="grid grid-cols-3 gap-2.5 pt-2">
            <div className="bg-[#F7F9F5] border-t-2 border-[#092653] p-2.5">
              <p className="text-[8.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                01 · SOCIAL ENGINE
              </p>
              <p className="text-[11px] font-bold text-[#62C900] mt-0.5 font-mono-gv">
                3 Platforms · 16 Posts
              </p>
            </div>
            <div className="bg-[#F7F9F5] border-t-2 border-[#62C900] p-2.5">
              <p className="text-[8.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                02 · SEARCH &amp; LOCAL
              </p>
              <p className="text-[11px] font-bold text-[#092653] mt-0.5 font-mono-gv">
                10 Keywords · 1 Article
              </p>
            </div>
            <div className="bg-[#F7F9F5] border-t-2 border-[#092653] p-2.5">
              <p className="text-[8.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                03 · PAID MEDIA
              </p>
              <p className="text-[11px] font-bold text-[#62C900] mt-0.5 font-mono-gv">
                Meta Ads · 4 Creatives
              </p>
            </div>
          </div>

          <div className="mt-3 flex-1">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#092653] pb-1.5 border-b border-[#092653]/15">
              {pkg.includedTitle} — All 16 Coordinated Deliverables
            </h3>
            <div className="mt-2.5 grid grid-cols-2 gap-x-5 gap-y-1.5">
              {pkg.included.map((item) => (
                <div key={item} className="flex items-start gap-2 text-[9.8px] leading-[1.38] text-[#142D4E]">
                  <Check className="w-3.5 h-3.5 text-[#62C900] shrink-0 mt-0.5" strokeWidth={2.75} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Exclusion & Centrepiece Positioning */}
        <div className="border-t-2 border-[#62C900] pt-2.5 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <VideoShootLink
              label={pkg.videoShootNote}
              onNavigatePage={onNavigatePage}
              isPreview={isPreview}
              textClassName="text-[9.5px]"
            />
            <p className="text-[9px] font-semibold text-[#142D4E]">
              Note: <span className="font-normal text-[#4B5E7A]">{pkg.note}</span>
            </p>
            <p className="font-editorial italic font-semibold text-[12.5px] text-[#092653]">
              {pkg.positioning}
            </p>
          </div>
          <div className="bg-[#F7F9F5] border border-[#62C900] px-3 py-1.5 text-center shrink-0">
            <span className="text-[8px] font-bold tracking-[0.18em] uppercase text-[#092653] block">
              CORE CHOICE
            </span>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 06 — Package 04: BUSINESS GROWTH
 * Art direction: Structured editorial grid, multiple information zones,
 * refined scale/coordination geometry, visually dominant price.
 */
export const Package04Poster: React.FC<PackagePosterProps> = ({
  onNavigatePage,
  isPreview = false,
}) => {
  const pkg = PACKAGES[3];
  const zones = [
    {
      title: 'SOCIAL & COMMUNITY',
      items: pkg.included.slice(0, 5),
    },
    {
      title: 'SEO & CONTENT',
      items: pkg.included.slice(5, 10),
    },
    {
      title: 'MULTI-CHANNEL ADS',
      items: pkg.included.slice(10, 14),
    },
    {
      title: 'CONVERSION & REPORTING',
      items: pkg.included.slice(14, 17),
    },
  ];

  return (
    <PageShell pageNumber={pkg.pageNumber} sectionLabel="Package 04 · Multi-Channel Scale" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        {/* Top Structured Grid Header */}
        <div className="grid grid-cols-12 gap-4 items-stretch border-b border-[#092653]/15 pb-4">
          <div className="col-span-7 flex flex-col justify-between">
            <div>
              <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                PACKAGE {pkg.number} · LEAD GENERATION
              </span>
              <h2 className="mt-1 font-sans-gv font-extrabold text-[31px] leading-[1.02] tracking-[-0.03em] text-[#092653]">
                BUSINESS GROWTH
              </h2>
            </div>
            <p className="mt-2.5 text-[10px] leading-[1.48] text-[#142D4E]">
              <strong className="text-[#092653]">Best for: </strong>
              {pkg.bestFor}
            </p>
          </div>

          <div className="col-span-5 bg-[#092653] text-white p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[8px] font-bold tracking-[0.18em] uppercase text-[#8BD93B]">
                MONTHLY RATE
              </span>
              <span className="bg-[#62C900] text-[#092653] px-1.5 py-0.5 text-[7.5px] font-extrabold tracking-[0.08em] uppercase">
                {pkg.discountPercent} OFF
              </span>
            </div>
            <div className="mt-2">
              <p className="font-mono-gv text-[10.5px] leading-none text-white/65 line-through">
                {pkg.originalPriceLkr}
              </p>
              <p className="font-mono-gv font-bold text-[22px] leading-none text-white mt-1.5 whitespace-nowrap">
                {pkg.priceLkr}
              </p>
              <p className="text-[8.5px] font-bold tracking-[0.2em] uppercase text-[#62C900] mt-1">
                / MONTH
              </p>
            </div>
          </div>
        </div>

        {/* 2x2 Architectural Information Zones */}
        <div className="my-auto py-3 grid grid-cols-2 gap-3 flex-1 min-h-0">
          {zones.map((zone, idx) => (
            <div
              key={zone.title}
              className="bg-white border border-[#092653]/12 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-[#092653]/10">
                  <h3 className="text-[9px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                    {zone.title}
                  </h3>
                  <span className="font-mono-gv text-[9.5px] font-bold text-[#62C900]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <ul className="mt-2.5 space-y-1.5">
                  {zone.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[9.6px] leading-[1.36] text-[#142D4E]">
                      <span className="w-1.5 h-1.5 bg-[#62C900] mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Coordination Graphic Strip + Positioning */}
        <div className="bg-white border border-[#092653]/12 px-4 py-3 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <VideoShootLink
              label={pkg.videoShootNote}
              onNavigatePage={onNavigatePage}
              isPreview={isPreview}
              textClassName="text-[9.5px]"
            />
            <p className="text-[9px] text-[#4B5E7A]">
              <strong className="text-[#092653]">Note: </strong>
              {pkg.note}
            </p>
            <p className="text-[10px] font-semibold text-[#092653]">
              {pkg.positioning}
            </p>
          </div>
          <svg viewBox="0 0 80 28" className="w-20 h-7 shrink-0" aria-hidden="true">
            <rect x="0" y="10" width="16" height="8" fill="#092653" />
            <rect x="20" y="6" width="16" height="16" fill="#142D4E" />
            <rect x="40" y="3" width="16" height="22" fill="#62C900" />
            <rect x="60" y="0" width="20" height="28" fill="#092653" />
          </svg>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 07 — Package 05: PREMIUM GROWTH PARTNER
 * Art direction: Luxury-inspired executive publication design, refined serif typography,
 * generous whitespace, sophisticated framing.
 */
export const Package05Poster: React.FC<PackagePosterProps> = ({
  onNavigatePage,
  isPreview = false,
}) => {
  const pkg = PACKAGES[4];
  return (
    <PageShell pageNumber={pkg.pageNumber} sectionLabel="Package 05 · Executive Partner" surface="white">
      <div className="h-full border border-[#092653]/18 p-6 flex flex-col justify-between bg-[#FFFFFF]">
        {/* Executive Monograph Title */}
        <div className="text-center border-b border-[#092653]/12 pb-5">
          <p className="text-[8.5px] font-bold tracking-[0.28em] uppercase text-[#62C900]">
            EDITION 05 · OUTSOURCED MARKETING TEAM
          </p>
          <h2 className="mt-2 font-editorial font-semibold text-[30px] leading-[1.06] text-[#092653]">
            Premium Growth Partner
          </h2>
          <p className="mt-2 text-[10.5px] text-[#142D4E]/80 max-w-[360px] mx-auto leading-[1.5]">
            <strong className="text-[#092653]">Best for: </strong>
            {pkg.bestFor}
          </p>

          <div className="mt-3.5 pt-3 border-t border-[#092653]/10 flex flex-col items-center">
            <div className="flex items-center gap-2">
              <span className="font-mono-gv text-[11px] text-[#4B5E7A] line-through leading-none">
                {pkg.originalPriceLkr}
              </span>
              <span className="bg-[#62C900] text-[#092653] px-1.5 py-0.5 text-[7.5px] font-extrabold tracking-[0.1em] uppercase">
                {pkg.discountPercent} OFF
              </span>
            </div>
            <div className="mt-1 inline-flex items-baseline gap-3">
              <span className="font-mono-gv font-bold text-[30px] leading-none text-[#092653]">
                {pkg.priceLkr}
              </span>
              <span className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#62C900]">
                / MONTH
              </span>
            </div>
          </div>
        </div>

        {/* Refined Two-Column Executive Ledger */}
        <div className="my-auto py-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[9.5px] font-bold tracking-[0.22em] uppercase text-[#142D4E]">
              {pkg.includedTitle}
            </h3>
            <span className="text-[8.5px] font-mono-gv text-[#62C900] font-semibold">
              WEEKLY OPTIMISATION CADENCE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-7 gap-y-2">
            {pkg.included.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 pb-1.5 border-b border-[#092653]/7 text-[9.6px] leading-[1.35] text-[#142D4E]"
              >
                <span className="text-[#62C900] font-bold text-[10px] leading-none mt-0.5">◆</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Footer Block */}
        <div className="bg-[#F7F9F5] border-t-2 border-[#092653] px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <VideoShootLink
              label={pkg.videoShootNote}
              onNavigatePage={onNavigatePage}
              isPreview={isPreview}
              textClassName="text-[9.4px]"
            />
            <p className="font-editorial italic text-[13px] text-[#092653] font-medium">
              {pkg.positioning}
            </p>
            <p className="text-[8.8px] text-[#4B5E7A]">
              Note: {pkg.note}
            </p>
          </div>
          <div className="text-right font-mono-gv text-[14px] font-bold text-[#092653] border-b-2 border-[#62C900] pb-0.5">
            05
          </div>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 08 — Package 06: ENTERPRISE / CUSTOM GROWTH
 * Art direction: Executive-level bespoke edition, restrained geometric graphics,
 * sophisticated editorial typography communicating scale and SLA governance.
 */
export const Package06Poster: React.FC<PackagePosterProps> = ({
  onNavigatePage,
  isPreview = false,
}) => {
  const pkg = PACKAGES[5];
  return (
    <PageShell pageNumber={pkg.pageNumber} sectionLabel="Package 06 · Bespoke Enterprise" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        {/* Top Executive Architectural Header */}
        <div className="bg-[#092653] text-white p-7 relative overflow-hidden">
          <svg
            className="absolute right-0 bottom-0 w-[210px] h-[160px] pointer-events-none"
            viewBox="0 0 210 160"
            fill="none"
            aria-hidden="true"
          >
            <rect x="40" y="20" width="160" height="130" stroke="#8BD93B" strokeOpacity="0.22" />
            <rect x="80" y="45" width="120" height="105" stroke="#62C900" strokeOpacity="0.35" />
            <rect x="125" y="75" width="75" height="75" fill="#142D4E" />
            <rect x="150" y="100" width="50" height="50" fill="#62C900" fillOpacity="0.85" />
          </svg>

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[9px] font-bold tracking-[0.24em] uppercase text-[#8BD93B]">
              BESPOKE ENGAGEMENT · TIER {pkg.number}
            </span>
            <span className="font-mono-gv text-[10px] text-white/60">CUSTOM SLA</span>
          </div>

          <h2 className="relative z-10 mt-3 font-editorial font-semibold text-[32px] leading-[1.05] text-white max-w-[360px]">
            ENTERPRISE /
            <br />
            <span className="text-[#8BD93B]">CUSTOM GROWTH</span>
          </h2>

          <div className="relative z-10 mt-4">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono-gv text-[11.5px] text-white/65 line-through leading-none">
                {pkg.originalPriceLkr}
              </span>
              <span className="bg-[#62C900] text-[#092653] px-2 py-0.5 text-[8px] font-extrabold tracking-[0.1em] uppercase">
                {pkg.discountPercent} OFF
              </span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#8BD93B]">
                {pkg.pricePrefix}
              </span>
              <span className="font-mono-gv font-bold text-[34px] leading-none text-white">
                {pkg.priceLkr}
              </span>
              <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-white/75">
                / MONTH
              </span>
            </div>
          </div>
        </div>

        {/* Target Profile */}
        <div className="bg-white border border-[#092653]/12 px-5 py-3.5 mt-4">
          <p className="text-[10.5px] leading-[1.55] text-[#142D4E]">
            <strong className="text-[#092653] uppercase tracking-wider text-[9.5px] mr-2">
              Best for:
            </strong>
            {pkg.bestFor}
          </p>
        </div>

        {/* Possible Services Scope */}
        <div className="my-auto py-4 flex-1 min-h-0 flex flex-col justify-center">
          <div className="flex items-center justify-between pb-2 border-b border-[#092653]/15 mb-3">
            <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#092653]">
              {pkg.includedTitle}
            </h3>
            <span className="text-[8.5px] font-mono-gv uppercase tracking-widest text-[#62C900]">
              TAILORED ARCHITECTURE
            </span>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-2.5">
            {pkg.included.map((item, idx) => (
              <div
                key={item}
                className="flex items-start gap-2.5 bg-white border border-[#092653]/8 px-3 py-2"
              >
                <span className="font-mono-gv text-[9.5px] font-bold text-[#62C900] mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[10px] leading-[1.4] text-[#092653] font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation Pricing Note */}
        <div className="bg-white border-t-2 border-[#62C900] px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-[8.5px] font-bold tracking-[0.2em] uppercase text-[#62C900]">
              COMMERCIAL SCOPING &amp; PRICING
            </p>
            <VideoShootLink
              label={pkg.videoShootNote}
              onNavigatePage={onNavigatePage}
              isPreview={isPreview}
              textClassName="text-[9.8px]"
            />
            <p className="text-[9.8px] font-medium text-[#142D4E] leading-[1.4]">
              {pkg.pricingNote}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="font-editorial italic text-[12px] text-[#142D4E]">
              Custom Agreement
            </span>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
