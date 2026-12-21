import React, { useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Check,
  Globe,
  Minus,
  Phone,
  ShieldAlert,
  Video,
} from 'lucide-react';
import {
  ADDITIONAL_CONDITIONS,
  ADDITIONAL_VIDEO_CONDITIONS,
  ADDITIONAL_VIDEO_SERVICES,
  ADVERTISING_BULK_ORDERS,
  ADVERTISING_SERVICES,
  ANALYTICS_BULK_ORDERS,
  ANALYTICS_SERVICES,
  BRAND,
  BRANDING_BULK_ORDERS,
  BRANDING_SERVICES,
  COMMERCIAL_POLICIES,
  COUNTRY_SPECIFIC_PRICING,
  EMAIL_AUTOMATION_BULK_ORDERS,
  INTERNATIONAL_MARKET_NOTES,
  INTERNATIONAL_USD_STARTING_RATES,
  OPTIONAL_ADDONS,
  PACKAGE_COMPARISON_ROWS,
  PACKAGE_RECOMMENDATIONS,
  PACKAGES,
  SEO_BULK_ORDERS,
  SEO_SERVICES,
  SERVICE_CATEGORIES_OVERVIEW,
  SOCIAL_MEDIA_BULK_ORDERS,
  SOCIAL_MEDIA_SERVICES,
  SOCIAL_STARTER_PACKAGE,
  VIDEO_FOOTAGE_POLICY,
  VIDEO_LEGAL_NOTICE,
  VIDEO_PRODUCTION_PACKAGES,
  VIDEO_PRODUCTION_TERMS,
  VIDEO_SHOOT_NOTE,
  VIDEO_SHOOT_PAGE_INDEX,
  type BulkOrderRow,
  type PackageData,
  type ServiceRateRow,
  type VideoTermSection,
} from '../../data/catalogue';
import { getRecommendationById } from '../../utils/catalogueNavigation';
import { GenVibeLogo } from '../catalogue/GenVibeBrand';

interface MobileReadViewerProps {
  currentPage: number;
  jumpTarget: { index: number; seq: number } | null;
  selectedRecId: string;
  onSelectRec: (id: string) => void;
  onNavigatePage: (pageIndex: number) => void;
  onActivePageChange: (pageIndex: number) => void;
}

const SectionFrame: React.FC<{
  pageIndex: number;
  surface?: 'white' | 'offwhite' | 'navy';
  setRef: (idx: number, node: HTMLElement | null) => void;
  children: React.ReactNode;
}> = ({ pageIndex, surface = 'white', setRef, children }) => {
  const bg =
    surface === 'navy'
      ? 'bg-[#092653] text-white'
      : surface === 'offwhite'
        ? 'bg-[#F7F9F5] text-[#092653]'
        : 'bg-white text-[#092653]';

  return (
    <section
      ref={(node) => setRef(pageIndex, node)}
      data-read-page={pageIndex}
      className={`w-full px-3.5 sm:px-5 py-6 sm:py-7 border-b border-[#092653]/12 scroll-mt-0 ${bg}`}
    >
      <div className="max-w-[540px] mx-auto w-full min-w-0">{children}</div>
    </section>
  );
};

const Eyebrow: React.FC<{ label: string; pageNumber: number; dark?: boolean }> = ({
  label,
  pageNumber,
  dark = false,
}) => (
  <div className="flex items-center justify-between gap-2 mb-2">
    <span
      className={`text-[10.5px] font-bold tracking-[0.18em] uppercase ${
        dark ? 'text-[#8BD93B]' : 'text-[#62C900]'
      }`}
    >
      {label}
    </span>
    <span
      className={`font-mono-gv text-[10.5px] font-semibold shrink-0 ${
        dark ? 'text-white/60' : 'text-[#142D4E]/55'
      }`}
    >
      P. {String(pageNumber).padStart(2, '0')}
    </span>
  </div>
);

const VideoShootDetailsButton: React.FC<{
  onNavigatePage: (idx: number) => void;
  dark?: boolean;
}> = ({ onNavigatePage, dark = false }) => (
  <button
    type="button"
    onClick={() => onNavigatePage(VIDEO_SHOOT_PAGE_INDEX)}
    className={`mt-3 w-full px-3.5 py-2.5 border inline-flex items-center justify-center gap-2 text-[12.5px] font-semibold transition-colors cursor-pointer ${
      dark
        ? 'bg-white/10 border-[#8BD93B]/45 text-white hover:bg-white/20'
        : 'bg-[#F7F9F5] border-[#62C900]/45 text-[#092653] hover:bg-[#62C900]/10'
    }`}
  >
    <Video className={`w-4 h-4 shrink-0 ${dark ? 'text-[#8BD93B]' : 'text-[#62C900]'}`} />
    <span className="underline underline-offset-2">{VIDEO_SHOOT_NOTE}</span>
  </button>
);

const ServiceList: React.FC<{ rows: ServiceRateRow[]; heading?: string }> = ({
  rows,
  heading,
}) => (
  <div>
    {heading && (
      <h3 className="text-[11px] font-bold tracking-[0.15em] uppercase text-[#092653] mb-2">
        {heading}
      </h3>
    )}
    <div className="bg-white border border-[#092653]/14 divide-y divide-[#092653]/10 overflow-hidden">
      {rows.map((row, idx) => (
        <div
          key={row.service}
          className={`px-3 sm:px-3.5 py-3 flex items-start justify-between gap-2.5 sm:gap-3 ${
            idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/65'
          }`}
        >
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold text-[#092653] leading-snug break-words">
              {row.service}
            </p>
            <p className="text-[10.5px] font-semibold uppercase tracking-wider text-[#4B5E7A] mt-0.5">
              {row.billing}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-mono-gv text-[12.5px] sm:text-[13px] font-bold text-[#092653] whitespace-nowrap">
              LKR {row.lkr}
            </p>
            <p className="font-mono-gv text-[11px] font-medium text-[#142D4E]/75 whitespace-nowrap">
              {row.usd} USD
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const BulkOrderList: React.FC<{
  sectionCode: string;
  sectionTitle: string;
  rows: BulkOrderRow[];
}> = ({ sectionCode, sectionTitle, rows }) => (
  <div className="mt-5">
    <div className="flex items-start justify-between gap-2 mb-2">
      <h3 className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#092653] leading-snug min-w-0 flex-1">
        <span className="font-mono-gv text-[#62C900] mr-1.5">{sectionCode}</span>
        {sectionTitle} · Bulk Order Pricing
      </h3>
      <span className="font-mono-gv text-[10px] font-bold text-[#62C900] shrink-0 whitespace-nowrap pt-0.5">
        {rows.length} BUNDLES
      </span>
    </div>
    <div className="bg-white border border-[#092653]/14 border-t-[3px] border-t-[#62C900] divide-y divide-[#092653]/10 overflow-hidden">
      {rows.map((row, idx) => (
        <div
          key={row.service}
          className={`px-3 sm:px-3.5 py-2.5 flex items-center justify-between gap-2.5 sm:gap-3 ${
            idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/75'
          }`}
        >
          <p className="text-[12.5px] sm:text-[12.8px] font-medium text-[#092653] leading-snug min-w-0 flex-1 break-words">
            {row.service}
          </p>
          <div className="text-right shrink-0">
            <p className="font-mono-gv text-[12.5px] sm:text-[12.8px] font-bold text-[#092653] whitespace-nowrap">
              LKR {row.lkr}
            </p>
            <p className="font-mono-gv text-[11px] font-medium text-[#142D4E]/75 whitespace-nowrap">
              {row.usd}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const PackageCard: React.FC<{
  pkg: PackageData;
  onNavigatePage: (idx: number) => void;
}> = ({ pkg, onNavigatePage }) => {
  const isFeatured = Boolean(pkg.isRecommended);
  return (
    <div>
      <Eyebrow
        label={`PACKAGE ${pkg.number}${isFeatured ? ' · RECOMMENDED CORE' : ''}`}
        pageNumber={pkg.pageNumber}
      />
      <div
        className={`border overflow-hidden ${
          isFeatured
            ? 'bg-[#092653] text-white border-[#62C900] border-2'
            : 'bg-white text-[#092653] border-[#092653]/15'
        }`}
      >
        <div className="p-5">
          {isFeatured && (
            <span className="inline-block bg-[#62C900] text-[#092653] text-[10px] font-extrabold tracking-[0.14em] uppercase px-2.5 py-1 mb-2.5">
              {pkg.recommendedLabel ?? 'RECOMMENDED'}
            </span>
          )}
          <h2
            className={`font-sans-gv font-extrabold text-[23px] leading-[1.1] tracking-tight ${
              isFeatured ? 'text-white' : 'text-[#092653]'
            }`}
          >
            {pkg.name}
          </h2>
          <p
            className={`mt-2 text-[13.5px] leading-relaxed ${
              isFeatured ? 'text-white/85' : 'text-[#142D4E]/85'
            }`}
          >
            <span className="font-semibold">Best for:</span> {pkg.bestFor}
          </p>

          {/* Pricing Block */}
          <div
            className={`mt-4 p-4 border ${
              isFeatured
                ? 'bg-white/8 border-white/15'
                : 'bg-[#F7F9F5] border-[#092653]/10'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span
                className={`font-mono-gv text-[12px] line-through ${
                  isFeatured ? 'text-white/60' : 'text-[#142D4E]/55'
                }`}
              >
                {pkg.originalPriceLkr}
              </span>
              <span className="bg-[#62C900] text-[#092653] text-[10px] font-extrabold tracking-wide px-1.5 py-0.5">
                {pkg.discountPercent} OFF
              </span>
            </div>
            <div className="flex items-baseline gap-2 flex-wrap">
              {pkg.pricePrefix && (
                <span
                  className={`text-[11px] font-bold tracking-[0.15em] uppercase ${
                    isFeatured ? 'text-[#8BD93B]' : 'text-[#142D4E]/75'
                  }`}
                >
                  {pkg.pricePrefix}
                </span>
              )}
              <span
                className={`font-mono-gv text-[28px] font-bold leading-none ${
                  isFeatured ? 'text-[#8BD93B]' : 'text-[#092653]'
                }`}
              >
                {pkg.priceLkr}
              </span>
              <span
                className={`text-[11px] font-bold tracking-[0.12em] uppercase ${
                  isFeatured ? 'text-white/75' : 'text-[#4B5E7A]'
                }`}
              >
                / {pkg.billingCycle}
              </span>
            </div>
          </div>

          {/* Included List */}
          <div className="mt-5">
            <h3
              className={`text-[11px] font-bold tracking-[0.16em] uppercase mb-2.5 ${
                isFeatured ? 'text-[#8BD93B]' : 'text-[#092653]'
              }`}
            >
              {pkg.includedTitle}
            </h3>
            <ul className="space-y-2">
              {pkg.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug">
                  <Check
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isFeatured ? 'text-[#8BD93B]' : 'text-[#62C900]'
                    }`}
                  />
                  <span className={isFeatured ? 'text-white/92' : 'text-[#142D4E]'}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not Included */}
          {pkg.notIncluded && pkg.notIncluded.length > 0 && (
            <div className="mt-5 pt-4 border-t border-[#092653]/12">
              <h3 className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#4B5E7A] mb-2">
                Not Included
              </h3>
              <ul className="space-y-1.5">
                {pkg.notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[12.5px] text-[#4B5E7A]">
                    <Minus className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#4B5E7A]/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {pkg.note && (
            <p
              className={`mt-4 text-[12px] leading-snug border-l-2 pl-3 ${
                isFeatured
                  ? 'border-[#8BD93B] text-white/80'
                  : 'border-[#62C900] text-[#142D4E]/80'
              }`}
            >
              <span className="font-semibold">Note:</span> {pkg.note}
            </p>
          )}
          {pkg.pricingNote && (
            <p className="mt-4 text-[12px] leading-snug border-l-2 border-[#62C900] pl-3 text-[#142D4E]/85">
              {pkg.pricingNote}
            </p>
          )}

          <VideoShootDetailsButton onNavigatePage={onNavigatePage} dark={isFeatured} />
        </div>
        <div
          className={`px-5 py-3 text-[12px] italic border-t ${
            isFeatured
              ? 'bg-white/5 border-white/10 text-white/85'
              : 'bg-[#F7F9F5] border-[#092653]/10 text-[#092653]'
          }`}
        >
          {pkg.positioning}
        </div>
      </div>
    </div>
  );
};

const VideoTermCard: React.FC<{ term: VideoTermSection }> = ({ term }) => (
  <div className="bg-white border border-[#092653]/12 p-4">
    <h3 className="flex items-baseline gap-2.5 text-[14px] font-bold text-[#092653] leading-snug">
      <span className="font-mono-gv text-[12px] font-bold text-[#62C900] shrink-0">
        {term.number}
      </span>
      <span>{term.title}</span>
    </h3>
    {term.body && (
      <p className="mt-2 text-[13px] leading-relaxed text-[#142D4E]/90">{term.body}</p>
    )}
    {term.bullets && (
      <ul className="mt-2 space-y-1.5">
        {term.bullets.map((bullet) => (
          <li key={bullet} className="flex items-start gap-2 text-[12.8px] leading-snug text-[#142D4E]">
            <span className="w-1.5 h-1.5 bg-[#62C900] shrink-0 mt-1.5" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    )}
    {term.table && (
      <div className="mt-3">
        <div className="border border-[#092653]/12 overflow-x-auto">
          <table className="w-full border-collapse text-left table-fixed">
            <thead>
              <tr className="bg-[#092653] text-white text-[10.5px] uppercase tracking-wider">
                <th className="py-2 px-3 w-[56%]">{term.table.headers[0]}</th>
                <th className="py-2 px-3 text-right w-[44%]">{term.table.headers[1]}</th>
              </tr>
            </thead>
            <tbody>
              {term.table.rows.map(([col1, col2], idx) => (
                <tr
                  key={col1}
                  className={`border-t border-[#092653]/10 text-[12px] sm:text-[12.5px] ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]'
                  }`}
                >
                  <td className="py-2 px-3 font-medium text-[#092653] align-top break-words">
                    {col1}
                  </td>
                  <td className="py-2 px-3 text-right font-mono-gv font-semibold text-[#142D4E] align-top break-words">
                    {col2}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {term.table.note && (
          <p className="mt-2 text-[11.5px] leading-snug text-[#4B5E7A]">{term.table.note}</p>
        )}
      </div>
    )}
  </div>
);

/**
 * Native responsive mobile-website Read Mode.
 * Replaces scaled A4 pages with crisp mobile typography, stacked pricing cards,
 * responsive tables, and natural vertical scrolling while keeping every section
 * synced to its catalogue page index.
 */
export const MobileReadViewer: React.FC<MobileReadViewerProps> = ({
  currentPage,
  jumpTarget,
  selectedRecId,
  onSelectRec,
  onNavigatePage,
  onActivePageChange,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const scrollTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initialScrolledRef = useRef<boolean>(false);

  const setSectionRef = (idx: number, node: HTMLElement | null) => {
    sectionRefs.current[idx] = node;
  };

  const scrollToSection = (pageIndex: number, behavior: ScrollBehavior) => {
    const container = scrollRef.current;
    const targetEl = sectionRefs.current[pageIndex];
    if (!container || !targetEl) return;

    isProgrammaticScrollRef.current = true;
    if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);

    const top = Math.max(0, targetEl.offsetTop);
    container.scrollTo({ top, behavior });

    scrollTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
    }, behavior === 'smooth' ? 520 : 160);
  };

  // Land on the active page when entering Read Mode from Book Mode
  useEffect(() => {
    if (initialScrolledRef.current) return;
    initialScrolledRef.current = true;
    if (currentPage > 0) {
      requestAnimationFrame(() => scrollToSection(currentPage, 'auto'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Scroll cleanly on top Prev/Next, Contents, Thumbnails, or in-page links
  useEffect(() => {
    if (!jumpTarget) return;
    const container = scrollRef.current;
    const targetEl = sectionRefs.current[jumpTarget.index];
    if (!container || !targetEl) return;
    const distance = Math.abs(targetEl.offsetTop - container.scrollTop);
    const behavior: ScrollBehavior = distance > container.clientHeight * 2.2 ? 'auto' : 'smooth';
    scrollToSection(jumpTarget.index, behavior);
  }, [jumpTarget]);

  // Sync active page indicator with natural vertical scrolling
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScrollRef.current) return;
        let bestIdx = -1;
        let bestScore = 0;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const visiblePx = entry.intersectionRect.height;
          if (visiblePx > bestScore) {
            const raw = entry.target.getAttribute('data-read-page');
            const parsed = raw !== null ? Number(raw) : -1;
            if (parsed >= 0) {
              bestIdx = parsed;
              bestScore = visiblePx;
            }
          }
        }

        if (bestIdx >= 0) {
          onActivePageChange(bestIdx);
        }
      },
      {
        root: container,
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sectionRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => {
      observer.disconnect();
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, [onActivePageChange]);

  const activeProfile = getRecommendationById(selectedRecId);

  return (
    <div
      ref={scrollRef}
      data-testid="mobile-read-viewer"
      className="relative flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden gv-scroll bg-white"
    >
      {/* Page 01: Hero Cover */}
      <section
        ref={(node) => setSectionRef(0, node)}
        data-read-page={0}
        className="w-full min-h-full bg-white text-[#092653] border-b border-[#092653]/12 flex flex-col justify-between scroll-mt-0"
      >
        {/* Top Meta Strip */}
        <div className="w-full border-b border-[#092653]/10">
          <div className="max-w-[540px] mx-auto px-5 h-10 flex items-center justify-between gap-3">
            <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#092653] whitespace-nowrap">
              {BRAND.catalogueLabel}
            </span>
            <span className="font-mono-gv text-[10px] font-semibold tracking-[0.14em] text-[#142D4E]/65 whitespace-nowrap shrink-0">
              EDITION · 01
            </span>
          </div>
        </div>

        {/* Centered Cover Body */}
        <div className="w-full flex-1 flex flex-col justify-center">
          <div className="max-w-[540px] w-full mx-auto px-4 sm:px-5 py-4 flex flex-col items-center text-center">
            <GenVibeLogo variant="full" className="w-[108px]" />
            <p className="mt-1.5 text-[11px] font-medium tracking-[0.02em] text-[#142D4E]/75 max-w-[300px]">
              {BRAND.tagline}
            </p>

            <div className="mt-4 w-full flex flex-col items-center">
              <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                Official Publication
              </p>
              <h1 className="mt-1.5 font-sans-gv font-extrabold text-[30px] min-[360px]:text-[32px] leading-[1.03] tracking-[-0.03em] text-[#092653] text-balance">
                Digital Marketing
                <br />
                <span className="font-editorial italic font-semibold text-[#62C900]">
                  &amp; Growth
                </span>
              </h1>
              <div className="mt-3 h-[3px] w-14 bg-[#62C900]" />
            </div>

            <p className="mt-3.5 font-editorial text-[16.5px] min-[360px]:text-[17px] leading-[1.32] text-[#092653] max-w-[300px] text-balance">
              Build Your Presence. Expand Your Reach. Grow Your Business.
            </p>
            <p className="mt-2 text-[13px] leading-[1.5] text-[#142D4E]/80 max-w-[310px]">
              Professional marketing support for stronger visibility, meaningful engagement
              and measurable business growth.
            </p>

            <button
              type="button"
              onClick={() => onNavigatePage(1)}
              className="mt-5 w-full max-w-[340px] h-11 px-4 bg-[#092653] text-white text-[11.5px] min-[360px]:text-[12px] font-bold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 hover:bg-[#142D4E] active:scale-[0.99] transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Explore Services &amp; Pricing</span>
              <ArrowRight className="w-4 h-4 text-[#8BD93B] shrink-0" />
            </button>
          </div>
        </div>

        {/* Flush Bottom Markets Band */}
        <div className="w-full bg-[#092653] text-white">
          <div className="max-w-[540px] mx-auto px-4 sm:px-5 py-3.5 flex flex-col items-center text-center gap-1.5">
            <p className="text-[9.5px] font-bold tracking-[0.2em] uppercase text-[#8BD93B]">
              Global Markets Served
            </p>
            <p className="text-[10.5px] min-[360px]:text-[11px] font-semibold tracking-[0.08em] text-white leading-snug">
              {BRAND.marketsLine}
            </p>
            <div className="w-full pt-2 mt-0.5 border-t border-white/15 flex items-center justify-between gap-2 text-[11px] min-[360px]:text-[11.5px]">
              <span className="text-white/85 truncate">{BRAND.website}</span>
              <a
                href="tel:+94715946881"
                className="font-mono-gv font-bold text-[#8BD93B] whitespace-nowrap shrink-0"
              >
                {BRAND.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Page 02: About GenVibe */}
      <SectionFrame pageIndex={1} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="ABOUT GENVIBE DIGITAL MARKETING" pageNumber={2} />
        <h2 className="font-editorial font-semibold text-[27px] leading-[1.12] text-[#092653]">
          Your business deserves to be seen.
        </h2>
        <p className="mt-3 text-[14px] font-medium leading-relaxed text-[#092653]">
          Potential customers cannot easily find your business or understand what makes it
          relevant to them.
        </p>
        <p className="mt-2 text-[13.5px] leading-relaxed text-[#142D4E]/85">
          GenVibe helps businesses build a clearer online presence, connect with their target
          audiences and review their marketing performance through practical digital marketing
          solutions.
        </p>

        <h3 className="mt-6 mb-2.5 text-[11px] font-bold tracking-[0.18em] uppercase text-[#092653]">
          Five Core Service Disciplines
        </h3>
        <div className="space-y-2.5">
          {SERVICE_CATEGORIES_OVERVIEW.map((item) => (
            <button
              key={item.number}
              type="button"
              onClick={() => onNavigatePage(item.pageNumber - 1)}
              className="w-full text-left bg-white border border-[#092653]/12 p-3.5 flex items-start gap-3 active:bg-[#F7F9F5] cursor-pointer"
            >
              <span className="font-mono-gv text-[16px] font-bold text-[#62C900] leading-none mt-0.5 shrink-0">
                {item.number}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#092653]">{item.title}</span>
                  <span className="font-mono-gv text-[10.5px] font-semibold text-[#142D4E]/60 shrink-0">
                    P.{item.pageNumber} →
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] leading-snug text-[#142D4E]/80">
                  {item.summary}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-5 bg-[#092653] text-white p-4">
          <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#8BD93B]">
            Tailored Commercial Scoping
          </p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-white/90">
            Every business has different marketing requirements. Therefore, our services are
            scoped according to the client&apos;s goals, budget and business needs. Not every
            service is included in every package.
          </p>
        </div>
      </SectionFrame>

      {/* Page 03: Social Starter */}
      <SectionFrame pageIndex={2} surface="white" setRef={setSectionRef}>
        <Eyebrow label={SOCIAL_STARTER_PACKAGE.badge} pageNumber={3} />
        <div className="border border-[#092653]/15 bg-white overflow-hidden">
          <div className="p-5">
            <h2 className="font-sans-gv font-extrabold text-[24px] tracking-tight text-[#092653]">
              {SOCIAL_STARTER_PACKAGE.name}
            </h2>
            <p className="mt-2 text-[13.5px] leading-relaxed text-[#142D4E]/85">
              {SOCIAL_STARTER_PACKAGE.description}
            </p>

            <div className="mt-4 bg-[#092653] text-white p-4 flex flex-wrap items-center justify-between gap-2.5">
              <div>
                <p className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#8BD93B]">
                  Monthly Price
                </p>
                <p className="font-mono-gv text-[24px] sm:text-[26px] font-bold leading-none mt-1">
                  {SOCIAL_STARTER_PACKAGE.priceLkr}
                </p>
              </div>
              <span className="bg-[#62C900] text-[#092653] text-[10px] font-extrabold tracking-wider uppercase px-2.5 py-1 shrink-0 whitespace-nowrap">
                {SOCIAL_STARTER_PACKAGE.billingCycle}
              </span>
            </div>

            <div className="mt-5 border border-[#092653]/12 overflow-hidden">
              <div className="bg-[#142D4E] text-white px-3.5 py-2 flex justify-between text-[10.5px] font-bold uppercase tracking-wider">
                <span>Deliverable</span>
                <span>Included</span>
              </div>
              {SOCIAL_STARTER_PACKAGE.deliverables.map((row, idx) => (
                <div
                  key={row.label}
                  className={`px-3.5 py-2.5 flex justify-between text-[13px] border-t border-[#092653]/10 ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]'
                  }`}
                >
                  <span className="font-medium text-[#092653]">{row.label}</span>
                  <span className="font-mono-gv font-bold text-[#092653]">{row.value}</span>
                </div>
              ))}
            </div>

            <h3 className="mt-5 mb-2 text-[11px] font-bold tracking-[0.15em] uppercase text-[#092653]">
              Package Includes
            </h3>
            <ul className="space-y-2">
              {SOCIAL_STARTER_PACKAGE.included.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] text-[#142D4E]">
                  <Check className="w-4 h-4 text-[#62C900] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <h3 className="mt-5 mb-2 text-[11px] font-bold tracking-[0.15em] uppercase text-[#4B5E7A]">
              Not Included
            </h3>
            <ul className="space-y-1.5">
              {SOCIAL_STARTER_PACKAGE.notIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[12.5px] text-[#4B5E7A]">
                  <Minus className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionFrame>

      {/* Pages 04–09: Monthly Packages 01–06 */}
      {PACKAGES.map((pkg, idx) => (
        <SectionFrame
          key={pkg.id}
          pageIndex={idx + 3}
          surface={idx % 2 === 0 ? 'offwhite' : 'white'}
          setRef={setSectionRef}
        >
          <PackageCard pkg={pkg} onNavigatePage={onNavigatePage} />
        </SectionFrame>
      ))}

      {/* Page 10: Package Comparison */}
      <SectionFrame pageIndex={9} surface="white" setRef={setSectionRef}>
        <Eyebrow label="SIDE-BY-SIDE COMPARISON" pageNumber={10} />
        <h2 className="font-sans-gv font-extrabold text-[23px] tracking-tight text-[#092653]">
          Find the Right Package
        </h2>
        <p className="mt-1.5 text-[12.5px] text-[#4B5E7A]">
          Swipe sideways to compare all standard monthly tiers.
        </p>

        <div className="mt-4 border border-[#092653]/15 overflow-x-auto">
          <table className="w-full min-w-[580px] border-collapse text-left">
            <thead>
              <tr className="bg-[#092653] text-white text-[10px] sm:text-[10.5px] uppercase tracking-wider">
                <th className="py-2.5 px-2.5 sm:px-3 sticky left-0 bg-[#092653] z-10 min-w-[114px] sm:min-w-[140px]">
                  Deliverable
                </th>
                <th className="py-2.5 px-2.5 text-center">Presence</th>
                <th className="py-2.5 px-2.5 text-center">Essentials</th>
                <th className="py-2.5 px-2.5 text-center bg-[#62C900] text-[#092653]">
                  Performance
                </th>
                <th className="py-2.5 px-2.5 text-center">Business</th>
                <th className="py-2.5 px-2.5 text-center">Premium</th>
              </tr>
            </thead>
            <tbody>
              {PACKAGE_COMPARISON_ROWS.map((row, idx) => (
                <tr
                  key={row.deliverable}
                  className={`border-t border-[#092653]/10 text-[12px] ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]'
                  }`}
                >
                  <td
                    className={`py-2.5 px-3 font-semibold text-[#092653] sticky left-0 z-10 border-r border-[#092653]/10 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]'
                    }`}
                  >
                    {row.deliverable}
                  </td>
                  <td className="py-2.5 px-2.5 text-center text-[#142D4E]">{row.digitalPresence}</td>
                  <td className="py-2.5 px-2.5 text-center text-[#142D4E]">{row.growthEssentials}</td>
                  <td className="py-2.5 px-2.5 text-center font-semibold text-[#092653] bg-[#62C900]/10">
                    {row.performanceGrowth}
                  </td>
                  <td className="py-2.5 px-2.5 text-center text-[#142D4E]">{row.businessGrowth}</td>
                  <td className="py-2.5 px-2.5 text-center text-[#142D4E]">
                    {row.premiumGrowthPartner}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <VideoShootDetailsButton onNavigatePage={onNavigatePage} />
      </SectionFrame>

      {/* Page 11: International Pricing */}
      <SectionFrame pageIndex={10} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="GLOBAL COMMERCIAL RATES" pageNumber={11} />
        <h2 className="font-editorial font-semibold text-[25px] leading-tight text-[#092653]">
          International Markets
        </h2>

        <h3 className="mt-4 mb-2 text-[11px] font-bold tracking-[0.15em] uppercase text-[#092653]">
          01 · Proposed Monthly USD Starting Rates
        </h3>
        <div className="bg-white border border-[#092653]/14 divide-y divide-[#092653]/10">
          {INTERNATIONAL_USD_STARTING_RATES.map((row) => (
            <div
              key={row.packageName}
              className={`px-3.5 py-2.5 flex items-center justify-between text-[13px] ${
                row.highlight ? 'bg-[#62C900]/12' : 'bg-white'
              }`}
            >
              <span className="font-semibold text-[#092653]">{row.packageName}</span>
              <span className="font-mono-gv font-bold text-[#092653]">
                {row.monthlyUsdStartingPrice}
              </span>
            </div>
          ))}
        </div>

        <h3 className="mt-5 mb-2 text-[11px] font-bold tracking-[0.15em] uppercase text-[#092653]">
          02 · Country-Specific Market Pricing
        </h3>
        <div className="border border-[#092653]/15 overflow-x-auto bg-white">
          <table className="w-full min-w-[460px] border-collapse text-left">
            <thead>
              <tr className="bg-[#092653] text-white text-[10px] sm:text-[10.5px] uppercase tracking-wider">
                <th className="py-2.5 px-2.5 sm:px-3 sticky left-0 bg-[#092653] min-w-[116px] sm:min-w-[140px]">Package</th>
                <th className="py-2.5 px-2.5 text-right">USA</th>
                <th className="py-2.5 px-2.5 text-right">UK</th>
                <th className="py-2.5 px-2.5 text-right">UAE</th>
                <th className="py-2.5 px-2.5 text-right">India</th>
              </tr>
            </thead>
            <tbody>
              {COUNTRY_SPECIFIC_PRICING.map((row) => (
                <tr
                  key={row.packageName}
                  className={`border-t border-[#092653]/10 text-[12px] ${
                    row.highlight ? 'bg-[#62C900]/12' : 'bg-white'
                  }`}
                >
                  <td
                    className={`py-2.5 px-3 font-semibold text-[#092653] sticky left-0 border-r border-[#092653]/10 ${
                      row.highlight ? 'bg-[#EAF7DC]' : 'bg-white'
                    }`}
                  >
                    {row.packageName}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-gv whitespace-nowrap">
                    {row.usaUsd}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-gv whitespace-nowrap">
                    {row.ukGbp}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-gv whitespace-nowrap">
                    {row.uaeAed}
                  </td>
                  <td className="py-2.5 px-2.5 text-right font-mono-gv whitespace-nowrap">
                    {row.indiaUsd}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {INTERNATIONAL_MARKET_NOTES.map((item) => (
            <div key={item.market} className="bg-white border border-[#092653]/12 p-3">
              <p className="text-[11px] font-bold tracking-widest uppercase text-[#62C900]">
                {item.market}
              </p>
              <p className="mt-1 text-[12.5px] leading-snug text-[#142D4E]">{item.note}</p>
            </div>
          ))}
        </div>
      </SectionFrame>

      {/* Page 12: Social Media & Content + Bulk 5.1 */}
      <SectionFrame pageIndex={11} surface="white" setRef={setSectionRef}>
        <Eyebrow label="01 · INDIVIDUAL SERVICES" pageNumber={12} />
        <h2 className="font-sans-gv font-extrabold text-[23px] tracking-tight text-[#092653]">
          Social Media &amp; Content
        </h2>
        <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-[#142D4E]/85">
          Social media management, content planning, creative design, captions, scheduling
          and content production.
        </p>
        <ServiceList rows={SOCIAL_MEDIA_SERVICES} heading="Standing Rate Schedule" />
        <BulkOrderList
          sectionCode="5.1"
          sectionTitle="Social Media & Content"
          rows={SOCIAL_MEDIA_BULK_ORDERS}
        />
      </SectionFrame>

      {/* Page 13: SEO Part I */}
      <SectionFrame pageIndex={12} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="02 · SEO & VISIBILITY (PART I)" pageNumber={13} />
        <h2 className="font-editorial font-semibold text-[25px] leading-tight text-[#092653]">
          SEO &amp; Online Visibility
        </h2>
        <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-[#142D4E]/85">
          Search engine optimisation, local SEO, website visibility and Google Business
          Profile support.
        </p>
        <ServiceList
          rows={SEO_SERVICES.slice(0, 12)}
          heading="Audits, Core SEO & Google Business Profile (01–12)"
        />
      </SectionFrame>

      {/* Page 14: SEO Part II + Bulk 5.2 */}
      <SectionFrame pageIndex={13} surface="white" setRef={setSectionRef}>
        <Eyebrow label="02 · SEO & VISIBILITY (PART II)" pageNumber={14} />
        <h2 className="font-sans-gv font-extrabold text-[21px] tracking-tight text-[#092653]">
          Website Visibility &amp; Organic Growth
        </h2>
        <div className="mt-4">
          <ServiceList rows={SEO_SERVICES.slice(12)} heading="Visibility & Content (13–19)" />
        </div>
        <BulkOrderList
          sectionCode="5.2"
          sectionTitle="SEO & Online Visibility"
          rows={SEO_BULK_ORDERS}
        />
      </SectionFrame>

      {/* Page 15: Digital Advertising + Bulk 5.3 */}
      <SectionFrame pageIndex={14} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="03 · PAID MEDIA & PERFORMANCE" pageNumber={15} />
        <h2 className="font-sans-gv font-extrabold text-[22px] leading-tight tracking-tight text-[#092653]">
          Digital Advertising &amp; Lead Generation
        </h2>
        <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-[#142D4E]/85">
          Paid advertising, campaign management, audience targeting, campaign optimisation
          and lead-generation support.
        </p>
        <ServiceList rows={ADVERTISING_SERVICES} heading="Standing Rate Schedule" />
        <BulkOrderList
          sectionCode="5.3"
          sectionTitle="Digital Advertising & Lead Generation"
          rows={ADVERTISING_BULK_ORDERS}
        />
      </SectionFrame>

      {/* Page 16: Branding & Creative + Bulk 5.4 */}
      <SectionFrame pageIndex={15} surface="white" setRef={setSectionRef}>
        <Eyebrow label="04 · STUDIO PORTFOLIO" pageNumber={16} />
        <h2 className="font-editorial font-semibold text-[27px] leading-tight text-[#092653]">
          Branding <span className="italic text-[#62C900]">&amp;</span> Creative
        </h2>
        <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-[#142D4E]/85">
          Brand development, online branding, visual consistency, marketing content and
          creative design.
        </p>
        <ServiceList rows={BRANDING_SERVICES} heading="Standing Rate Schedule" />
        <BulkOrderList
          sectionCode="5.4"
          sectionTitle="Branding & Creative"
          rows={BRANDING_BULK_ORDERS}
        />
      </SectionFrame>

      {/* Page 17: Analytics & Reporting + Bulk 5.5 */}
      <SectionFrame pageIndex={16} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="05 · MEASUREMENT & ATTRIBUTION" pageNumber={17} />
        <h2 className="font-sans-gv font-extrabold text-[23px] tracking-tight text-[#092653]">
          Analytics &amp; Reporting
        </h2>
        <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-[#142D4E]/85">
          Marketing performance measurement, website analytics, tracking implementation and
          reporting.
        </p>
        <ServiceList rows={ANALYTICS_SERVICES} heading="Standing Rate Schedule" />
        <BulkOrderList
          sectionCode="5.5"
          sectionTitle="Analytics & Reporting"
          rows={ANALYTICS_BULK_ORDERS}
        />
      </SectionFrame>

      {/* Page 18: Optional Add-Ons I */}
      <SectionFrame pageIndex={17} surface="white" setRef={setSectionRef}>
        <Eyebrow label="OPTIONAL ADD-ONS · PART I" pageNumber={18} />
        <h2 className="font-editorial font-semibold text-[25px] leading-tight text-[#092653]">
          Extend Your Marketing Capabilities
        </h2>
        <p className="mt-1.5 mb-4 text-[13px] leading-relaxed text-[#142D4E]/85">
          Modular add-ons designed to scale creative output, search coverage, or advertising
          capacity alongside any monthly package.
        </p>
        <ServiceList rows={OPTIONAL_ADDONS.slice(0, 8)} heading="Add-Ons 01–08" />
      </SectionFrame>

      {/* Page 19: Optional Add-Ons II + Bulk 5.6 */}
      <SectionFrame pageIndex={18} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="OPTIONAL ADD-ONS · PART II" pageNumber={19} />
        <h2 className="font-sans-gv font-extrabold text-[22px] tracking-tight text-[#092653]">
          Email, Strategy &amp; Advisory
        </h2>
        <div className="mt-4">
          <ServiceList rows={OPTIONAL_ADDONS.slice(8)} heading="Add-Ons 09–14" />
        </div>
        <BulkOrderList
          sectionCode="5.6"
          sectionTitle="Email & Marketing Automation"
          rows={EMAIL_AUTOMATION_BULK_ORDERS}
        />
      </SectionFrame>

      {/* Page 20: Video Production Packages & Footage Policy */}
      <SectionFrame pageIndex={19} surface="white" setRef={setSectionRef}>
        <Eyebrow label="VIDEO PRODUCTION" pageNumber={20} />
        <div className="bg-[#092653] text-white p-5">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#8BD93B]">
            Production Catalogue · LKR
          </p>
          <h2 className="mt-1 font-editorial font-semibold text-[25px] leading-tight">
            Video Production Packages
          </h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-white/85">
            Structured video shooting and production tiers designed for social content, brand
            storytelling and commercial requirements.
          </p>
        </div>

        <div className="mt-4 space-y-3">
          {VIDEO_PRODUCTION_PACKAGES.map((pkg) => (
            <div key={pkg.name} className="bg-white border border-[#092653]/15 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[14.5px] font-bold text-[#092653] min-w-0">{pkg.name}</h3>
                <span className="font-mono-gv text-[13px] sm:text-[13.5px] font-bold text-[#092653] bg-[#F7F9F5] border border-[#092653]/12 px-2 py-0.5 whitespace-nowrap shrink-0">
                  {pkg.priceLkr === 'Custom Quote' ? pkg.priceLkr : `LKR ${pkg.priceLkr}`}
                </span>
              </div>
              <p className="mt-1.5 text-[13px] leading-snug text-[#142D4E]/85">
                {pkg.description}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-6 mb-2.5 text-[11px] font-bold tracking-[0.16em] uppercase text-[#092653]">
          Client Footage &amp; Shooting Policy
        </h3>
        <div className="space-y-3">
          <div className="bg-[#F7F9F5] border border-[#092653]/12 border-l-[3px] border-l-[#62C900] p-4">
            <h4 className="text-[13.5px] font-bold text-[#092653]">
              {VIDEO_FOOTAGE_POLICY.clientSupplied.title}
            </h4>
            {VIDEO_FOOTAGE_POLICY.clientSupplied.paragraphs.map((p) => (
              <p key={p} className="mt-1.5 text-[12.8px] leading-relaxed text-[#142D4E]">
                {p}
              </p>
            ))}
          </div>
          <div className="bg-white border border-[#092653]/12 border-l-[3px] border-l-[#092653] p-4">
            <h4 className="text-[13.5px] font-bold text-[#092653]">
              {VIDEO_FOOTAGE_POLICY.genvibeShooting.title}
            </h4>
            {VIDEO_FOOTAGE_POLICY.genvibeShooting.paragraphs.map((p) => (
              <p key={p} className="mt-1.5 text-[12.8px] leading-relaxed text-[#142D4E]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </SectionFrame>

      {/* Page 21: Additional Video Production Services */}
      <SectionFrame pageIndex={20} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="VIDEO PRODUCTION ADD-ONS" pageNumber={21} />
        <h2 className="font-sans-gv font-extrabold text-[22px] tracking-tight text-[#092653]">
          Additional Video Production Services
        </h2>
        <div className="mt-4 bg-white border border-[#092653]/14 divide-y divide-[#092653]/10">
          {ADDITIONAL_VIDEO_SERVICES.map((item, idx) => (
            <div
              key={item.service}
              className={`px-3 sm:px-3.5 py-2.5 flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-0.5 min-[420px]:gap-3 ${
                idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/70'
              }`}
            >
              <span className="text-[12.8px] font-medium text-[#092653] leading-snug min-w-0 break-words">
                {item.service}
              </span>
              <span className="font-mono-gv text-[12px] font-bold text-[#142D4E] min-[420px]:text-right break-words min-[420px]:shrink-0">
                {item.feeLkr}
              </span>
            </div>
          ))}
        </div>

        <h3 className="mt-5 mb-2 text-[11px] font-bold tracking-[0.16em] uppercase text-[#092653]">
          Additional Service Conditions
        </h3>
        <ul className="bg-white border border-[#092653]/12 p-4 space-y-2">
          {ADDITIONAL_VIDEO_CONDITIONS.map((cond, idx) => (
            <li key={cond} className="flex items-start gap-2.5 text-[12.6px] leading-snug text-[#142D4E]">
              <span className="font-mono-gv text-[11px] font-bold text-[#62C900] shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span>{cond}</span>
            </li>
          ))}
        </ul>
      </SectionFrame>

      {/* Page 22: Commercial Terms I */}
      <SectionFrame pageIndex={21} surface="white" setRef={setSectionRef}>
        <Eyebrow label="COMMERCIAL TERMS · PART I" pageNumber={22} />
        <h2 className="font-editorial font-semibold text-[25px] leading-tight text-[#092653]">
          Working With GenVibe
        </h2>
        <div className="mt-4 space-y-2.5">
          {COMMERCIAL_POLICIES.slice(0, 9).map((policy) => (
            <div key={policy.index} className="bg-[#F7F9F5] border border-[#092653]/10 p-3.5">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[#092653]">
                <span className="font-mono-gv text-[#62C900] mr-2">{policy.index}</span>
                {policy.area}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-[#142D4E]">{policy.policy}</p>
            </div>
          ))}
        </div>
      </SectionFrame>

      {/* Page 23: Commercial Terms II */}
      <SectionFrame pageIndex={22} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="COMMERCIAL TERMS · PART II" pageNumber={23} />
        <h2 className="font-sans-gv font-extrabold text-[21px] tracking-tight text-[#092653]">
          Policies &amp; Additional Conditions
        </h2>
        <div className="mt-4 space-y-2.5">
          {COMMERCIAL_POLICIES.slice(9).map((policy) => (
            <div key={policy.index} className="bg-white border border-[#092653]/12 p-3.5">
              <p className="text-[11px] font-bold tracking-wider uppercase text-[#092653]">
                <span className="font-mono-gv text-[#62C900] mr-2">{policy.index}</span>
                {policy.area}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-[#142D4E]">{policy.policy}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-5 mb-2 text-[11px] font-bold tracking-[0.16em] uppercase text-[#092653]">
          Additional Conditions
        </h3>
        <ul className="bg-white border border-[#092653]/12 p-4 space-y-2">
          {ADDITIONAL_CONDITIONS.map((cond) => (
            <li key={cond} className="flex items-start gap-2.5 text-[12.8px] leading-snug text-[#142D4E]">
              <Check className="w-4 h-4 text-[#62C900] shrink-0 mt-0.5" />
              <span>{cond}</span>
            </li>
          ))}
        </ul>
      </SectionFrame>

      {/* Page 24: Video Terms 01–06 */}
      <SectionFrame pageIndex={23} surface="white" setRef={setSectionRef}>
        <Eyebrow label="VIDEO TERMS · PART I (01–06)" pageNumber={24} />
        <h2 className="font-editorial font-semibold text-[24px] leading-tight text-[#092653]">
          Video Production Terms &amp; Conditions
        </h2>
        <div className="mt-4 space-y-3">
          {VIDEO_PRODUCTION_TERMS.slice(0, 6).map((term) => (
            <VideoTermCard key={term.number} term={term} />
          ))}
        </div>
      </SectionFrame>

      {/* Page 25: Video Terms 07–12 */}
      <SectionFrame pageIndex={24} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="VIDEO TERMS · PART II (07–12)" pageNumber={25} />
        <h2 className="font-editorial font-semibold text-[23px] leading-tight text-[#092653]">
          Editing, Delivery &amp; Rights
        </h2>
        <div className="mt-4 space-y-3">
          {VIDEO_PRODUCTION_TERMS.slice(6, 12).map((term) => (
            <VideoTermCard key={term.number} term={term} />
          ))}
        </div>
      </SectionFrame>

      {/* Page 26: Video Terms 13–18 & Legal Notice */}
      <SectionFrame pageIndex={25} surface="white" setRef={setSectionRef}>
        <Eyebrow label="VIDEO TERMS · PART III (13–18)" pageNumber={26} />
        <h2 className="font-editorial font-semibold text-[23px] leading-tight text-[#092653]">
          Safety, Liability &amp; Governing Law
        </h2>
        <div className="mt-4 space-y-3">
          {VIDEO_PRODUCTION_TERMS.slice(12).map((term) => (
            <VideoTermCard key={term.number} term={term} />
          ))}
        </div>

        <div className="mt-5 bg-[#092653] text-white p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#8BD93B] shrink-0 mt-0.5" />
          <div>
            <p className="text-[10.5px] font-bold tracking-[0.18em] uppercase text-[#8BD93B]">
              Legal Notice
            </p>
            <p className="mt-1 text-[12.5px] leading-relaxed text-white/90">
              {VIDEO_LEGAL_NOTICE}
            </p>
          </div>
        </div>
      </SectionFrame>

      {/* Page 27: Interactive Recommendation Guide */}
      <SectionFrame pageIndex={26} surface="offwhite" setRef={setSectionRef}>
        <Eyebrow label="INTERACTIVE ADVISORY GUIDE" pageNumber={27} />
        <h2 className="font-editorial font-semibold text-[25px] leading-tight text-[#092653]">
          Which Package Is Right For You?
        </h2>
        <p className="mt-1.5 text-[13px] text-[#142D4E]/85">
          Tap your primary goal to see our recommended package.
        </p>

        <div className="mt-4 space-y-2.5">
          {PACKAGE_RECOMMENDATIONS.map((profile) => {
            const isActive = profile.id === activeProfile.id;
            return (
              <button
                key={profile.id}
                type="button"
                onClick={() => onSelectRec(profile.id)}
                className={`w-full text-left p-3.5 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#092653] text-white border-[#092653]'
                    : 'bg-white text-[#092653] border-[#092653]/14'
                }`}
              >
                <p
                  className={`text-[13.5px] font-semibold leading-snug ${
                    isActive ? 'text-white' : 'text-[#092653]'
                  }`}
                >
                  &ldquo;{profile.requirement}&rdquo;
                </p>
                <p
                  className={`text-[11px] font-bold tracking-wider uppercase mt-1.5 ${
                    isActive ? 'text-[#8BD93B]' : 'text-[#62C900]'
                  }`}
                >
                  Recommended · {profile.packageName}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-5 bg-white border-2 border-[#62C900] p-4">
          <p className="text-[10px] font-bold tracking-[0.18em] uppercase text-[#62C900]">
            Recommended Solution
          </p>
          <h3 className="mt-1 font-sans-gv font-extrabold text-[21px] text-[#092653]">
            {activeProfile.packageName}
          </h3>
          <p className="mt-1 text-[13px] text-[#142D4E]/85">{activeProfile.salesPositioning}</p>
          <div className="mt-3 flex items-center gap-2 flex-wrap">
            <span className="font-mono-gv text-[12px] line-through text-[#142D4E]/55">
              {activeProfile.originalPriceLkr}
            </span>
            <span className="bg-[#62C900] text-[#092653] text-[10px] font-extrabold px-1.5 py-0.5">
              {activeProfile.discountPercent} OFF
            </span>
            <span className="font-mono-gv text-[15px] font-bold text-[#092653]">
              {activeProfile.priceLkr}
            </span>
          </div>
          <VideoShootDetailsButton onNavigatePage={onNavigatePage} />
          <button
            type="button"
            onClick={() => onNavigatePage(activeProfile.pageNumber - 1)}
            className="mt-2.5 w-full h-10 bg-[#092653] text-white text-[12px] font-bold tracking-[0.12em] uppercase inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>View Full Package (P.{String(activeProfile.pageNumber).padStart(2, '0')})</span>
            <ArrowRight className="w-4 h-4 text-[#8BD93B]" />
          </button>
        </div>
      </SectionFrame>

      {/* Page 28: Back Cover & Contact */}
      <SectionFrame pageIndex={27} surface="navy" setRef={setSectionRef}>
        <div className="py-4 text-center flex flex-col items-center">
          <div className="bg-white p-3 mb-5">
            <GenVibeLogo variant="full" className="w-[156px]" />
          </div>
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
            {BRAND.brandLine}
          </p>
          <h2 className="mt-2 font-editorial font-semibold text-[28px] leading-tight text-white">
            Let&apos;s grow your business together.
          </h2>
          <p className="mt-3 text-[13.5px] leading-relaxed text-white/80 max-w-[320px]">
            {BRAND.tagline} Reach out to request a custom proposal for Sri Lanka or
            international markets.
          </p>

          <div className="mt-6 w-full space-y-2.5">
            <a
              href="tel:+94715946881"
              className="w-full h-12 bg-[#62C900] text-[#092653] text-[14px] font-extrabold inline-flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4" />
              <span>{BRAND.phone}</span>
            </a>
            <a
              href="https://www.genvibesolutions.com"
              target="_blank"
              rel="noreferrer"
              className="w-full h-11 border border-white/25 text-white text-[13px] font-semibold inline-flex items-center justify-center gap-2"
            >
              <Globe className="w-4 h-4 text-[#8BD93B]" />
              <span>{BRAND.website}</span>
            </a>
          </div>

          <p className="mt-6 text-[10.5px] sm:text-[11px] font-semibold tracking-[0.12em] uppercase text-white/65 leading-relaxed">
            {BRAND.marketsLine}
          </p>

          <button
            type="button"
            onClick={() => onNavigatePage(0)}
            className="mt-6 px-4 py-2 border border-white/20 text-white/90 text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5 text-[#8BD93B]" />
            <span>Back to Top</span>
          </button>
        </div>
      </SectionFrame>
    </div>
  );
};
