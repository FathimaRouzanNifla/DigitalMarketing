import React from 'react';
import { BRAND, SERVICE_CATEGORIES_OVERVIEW } from '../../data/catalogue';
import { GenVibeLogo } from './GenVibeBrand';
import { PageShell } from './PageShell';

interface CoverPageProps {
  onNavigatePage?: (pageIndex: number) => void;
  isPreview?: boolean;
}

export const CoverPage: React.FC<CoverPageProps> = ({ onNavigatePage, isPreview = false }) => {
  return (
    <PageShell pageNumber={1} sectionLabel="Cover" surface="white" hideChrome>
      <div className="relative w-full h-full flex flex-col justify-between bg-[#FFFFFF] overflow-hidden">
        {/* Subtle right-column architectural hairline (pure white ground for seamless logo icon) */}
        <div
          className="pointer-events-none absolute top-0 right-0 w-[255px] bottom-[84px] border-l border-[#092653]/8"
          aria-hidden="true"
        />

        {/* Top Header Masthead */}
        <div className="relative z-10 px-12 pt-9 flex items-start justify-between">
          <div>
            <GenVibeLogo variant="full" className="w-[124px]" />
            <p className="mt-2 text-[8.5px] font-semibold tracking-[0.16em] uppercase text-[#4B5E7A]">
              {BRAND.tagline}
            </p>
          </div>

          <div className="text-right">
            <span className="inline-block bg-[#092653] text-white px-3 py-1.5 text-[9px] font-bold tracking-[0.22em] uppercase">
              {BRAND.catalogueLabel}
            </span>
            <p className="mt-2 text-[9px] font-mono-gv tracking-[0.18em] text-[#142D4E]/75 uppercase">
              EDITION · 01
            </p>
          </div>
        </div>

        {/* Central Typographic Anchor + Official Logo Icon on Right */}
        <div className="relative z-10 px-12 my-auto">
          <div className="flex items-center justify-between gap-6">
            <div className="max-w-[276px]">
              <p className="text-[10px] font-bold tracking-[0.26em] uppercase text-[#62C900] mb-2.5">
                OFFICIAL PUBLICATION
              </p>
              <h1 className="font-sans-gv font-extrabold text-[40px] leading-[0.98] tracking-[-0.03em] text-[#092653]">
                DIGITAL
                <br />
                MARKETING
                <br />
                <span className="font-editorial italic font-semibold text-[#62C900] text-[42px]">
                  &amp; GROWTH
                </span>
              </h1>

              <div className="w-16 h-[3px] bg-[#62C900] my-4" />

              <p className="font-editorial text-[18.5px] leading-[1.3] text-[#092653] font-medium">
                Build Your Presence.
                <br />
                Expand Your Reach.
                <br />
                Grow Your Business.
              </p>

              <p className="mt-5 text-[11px] leading-[1.58] text-[#142D4E]/90 max-w-[266px]">
                Professional marketing support for stronger visibility, meaningful
                engagement and measurable business growth.
              </p>
            </div>

            <div className="mobile-cover-mark w-[205px] flex items-center justify-center shrink-0">
              <GenVibeLogo variant="mark" className="w-[178px]" />
            </div>
          </div>

          {/* Right-aligned geometric edition badge on the Dark Blue band */}
          <div className="mt-8 flex items-center justify-between border-t border-[#092653]/15 pt-4">
            <div className="flex items-center gap-4 text-[9.5px] font-bold tracking-[0.22em] uppercase text-[#092653]">
              <span>BUILD.</span>
              <span className="text-[#62C900]">OPERATE.</span>
              <span>GROW.</span>
            </div>
            {onNavigatePage && !isPreview && (
              <button
                type="button"
                onClick={() => onNavigatePage(1)}
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653] hover:text-[#62C900] transition-colors cursor-pointer"
              >
                OPEN CATALOGUE →
              </button>
            )}
          </div>
        </div>

        {/* Footer Markets Strip */}
        <div className="relative z-10 bg-[#092653] text-white px-12 py-6 flex items-center justify-between">
          <div>
            <p className="text-[8.5px] font-semibold tracking-[0.22em] uppercase text-[#8BD93B]">
              GLOBAL MARKETS SERVED
            </p>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-white mt-1">
              {BRAND.marketsLine}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[9px] tracking-[0.14em] text-white/75 uppercase">
              {BRAND.website}
            </p>
            <p className="text-[10px] font-mono-gv font-semibold text-[#8BD93B] mt-0.5">
              {BRAND.phone}
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
};

interface IntroPageProps {
  onNavigatePage?: (pageIndex: number) => void;
  isPreview?: boolean;
}

export const IntroPage: React.FC<IntroPageProps> = ({ onNavigatePage, isPreview = false }) => {
  return (
    <PageShell pageNumber={2} sectionLabel="00 · Introduction" surface="offwhite">
      <div className="flex flex-col h-full justify-between">
        {/* Editorial Opening Block */}
        <div>
          <p className="text-[9.5px] font-bold tracking-[0.24em] uppercase text-[#62C900]">
            ABOUT GENVIBE DIGITAL MARKETING
          </p>
          <h2 className="mt-1.5 font-editorial font-semibold text-[28px] leading-[1.06] tracking-[-0.015em] text-[#092653] max-w-[440px]">
            YOUR BUSINESS DESERVES TO BE SEEN.
          </h2>

          <div className="mt-3 grid grid-cols-12 gap-5 border-t border-b border-[#092653]/12 py-3">
            <div className="col-span-5">
              <p className="text-[10.5px] font-semibold leading-[1.5] text-[#092653]">
                Potential customers cannot easily find your business or understand
                what makes it relevant to them.
              </p>
            </div>
            <div className="col-span-7">
              <p className="text-[10.2px] leading-[1.52] text-[#142D4E]/85">
                GenVibe helps businesses build a clearer online presence, connect
                with their target audiences and review their marketing performance
                through practical digital marketing solutions.
              </p>
            </div>
          </div>
        </div>

        {/* Five Large Numbered Service Category Modules */}
        <div className="my-auto py-2">
          <div className="flex items-baseline justify-between mb-2">
            <h3 className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#142D4E]">
              FIVE CORE SERVICE DISCIPLINES
            </h3>
            <span className="text-[9px] font-mono-gv text-[#142D4E]/60">
              01 — 05
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {SERVICE_CATEGORIES_OVERVIEW.map((cat, idx) => {
              const isGreenAccent = idx % 2 === 1;
              return (
                <div
                  key={cat.number}
                  className="group relative bg-white border border-[#092653]/10 px-3.5 py-2.5 flex items-center gap-3.5"
                >
                  {/* Unique miniature geometric graphic identity per category */}
                  <div className="w-11 h-10 shrink-0 flex items-center justify-center bg-[#F7F9F5] border border-[#092653]/8">
                    {idx === 0 && (
                      <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
                        <rect x="4" y="6" width="16" height="16" fill="#092653" />
                        <rect x="16" y="14" width="16" height="16" fill="#62C900" fillOpacity="0.9" />
                      </svg>
                    )}
                    {idx === 1 && (
                      <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
                        <circle cx="16" cy="16" r="10" stroke="#092653" strokeWidth="3" fill="none" />
                        <line x1="23" y1="23" x2="31" y2="31" stroke="#62C900" strokeWidth="3.5" />
                      </svg>
                    )}
                    {idx === 2 && (
                      <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
                        <polygon points="5,28 18,6 31,28" fill="none" stroke="#092653" strokeWidth="2.5" />
                        <circle cx="18" cy="21" r="4.5" fill="#62C900" />
                      </svg>
                    )}
                    {idx === 3 && (
                      <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
                        <path d="M6 28C6 15.85 15.85 6 28 6V16C21.37 16 16 21.37 16 28H6Z" fill="#092653" />
                        <circle cx="25" cy="25" r="5" fill="#8BD93B" />
                      </svg>
                    )}
                    {idx === 4 && (
                      <svg viewBox="0 0 36 36" className="w-6 h-6" aria-hidden="true">
                        <rect x="5" y="20" width="5" height="10" fill="#142D4E" />
                        <rect x="13" y="14" width="5" height="16" fill="#092653" />
                        <rect x="21" y="7" width="5" height="23" fill="#62C900" />
                        <rect x="29" y="17" width="3" height="13" fill="#8BD93B" />
                      </svg>
                    )}
                  </div>

                  <div className="font-mono-gv font-bold text-[22px] leading-none tracking-tight text-[#092653] w-9 shrink-0">
                    <span className={isGreenAccent ? 'text-[#62C900]' : 'text-[#092653]'}>
                      {cat.number}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-[12px] font-bold text-[#092653] tracking-tight">
                        {cat.title}
                      </h4>
                      {onNavigatePage && !isPreview ? (
                        <button
                          type="button"
                          onClick={() => onNavigatePage(cat.pageNumber - 1)}
                          onPointerDown={(e) => e.stopPropagation()}
                          onMouseDown={(e) => e.stopPropagation()}
                          className="text-[8.5px] font-mono-gv font-semibold text-[#142D4E]/70 hover:text-[#62C900] uppercase tracking-wider shrink-0 cursor-pointer"
                        >
                          P. {String(cat.pageNumber).padStart(2, '0')} →
                        </button>
                      ) : (
                        <span className="text-[8.5px] font-mono-gv text-[#142D4E]/60">
                          P. {String(cat.pageNumber).padStart(2, '0')}
                        </span>
                      )}
                    </div>
                    <p className="text-[9.2px] leading-[1.4] text-[#142D4E]/80 mt-0.5">
                      {cat.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scoping Policy Note */}
        <div className="bg-[#092653] text-white px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-[8px] font-bold tracking-[0.2em] uppercase text-[#8BD93B] mb-0.5">
              TAILORED COMMERCIAL SCOPING
            </p>
            <p className="text-[9.5px] leading-[1.45] text-white/90">
              Every business has different marketing requirements. Therefore, our
              services are scoped according to the client&apos;s goals, budget and
              business needs. Not every service is included in every package.
            </p>
          </div>
          <div className="w-9 h-9 shrink-0 border border-[#62C900]/50 flex items-center justify-center font-mono-gv text-[10.5px] font-bold text-[#8BD93B]">
            05
          </div>
        </div>
      </div>
    </PageShell>
  );
};
