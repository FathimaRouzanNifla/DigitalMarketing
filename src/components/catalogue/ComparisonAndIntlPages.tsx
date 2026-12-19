import React from 'react';
import {
  COUNTRY_SPECIFIC_PRICING,
  INTERNATIONAL_MARKET_NOTES,
  INTERNATIONAL_USD_STARTING_RATES,
  PACKAGE_COMPARISON_ROWS,
  PACKAGES,
  VIDEO_SHOOT_NOTE,
} from '../../data/catalogue';
import { PageShell } from './PageShell';

/**
 * Page 09 — FIND THE RIGHT PACKAGE
 * Compares the five standard monthly packages cleanly with green indicators,
 * Performance Growth highlighted, Enterprise explained separately.
 */
export const ComparisonPage: React.FC = () => {
  return (
    <PageShell pageNumber={10} sectionLabel="10 · Package Comparison" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="flex items-end justify-between border-b border-[#092653]/12 pb-2.5">
            <div>
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                SIDE-BY-SIDE SPECIFICATION
              </p>
              <h2 className="mt-0.5 font-editorial font-semibold text-[23px] leading-tight text-[#092653]">
                FIND THE RIGHT PACKAGE
              </h2>
            </div>
            <span className="text-[8px] font-mono-gv uppercase tracking-wider text-[#142D4E]/70">
              STANDARD MONTHLY TIERS
            </span>
          </div>

          {/* 5-Package Comparison Table */}
          <div className="mt-2.5 border border-[#092653]/15 overflow-hidden">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#092653] text-white">
                  <th className="py-2 px-2.5 text-[8px] font-bold tracking-[0.12em] uppercase w-[24%]">
                    Deliverable
                  </th>
                  <th className="py-2 px-1 text-[7.5px] font-bold tracking-[0.05em] uppercase text-center w-[14%]">
                    Digital Presence
                  </th>
                  <th className="py-2 px-1 text-[7.5px] font-bold tracking-[0.05em] uppercase text-center w-[15%]">
                    Growth Essentials
                  </th>
                  <th className="py-2 px-1 text-[7.5px] font-extrabold tracking-[0.05em] uppercase text-center bg-[#62C900] text-[#092653] w-[17%]">
                    Performance Growth
                  </th>
                  <th className="py-2 px-1 text-[7.5px] font-bold tracking-[0.05em] uppercase text-center w-[15%]">
                    Business Growth
                  </th>
                  <th className="py-2 px-1 text-[7.5px] font-bold tracking-[0.05em] uppercase text-center w-[15%]">
                    Premium Partner
                  </th>
                </tr>
              </thead>
              <tbody>
                {PACKAGE_COMPARISON_ROWS.map((row, idx) => {
                  const isPriceRow = idx === 0;
                  const rowBg = idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/80';

                  const renderCell = (value: string, isFeatured = false, pkgIndex?: number) => {
                    const isEmpty = value === '–';
                    if (isPriceRow && typeof pkgIndex === 'number') {
                      const pkg = PACKAGES[pkgIndex];
                      return (
                        <div className="flex flex-col items-center gap-[1.5px] leading-tight py-1">
                          <span className="font-mono-gv text-[7px] text-[#4B5E7A] line-through">
                            {pkg.originalPriceLkr.replace('LKR ', '')}
                          </span>
                          <span className="bg-[#62C900]/20 text-[#092653] px-1 py-[1px] font-extrabold text-[6.3px] tracking-[0.04em] uppercase whitespace-nowrap">
                            {pkg.discountPercent} OFF
                          </span>
                          <span className="font-mono-gv font-bold text-[9.4px] text-[#092653]">
                            {value}
                          </span>
                        </div>
                      );
                    }
                    if (isEmpty) {
                      return (
                        <span className="font-mono-gv text-[9.5px] text-[#94A3B8]">
                          –
                        </span>
                      );
                    }
                    return (
                      <span
                        className={`text-[7.8px] leading-tight inline-block ${
                          isFeatured
                            ? 'font-bold text-[#092653]'
                            : 'font-medium text-[#142D4E]'
                        }`}
                      >
                        {value}
                      </span>
                    );
                  };

                  return (
                    <tr
                      key={row.deliverable}
                      className={`${rowBg} border-t border-[#092653]/8`}
                    >
                      <td className="py-[4px] px-2.5 text-[8px] font-semibold text-[#092653]">
                        {row.deliverable}
                      </td>
                      <td className="py-[4px] px-1 text-center">
                        {renderCell(row.digitalPresence, false, 0)}
                      </td>
                      <td className="py-[4px] px-1 text-center">
                        {renderCell(row.growthEssentials, false, 1)}
                      </td>
                      <td className="py-[4px] px-1 text-center bg-[#62C900]/12 border-x border-[#62C900]/30">
                        {renderCell(row.performanceGrowth, true, 2)}
                      </td>
                      <td className="py-[4px] px-1 text-center">
                        {renderCell(row.businessGrowth, false, 3)}
                      </td>
                      <td className="py-[4px] px-1 text-center">
                        {renderCell(row.premiumGrowthPartner, false, 4)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Separate Enterprise Explanation + Disclaimer */}
        <div className="mt-2 space-y-1.5">
          <div className="bg-[#092653] text-white px-4 py-2.5 flex items-center justify-between gap-4">
            <div>
              <p className="text-[8px] font-bold tracking-[0.18em] uppercase text-[#8BD93B]">
                ENTERPRISE / CUSTOM GROWTH — BESPOKE SOLUTION
              </p>
              <p className="text-[8.8px] leading-[1.38] text-white/90 mt-0.5">
                Designed separately for multi-location, multi-brand, or international
                organisations requiring dedicated account teams, CRM integration, and
                custom SLAs.
              </p>
            </div>
            <div className="text-right shrink-0">
              <div className="flex items-center justify-end gap-1.5">
                <span className="font-mono-gv text-[8px] text-white/60 line-through">
                  {PACKAGES[5].originalPriceLkr}
                </span>
                <span className="bg-[#62C900] text-[#092653] px-1 py-0.5 text-[6.8px] font-extrabold uppercase">
                  {PACKAGES[5].discountPercent} OFF
                </span>
              </div>
              <span className="font-mono-gv font-bold text-[12px] text-[#8BD93B] block whitespace-nowrap mt-0.5">
                From {PACKAGES[5].priceLkr}
              </span>
              <span className="text-[7.5px] uppercase tracking-widest text-white/65">
                Consultation Scoped
              </span>
            </div>
          </div>

          <p className="text-[8px] leading-[1.35] text-[#4B5E7A] border-t border-[#092653]/10 pt-1.5">
            <strong className="text-[#092653]">Social Starter (Page 03): LKR 29,900 / month</strong> (1 platform, 6 posts). <strong className="text-[#092653]">{VIDEO_SHOOT_NOTE}.</strong> All prices are in LKR. Deliverables are monthly quantities. The table
            represents proposed package limits and must be confirmed in the final
            client agreement.
          </p>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 11 — INTERNATIONAL MARKETS
 * Displays proposed USD starting rates and country-specific pricing as
 * strictly separate tables, plus all 4 regional pricing notes.
 */
export const InternationalPage: React.FC = () => {
  return (
    <PageShell pageNumber={11} sectionLabel="11 · International Markets" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        {/* Header */}
        <div className="border-b border-[#092653]/12 pb-3">
          <p className="text-[9px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
            GLOBAL COMMERCIAL RATES
          </p>
          <h2 className="mt-1 font-editorial font-semibold text-[24px] leading-[1.08] text-[#092653]">
            PROFESSIONAL MARKETING. ACROSS MARKETS.
          </h2>
        </div>

        {/* Presentation 1: Monthly USD Starting Rates */}
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
              01 · Proposed Monthly USD Starting Rates
            </h3>
            <span className="text-[8px] font-mono-gv text-[#142D4E]/65 uppercase">
              GLOBAL BASELINE (USD)
            </span>
          </div>

          <div className="bg-white border border-[#092653]/15 overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#092653] text-white">
                  <th className="py-2 px-3.5 text-[8.5px] font-bold tracking-[0.14em] uppercase text-left">
                    Package
                  </th>
                  <th className="py-2 px-3.5 text-[8.5px] font-bold tracking-[0.14em] uppercase text-right">
                    Monthly USD Starting Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {INTERNATIONAL_USD_STARTING_RATES.map((row, idx) => (
                  <tr
                    key={row.packageName}
                    className={`border-t border-[#092653]/8 ${
                      row.highlight
                        ? 'bg-[#62C900]/10'
                        : idx % 2 === 0
                        ? 'bg-white'
                        : 'bg-[#F7F9F5]/70'
                    }`}
                  >
                    <td className="py-1.5 px-3.5 text-[9.5px] font-semibold text-[#092653]">
                      {row.packageName}
                      {row.highlight && (
                        <span className="ml-2 text-[7.5px] font-bold uppercase tracking-wider text-[#62C900]">
                          Core
                        </span>
                      )}
                    </td>
                    <td className="py-1.5 px-3.5 text-right font-mono-gv font-bold text-[10px] text-[#092653]">
                      {row.monthlyUsdStartingPrice}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Presentation 2: Separate Country-Specific Pricing Table */}
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1.5">
            <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
              02 · Country-Specific Market Pricing
            </h3>
            <span className="text-[8px] font-mono-gv text-[#62C900] font-semibold uppercase">
              USA · UK · UAE · INDIA
            </span>
          </div>

          <div className="bg-white border border-[#092653]/15 overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#142D4E] text-white">
                  <th className="py-2 px-3 text-[8px] font-bold tracking-[0.12em] uppercase text-left">
                    Package
                  </th>
                  <th className="py-2 px-2 text-[8px] font-bold tracking-[0.1em] uppercase text-right">
                    USA (USD)
                  </th>
                  <th className="py-2 px-2 text-[8px] font-bold tracking-[0.1em] uppercase text-right">
                    UK (GBP)
                  </th>
                  <th className="py-2 px-2 text-[8px] font-bold tracking-[0.1em] uppercase text-right">
                    UAE (AED)
                  </th>
                  <th className="py-2 px-3 text-[8px] font-bold tracking-[0.1em] uppercase text-right">
                    India (USD)
                  </th>
                </tr>
              </thead>
              <tbody>
                {COUNTRY_SPECIFIC_PRICING.map((row, idx) => (
                  <tr
                    key={row.packageName}
                    className={`border-t border-[#092653]/8 ${
                      row.highlight
                        ? 'bg-[#62C900]/10'
                        : idx % 2 === 0
                        ? 'bg-white'
                        : 'bg-[#F7F9F5]/70'
                    }`}
                  >
                    <td className="py-1.5 px-3 text-[9px] font-semibold text-[#092653]">
                      {row.packageName}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono-gv font-semibold text-[9.2px] text-[#092653]">
                      {row.usaUsd}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono-gv font-semibold text-[9.2px] text-[#092653]">
                      {row.ukGbp}
                    </td>
                    <td className="py-1.5 px-2 text-right font-mono-gv font-semibold text-[9.2px] text-[#092653]">
                      {row.uaeAed}
                    </td>
                    <td className="py-1.5 px-3 text-right font-mono-gv font-semibold text-[9.2px] text-[#092653]">
                      {row.indiaUsd}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regional Notes Grid */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          {INTERNATIONAL_MARKET_NOTES.map((item) => (
            <div
              key={item.market}
              className="bg-white border border-[#092653]/10 px-3 py-2"
            >
              <p className="text-[8.5px] font-extrabold tracking-[0.18em] uppercase text-[#62C900]">
                {item.market}
              </p>
              <p className="text-[8.5px] leading-[1.38] text-[#142D4E] mt-0.5">
                {item.note}
              </p>
            </div>
          ))}
        </div>

        {/* Footer Disclaimer */}
        <p className="mt-2 text-[8.3px] leading-[1.4] text-[#4B5E7A] border-t border-[#092653]/10 pt-2">
          These are proposed commercial rates, not fixed currency conversions.
          Final quotations depend on the client&apos;s requirements and service scope.
        </p>
      </div>
    </PageShell>
  );
};
