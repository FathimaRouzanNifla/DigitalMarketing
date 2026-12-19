import React from 'react';
import { Film, ShieldAlert, Video } from 'lucide-react';
import {
  ADDITIONAL_VIDEO_CONDITIONS,
  ADDITIONAL_VIDEO_SERVICES,
  VIDEO_FOOTAGE_POLICY,
  VIDEO_LEGAL_NOTICE,
  VIDEO_PRODUCTION_PACKAGES,
  VIDEO_PRODUCTION_TERMS,
  type VideoTermSection,
} from '../../data/catalogue';
import { PageShell } from './PageShell';

const TermClauseBlock: React.FC<{ term: VideoTermSection; compact?: boolean }> = ({
  term,
  compact = false,
}) => {
  return (
    <div className={compact ? 'py-[6.5px] border-b border-[#092653]/10 last:border-b-0' : 'py-2.5 border-b border-[#092653]/10 last:border-b-0'}>
      <div className="flex items-baseline gap-2.5">
        <span className="font-mono-gv text-[9.5px] font-bold text-[#62C900] shrink-0">
          {term.number}.
        </span>
        <h3 className="text-[9.8px] font-bold text-[#092653] leading-snug">
          {term.title}
        </h3>
      </div>

      <div className="pl-6 mt-1 space-y-1">
        {term.body && (
          <p className="text-[8.4px] leading-[1.45] text-[#142D4E]">
            {term.body}
          </p>
        )}

        {term.bullets && (
          <ul className="space-y-0.5">
            {term.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2 text-[8.2px] leading-[1.4] text-[#142D4E]"
              >
                <span className="w-1 h-1 bg-[#62C900] mt-[5px] shrink-0" />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}

        {term.table && (
          <div className="pt-1 space-y-1">
            <div className="border border-[#092653]/15 overflow-hidden bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#092653] text-white">
                    <th className="py-1 px-2.5 text-[7.3px] font-bold tracking-[0.12em] uppercase text-left">
                      {term.table.headers[0]}
                    </th>
                    <th className="py-1 px-2.5 text-[7.3px] font-bold tracking-[0.12em] uppercase text-right whitespace-nowrap">
                      {term.table.headers[1]}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {term.table.rows.map(([col1, col2], idx) => (
                    <tr
                      key={col1}
                      className={`border-t border-[#092653]/8 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/80'
                      }`}
                    >
                      <td className="py-1 px-2.5 text-[8px] font-medium text-[#092653]">
                        {col1}
                      </td>
                      <td className="py-1 px-2.5 text-[8px] font-mono-gv font-semibold text-[#142D4E] text-right whitespace-nowrap">
                        {col2}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {term.table.note && (
              <p className="text-[7.8px] leading-[1.38] text-[#4B5E7A]">
                {term.table.note}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Page 20 — VIDEO PRODUCTION PACKAGES & CLIENT FOOTAGE POLICY
 */
export const VideoProductionPackagesPage: React.FC = () => {
  return (
    <PageShell pageNumber={20} sectionLabel="20 · Video Production" surface="white">
      <div className="h-full flex flex-col justify-between">
        {/* Header */}
        <div>
          <div className="bg-[#092653] text-white p-5 flex items-start justify-between gap-4 relative overflow-hidden">
            <svg
              viewBox="0 0 140 100"
              className="absolute right-0 bottom-0 h-full w-[140px] pointer-events-none"
              aria-hidden="true"
            >
              <rect x="20" y="18" width="96" height="64" stroke="#62C900" strokeOpacity="0.3" strokeWidth="1.5" fill="none" />
              <polygon points="56,36 56,64 82,50" fill="#62C900" fillOpacity="0.85" />
            </svg>

            <div className="relative z-10 max-w-[360px]">
              <div className="flex items-center gap-2">
                <Film className="w-3.5 h-3.5 text-[#8BD93B]" />
                <span className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
                  PRODUCTION CATALOGUE · LKR
                </span>
              </div>
              <h2 className="mt-1.5 font-editorial font-semibold text-[25px] leading-[1.06] text-white">
                Video Production Packages
              </h2>
              <p className="mt-1.5 text-[9.5px] leading-[1.45] text-white/85">
                Structured video shooting and production tiers designed for social
                content, brand storytelling and commercial requirements.
              </p>
            </div>
          </div>

          {/* Video Production Packages Table */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[9.2px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                Video Production Packages
              </h3>
              <span className="font-mono-gv text-[8px] font-semibold text-[#62C900]">
                04 TIERS · LKR
              </span>
            </div>

            <div className="border border-[#092653]/15 overflow-hidden bg-white">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#092653] text-white">
                    <th className="py-2 px-3 text-[7.8px] font-bold tracking-[0.12em] uppercase text-left w-[30%]">
                      Package
                    </th>
                    <th className="py-2 px-2.5 text-[7.8px] font-bold tracking-[0.12em] uppercase text-left w-[48%]">
                      Description
                    </th>
                    <th className="py-2 px-3 text-[7.8px] font-bold tracking-[0.12em] uppercase text-right w-[22%] whitespace-nowrap">
                      Price (LKR)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {VIDEO_PRODUCTION_PACKAGES.map((pkg, idx) => (
                    <tr
                      key={pkg.name}
                      className={`border-t border-[#092653]/8 ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/80'
                      }`}
                    >
                      <td className="py-2.5 px-3 text-[9.4px] font-bold text-[#092653] align-top">
                        {pkg.name}
                      </td>
                      <td className="py-2.5 px-2.5 text-[8.8px] leading-[1.42] text-[#142D4E] align-top">
                        {pkg.description}
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono-gv font-bold text-[9.5px] text-[#092653] align-top whitespace-nowrap">
                        {pkg.priceLkr}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Client Footage and Shooting Policy */}
        <div className="my-auto pt-4">
          <div className="flex items-center justify-between border-b border-[#092653]/15 pb-1.5 mb-2.5">
            <div className="flex items-center gap-2">
              <Video className="w-3.5 h-3.5 text-[#62C900]" strokeWidth={2.25} />
              <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                Client Footage &amp; Shooting Policy
              </h3>
            </div>
            <span className="text-[7.8px] font-mono-gv text-[#4B5E7A] uppercase">
              POLICY NOTICE
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <div className="bg-[#F7F9F5] border border-[#092653]/10 border-l-[3px] border-l-[#62C900] px-4 py-3">
              <h4 className="text-[10px] font-bold text-[#092653]">
                {VIDEO_FOOTAGE_POLICY.clientSupplied.title}
              </h4>
              <div className="mt-1.5 space-y-1.5">
                {VIDEO_FOOTAGE_POLICY.clientSupplied.paragraphs.map((p) => (
                  <p key={p} className="text-[8.9px] leading-[1.48] text-[#142D4E]">
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#092653]/12 border-l-[3px] border-l-[#092653] px-4 py-3">
              <h4 className="text-[10px] font-bold text-[#092653]">
                {VIDEO_FOOTAGE_POLICY.genvibeShooting.title}
              </h4>
              <div className="mt-1.5 space-y-1.5">
                {VIDEO_FOOTAGE_POLICY.genvibeShooting.paragraphs.map((p) => (
                  <p key={p} className="text-[8.9px] leading-[1.48] text-[#142D4E]">
                    {p}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#F7F9F5] border border-[#092653]/12 px-4 py-2.5 flex items-center justify-between text-[8.3px] text-[#4B5E7A]">
          <span>Continued on facing page: Additional Video Production Services &amp; Conditions.</span>
          <span className="font-mono-gv font-bold text-[#62C900] shrink-0">CONT. PAGE 21 →</span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 21 — ADDITIONAL VIDEO PRODUCTION SERVICES & CONDITIONS
 */
export const AdditionalVideoServicesPage: React.FC = () => {
  return (
    <PageShell pageNumber={21} sectionLabel="21 · Additional Video Services" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="flex items-end justify-between border-b border-[#092653]/15 pb-3">
            <div>
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                VIDEO PRODUCTION ADD-ONS
              </p>
              <h2 className="mt-1 font-sans-gv font-extrabold text-[21px] leading-tight tracking-tight text-[#092653]">
                Additional Video Production Services
              </h2>
            </div>
            <span className="font-mono-gv text-[8px] font-bold text-[#142D4E]/75 whitespace-nowrap shrink-0">
              13 SERVICES · LKR
            </span>
          </div>

          <div className="mt-3 border border-[#092653]/15 overflow-hidden bg-white">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-[#092653] text-white">
                  <th className="py-2 px-3 text-[7.8px] font-bold tracking-[0.12em] uppercase text-left w-[58%]">
                    Additional Services
                  </th>
                  <th className="py-2 px-3 text-[7.8px] font-bold tracking-[0.12em] uppercase text-right w-[42%] whitespace-nowrap">
                    Recommended Fee (LKR)
                  </th>
                </tr>
              </thead>
              <tbody>
                {ADDITIONAL_VIDEO_SERVICES.map((row, idx) => (
                  <tr
                    key={row.service}
                    className={`border-t border-[#092653]/8 ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-[#F7F9F5]/80'
                    }`}
                  >
                    <td className="py-1.5 px-3 text-[8.8px] font-medium text-[#092653]">
                      {row.service}
                    </td>
                    <td className="py-1.5 px-3 text-right font-mono-gv font-semibold text-[8.6px] text-[#092653] whitespace-nowrap">
                      {row.feeLkr}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Additional Service Conditions */}
        <div className="my-auto pt-3">
          <div className="bg-white border border-[#092653]/12 p-4">
            <div className="flex items-center justify-between pb-2 border-b border-[#092653]/10">
              <h3 className="text-[9.5px] font-bold tracking-[0.18em] uppercase text-[#092653]">
                Additional Service Conditions
              </h3>
              <span className="font-mono-gv text-[8px] font-bold text-[#62C900]">
                07 CONDITIONS
              </span>
            </div>

            <ul className="mt-2.5 space-y-1.5">
              {ADDITIONAL_VIDEO_CONDITIONS.map((item, idx) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[8.6px] leading-[1.42] text-[#142D4E]"
                >
                  <span className="font-mono-gv text-[8px] font-bold text-[#62C900] mt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-[#092653] text-white px-4 py-2.5 flex items-center justify-between text-[8.5px]">
          <span className="text-white/90">
            Video Production Terms &amp; Conditions (01–18) begin on Page 24.
          </span>
          <span className="font-mono-gv font-bold text-[#8BD93B] shrink-0">
            TERMS P. 24–26 →
          </span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 24 — VIDEO PRODUCTION TERMS & CONDITIONS (01–06)
 */
export const VideoTermsPartOnePage: React.FC = () => {
  const terms = VIDEO_PRODUCTION_TERMS.slice(0, 6);
  return (
    <PageShell pageNumber={24} sectionLabel="24 · Video Terms (I)" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="border-b-2 border-[#092653] pb-2.5 flex items-end justify-between gap-3">
            <div>
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                VIDEO PRODUCTION · PART I
              </p>
              <h2 className="mt-0.5 font-editorial font-semibold text-[23px] leading-tight text-[#092653]">
                Terms &amp; Conditions
              </h2>
            </div>
            <span className="font-mono-gv text-[8px] font-bold text-[#142D4E]/75 whitespace-nowrap shrink-0">
              01–06 OF 18
            </span>
          </div>

          <div className="mt-2">
            {terms.map((term) => (
              <TermClauseBlock key={term.number} term={term} compact />
            ))}
          </div>
        </div>

        <div className="bg-[#F7F9F5] border border-[#092653]/10 px-3.5 py-2 flex items-center justify-between text-[8px] text-[#4B5E7A]">
          <span>Continued on Page 25: Editing, Delivery Timelines, Copyright &amp; Data Protection.</span>
          <span className="font-mono-gv font-bold text-[#62C900] shrink-0">01–06 / 18</span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 25 — VIDEO PRODUCTION TERMS & CONDITIONS (07–12)
 */
export const VideoTermsPartTwoPage: React.FC = () => {
  const terms = VIDEO_PRODUCTION_TERMS.slice(6, 12);
  return (
    <PageShell pageNumber={25} sectionLabel="25 · Video Terms (II)" surface="offwhite">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="border-b-2 border-[#092653] pb-2.5 flex items-end justify-between gap-3">
            <div>
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                VIDEO PRODUCTION · PART II
              </p>
              <h2 className="mt-0.5 font-editorial font-semibold text-[23px] leading-tight text-[#092653]">
                Terms &amp; Conditions
              </h2>
            </div>
            <span className="font-mono-gv text-[8px] font-bold text-[#142D4E]/75 whitespace-nowrap shrink-0">
              07–12 OF 18
            </span>
          </div>

          <div className="mt-2 bg-white border border-[#092653]/10 px-3.5">
            {terms.map((term) => (
              <TermClauseBlock key={term.number} term={term} compact />
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#092653]/10 px-3.5 py-2 flex items-center justify-between text-[8px] text-[#4B5E7A]">
          <span>Continued on Page 26: Safety, Liability, Governing Law &amp; Legal Notice.</span>
          <span className="font-mono-gv font-bold text-[#62C900] shrink-0">07–12 / 18</span>
        </div>
      </div>
    </PageShell>
  );
};

/**
 * Page 26 — VIDEO PRODUCTION TERMS & CONDITIONS (13–18) & LEGAL NOTICE
 */
export const VideoTermsPartThreePage: React.FC = () => {
  const terms = VIDEO_PRODUCTION_TERMS.slice(12);
  return (
    <PageShell pageNumber={26} sectionLabel="26 · Video Terms (III)" surface="white">
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="border-b-2 border-[#092653] pb-2.5 flex items-end justify-between gap-3">
            <div>
              <p className="text-[8.5px] font-bold tracking-[0.22em] uppercase text-[#62C900]">
                VIDEO PRODUCTION · PART III
              </p>
              <h2 className="mt-0.5 font-editorial font-semibold text-[23px] leading-tight text-[#092653]">
                Terms &amp; Conditions
              </h2>
            </div>
            <span className="font-mono-gv text-[8px] font-bold text-[#142D4E]/75 whitespace-nowrap shrink-0">
              13–18 OF 18
            </span>
          </div>

          <div className="mt-2">
            {terms.map((term) => (
              <TermClauseBlock key={term.number} term={term} />
            ))}
          </div>
        </div>

        <div className="bg-[#092653] text-white px-4 py-3.5 flex items-start gap-3">
          <ShieldAlert className="w-4 h-4 text-[#8BD93B] shrink-0 mt-0.5" />
          <div>
            <p className="text-[8.5px] font-bold tracking-[0.18em] uppercase text-[#8BD93B]">
              Legal Notice
            </p>
            <p className="mt-1 text-[8.5px] leading-[1.45] text-white/90">
              {VIDEO_LEGAL_NOTICE}
            </p>
          </div>
        </div>
      </div>
    </PageShell>
  );
};
