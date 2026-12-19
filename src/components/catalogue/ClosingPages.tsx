import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ADDITIONAL_CONDITIONS,
  BRAND,
  COMMERCIAL_POLICIES,
  PACKAGE_RECOMMENDATIONS,
  VIDEO_SHOOT_PAGE_INDEX,
} from '../../data/catalogue';
import { getRecommendationById } from '../../utils/catalogueNavigation';
import { GenVibeLogo } from './GenVibeBrand';
import { PageShell } from './PageShell';

/**
 * Page 19 — WORKING WITH GENVIBE (PART I)
 * Commercial Terms & Conditions (Policy Areas 01–09)
 */
export const TermsPartOnePage: React.FC = () => {
  const firstPolicies = COMMERCIAL_POLICIES.slice(0, 9);
  return (
    <PageShell pageNumber={22} sectionLabel="22 · Commercial Terms (I)" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div>
          <p className="text-[9px] font-bold tracking-[0.24em] uppercase text-[#62C900]">
            ENGAGEMENT POLICIES · PART I
          </p>
          <h2 className="mt-1.5 font-editorial font-semibold text-[28px] leading-[1.06] text-[#092653]">
            WORKING WITH GENVIBE
          </h2>
          <p className="mt-2 text-[10px] leading-[1.55] text-[#142D4E]/85 border-b border-[#092653]/12 pb-3.5">
            Transparent commercial terms governing advertising spend, billing
            schedules, deliverables and production scope.
          </p>

          <div className="mt-3 divide-y divide-[#092653]/10">
            {firstPolicies.map((item) => (
              <div key={item.index} className="py-2.5 grid grid-cols-12 gap-3 items-baseline">
                <div className="col-span-1 font-mono-gv text-[10px] font-bold text-[#62C900]">
                  {item.index}
                </div>
                <div className="col-span-4 text-[10px] font-bold text-[#092653]">
                  {item.area}
                </div>
                <div className="col-span-7 text-[9.8px] leading-[1.45] text-[#142D4E]">
                  {item.policy}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F7F9F5] border border-[#092653]/10 px-4 py-3 flex items-center justify-between">
          <span className="text-[8.5px] text-[#4B5E7A]">
            Continued on Page 23: Software, Website Scope, Taxes, Currency &amp; Additional Conditions.
          </span>
          <span className="font-mono-gv text-[8.5px] font-bold text-[#092653] shrink-0">
            01–09 OF 14
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 20 — WORKING WITH GENVIBE (PART II)
 * Policy Areas 10–14 + Additional Conditions
 */
export const TermsPartTwoPage: React.FC = () => {
  const remainingPolicies = COMMERCIAL_POLICIES.slice(9);
  return (
    <PageShell pageNumber={23} sectionLabel="23 · Commercial Terms (II)" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="flex items-end justify-between border-b border-[#092653]/12 pb-3">
            <div>
              <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                ENGAGEMENT POLICIES · PART II
              </p>
              <h2 className="mt-1 font-sans-gv font-extrabold text-[22px] tracking-tight text-[#092653]">
                SCOPE, BILLING &amp; GOVERNANCE
              </h2>
            </div>
            <span className="font-mono-gv text-[8.5px] font-bold text-[#142D4E]/70">
              10–14 OF 14
            </span>
          </div>

          <div className="mt-3 bg-white border border-[#092653]/12 divide-y divide-[#092653]/10 px-4">
            {remainingPolicies.map((item) => (
              <div key={item.index} className="py-2.5 grid grid-cols-12 gap-3 items-baseline">
                <div className="col-span-1 font-mono-gv text-[10px] font-bold text-[#62C900]">
                  {item.index}
                </div>
                <div className="col-span-4 text-[10px] font-bold text-[#092653]">
                  {item.area}
                </div>
                <div className="col-span-7 text-[9.6px] leading-[1.45] text-[#142D4E]">
                  {item.policy}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Conditions Block */}
        <div className="my-auto pt-4">
          <div className="bg-[#092653] text-white p-5">
            <div className="flex items-center justify-between pb-2.5 border-b border-white/15">
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#8BD93B]">
                ADDITIONAL CONDITIONS
              </h3>
              <span className="font-mono-gv text-[8.5px] text-white/60">
                CLIENT AGREEMENT STANDARDS
              </span>
            </div>
            <ul className="mt-3 space-y-2.5">
              {ADDITIONAL_CONDITIONS.map((cond, idx) => (
                <li key={cond} className="flex items-start gap-3 text-[9.8px] leading-[1.48] text-white/90">
                  <span className="font-mono-gv text-[9.5px] font-bold text-[#62C900] mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{cond}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="text-[8.5px] text-[#4B5E7A] border-t border-[#092653]/10 pt-2">
          All commercial schedules are confirmed in writing prior to project commencement.
        </p>
      </div>
    </PageShell>
  );
};

interface RecommendationPageProps {
  selectedRecId?: string;
  onSelectRec?: (id: string) => void;
  onNavigatePage?: (pageIndex: number) => void;
  isPreview?: boolean;
}

/**
 * Page 21 — WHICH PACKAGE IS RIGHT FOR YOU?
 * Interactive editorial recommendation selector.
 */
export const RecommendationPage: React.FC<RecommendationPageProps> = ({
  selectedRecId = 'rec-performance',
  onSelectRec,
  onNavigatePage,
  isPreview = false,
}) => {
  const activeProfile = getRecommendationById(selectedRecId);

  return (
    <PageShell pageNumber={27} sectionLabel="27 · Package Guide" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div>
          <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
            INTERACTIVE ADVISORY GUIDE
          </p>
          <h2 className="mt-1 font-editorial font-semibold text-[25px] leading-[1.08] text-[#092653]">
            WHICH PACKAGE IS RIGHT FOR YOU?
          </h2>
          <p className="mt-1.5 text-[9.8px] text-[#142D4E]/80">
            Select your primary business requirement below to view the recommended
            GenVibe package and positioning.
          </p>
        </div>

        {/* Interactive Requirement Selector Grid */}
        <div className="my-2.5 grid grid-cols-1 gap-1.5">
          {PACKAGE_RECOMMENDATIONS.map((profile) => {
            const isSelected = profile.id === activeProfile.id;
            const sharedClasses = `w-full text-left px-3.5 py-2.5 border transition-colors flex items-center justify-between gap-3 ${
              isSelected
                ? 'bg-[#092653] border-[#092653] text-white'
                : 'bg-[#F7F9F5] border-[#092653]/12 text-[#092653] hover:border-[#62C900]'
            }`;
            const content = (
              <>
                <div className="min-w-0">
                  <p
                    className={`text-[10px] font-semibold leading-snug ${
                      isSelected ? 'text-white' : 'text-[#092653]'
                    }`}
                  >
                    &ldquo;{profile.requirement}&rdquo;
                  </p>
                  <p
                    className={`text-[8.5px] mt-0.5 ${
                      isSelected ? 'text-[#8BD93B]' : 'text-[#4B5E7A]'
                    }`}
                  >
                    {profile.salesPositioning}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span
                    className={`text-[8px] font-bold tracking-[0.14em] uppercase block ${
                      isSelected ? 'text-[#8BD93B]' : 'text-[#62C900]'
                    }`}
                  >
                    Recommended
                  </span>
                  <span
                    className={`text-[9.5px] font-extrabold tracking-tight ${
                      isSelected ? 'text-white' : 'text-[#092653]'
                    }`}
                  >
                    {profile.packageName}
                  </span>
                </div>
              </>
            );

            if (isPreview) {
              return (
                <div key={profile.id} className={sharedClasses}>
                  {content}
                </div>
              );
            }

            return (
              <button
                key={profile.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onSelectRec?.(profile.id)}
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                className={`${sharedClasses} cursor-pointer`}
              >
                {content}
              </button>
            );
          })}
        </div>

        {/* Highlighted Recommendation Result Panel */}
        <div className="bg-[#F7F9F5] border-2 border-[#62C900] p-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#62C900] block">
              RECOMMENDED SOLUTION
            </span>
            <h3 className="font-sans-gv font-extrabold text-[17px] text-[#092653] mt-0.5">
              {activeProfile.packageName}
            </h3>
            <p className="text-[9.5px] text-[#142D4E] mt-0.5">
              {activeProfile.salesPositioning}
            </p>
            <div className="mt-1.5 flex items-center gap-2 flex-wrap">
              <span className="font-mono-gv text-[9.5px] text-[#4B5E7A] line-through">
                {activeProfile.originalPriceLkr}
              </span>
              <span className="bg-[#62C900] text-[#092653] px-1.5 py-0.5 text-[7.5px] font-extrabold tracking-[0.08em] uppercase">
                {activeProfile.discountPercent} OFF
              </span>
              <span className="font-mono-gv text-[10.5px] font-bold text-[#092653]">
                {activeProfile.priceLkr}
              </span>
            </div>
            {onNavigatePage && !isPreview ? (
              <button
                type="button"
                onClick={() => onNavigatePage(VIDEO_SHOOT_PAGE_INDEX)}
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
                className="text-[8.8px] font-semibold text-[#092653] hover:text-[#62C900] underline decoration-[#62C900]/70 underline-offset-2 mt-1 transition-colors cursor-pointer block text-left"
              >
                {activeProfile.videoShootNote}
              </button>
            ) : (
              <p className="text-[8.8px] font-semibold text-[#092653] mt-1">
                {activeProfile.videoShootNote}
              </p>
            )}
          </div>

          {onNavigatePage && !isPreview && (
            <button
              type="button"
              onClick={() => onNavigatePage(activeProfile.pageNumber - 1)}
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onTouchStart={(e) => e.stopPropagation()}
              className="shrink-0 bg-[#092653] hover:bg-[#142D4E] text-white px-3.5 py-2.5 text-[9px] font-bold tracking-[0.14em] uppercase inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>View Poster (P.{String(activeProfile.pageNumber).padStart(2, '0')})</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8BD93B]" />
            </button>
          )}
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 22 — FINAL BACK COVER
 * Luxury closing poster with official GenVibe logo, contact details, and brand line.
 */
export const BackCoverPage: React.FC = () => {
  return (
    <PageShell pageNumber={28} sectionLabel="Back Cover" surface="white" hideChrome>
      <div className="relative w-full h-full bg-[#092653] text-white flex flex-col justify-between overflow-hidden p-12">
        {/* Minimalist Luxury Geometric Closing Artwork */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 595 842"
          fill="none"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="595" height="12" fill="#62C900" />
          <circle cx="495" cy="180" r="175" stroke="#8BD93B" strokeOpacity="0.16" strokeWidth="1.5" />
          <circle cx="495" cy="180" r="115" stroke="#62C900" strokeOpacity="0.28" strokeWidth="1.5" />
          <path d="M380 842L595 620V842H380Z" fill="#142D4E" />
          <rect x="48" y="592" width="76" height="4" fill="#62C900" />
        </svg>

        {/* Top Official Mark on Crisp White Plate */}
        <div className="relative z-10 flex items-start justify-between">
          <div className="bg-white px-4 py-3 inline-flex flex-col items-center">
            <GenVibeLogo variant="full" className="w-[96px]" />
          </div>
          <span className="text-[9px] font-mono-gv tracking-[0.22em] uppercase text-[#8BD93B] pt-1">
            OFFICIAL CATALOGUE · BACK COVER
          </span>
        </div>

        {/* Central Closing Editorial Headline */}
        <div className="relative z-10 my-auto max-w-[430px]">
          <p className="text-[10px] font-bold tracking-[0.26em] uppercase text-[#8BD93B]">
            PARTNER WITH GENVIBE
          </p>
          <h2 className="mt-3 font-editorial font-semibold text-[40px] leading-[1.04] tracking-[-0.015em] text-white">
            LET&apos;S BUILD YOUR NEXT STAGE OF{' '}
            <span className="italic text-[#8BD93B]">GROWTH.</span>
          </h2>
          <p className="mt-6 text-[13px] leading-[1.68] text-white/85 max-w-[380px]">
            Every business has a different growth journey. Let&apos;s identify the
            right digital marketing approach for your goals, audience and budget.
          </p>
        </div>

        {/* Contact Architecture */}
        <div className="relative z-10 border-t border-white/18 pt-7">
          <div className="grid grid-cols-12 gap-6 items-end">
            <div className="col-span-5">
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
                COMPANY
              </p>
              <p className="mt-1 text-[14px] font-extrabold tracking-[0.06em] text-white">
                {BRAND.company}
              </p>
              <p className="mt-2 text-[9px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                {BRAND.brandLine}
              </p>
            </div>

            <div className="col-span-4">
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
                WEBSITE
              </p>
              <a
                href={`https://${BRAND.website}`}
                target="_blank"
                rel="noreferrer"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                className="mt-1 inline-block text-[11.5px] font-semibold text-white hover:text-[#8BD93B] transition-colors"
              >
                {BRAND.website}
              </a>
            </div>

            <div className="col-span-3 text-right">
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
                PHONE / WHATSAPP
              </p>
              <a
                href="tel:+94715946881"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                className="mt-1 inline-block font-mono-gv text-[11.5px] font-bold text-white hover:text-[#8BD93B] transition-colors whitespace-nowrap"
              >
                {BRAND.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
