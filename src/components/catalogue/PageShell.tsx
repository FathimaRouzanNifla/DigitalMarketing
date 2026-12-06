import React from 'react';
import { GenVibeLogo } from './GenVibeBrand';

export const A4_CANVAS_WIDTH = 595;
export const A4_CANVAS_HEIGHT = 842;

interface PageShellProps {
  pageNumber: number;
  sectionLabel: string;
  surface?: 'white' | 'offwhite';
  hideChrome?: boolean;
  children: React.ReactNode;
}

/**
 * Consistent editorial publication frame for interior A4 pages (595 x 842).
 * Provides consistent margins, running header, subtle rule, and page numbering.
 */
export const PageShell: React.FC<PageShellProps> = ({
  pageNumber,
  sectionLabel,
  surface = 'white',
  hideChrome = false,
  children,
}) => {
  const bgClass = surface === 'offwhite' ? 'gv-paper-offwhite' : 'gv-paper-sheet';
  const paddedPage = String(pageNumber).padStart(2, '0');

  return (
    <article
      className={`gv-page-inner relative w-[595px] h-[842px] overflow-hidden flex flex-col justify-between ${bgClass}`}
    >
      {!hideChrome && (
        <header className="px-10 pt-5 pb-2.5 flex items-center justify-between gap-4 border-b border-[#092653]/10 shrink-0">
          <div className="flex items-center gap-2 text-[8.5px] font-semibold tracking-[0.16em] uppercase text-[#142D4E]/75 whitespace-nowrap">
            <span className="text-[#62C900] font-bold">GENVIBE SOLUTIONS</span>
            <span aria-hidden="true">·</span>
            <span>DIGITAL MARKETING &amp; GROWTH</span>
          </div>
          <span className="text-[8.5px] font-semibold tracking-[0.14em] uppercase text-[#092653]/65 whitespace-nowrap">
            {sectionLabel}
          </span>
        </header>
      )}

      <div className={`flex-1 min-h-0 flex flex-col ${hideChrome ? '' : 'px-10 py-4'}`}>
        {children}
      </div>

      {!hideChrome && (
        <footer className="px-10 pb-5 pt-2.5 border-t border-[#092653]/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <GenVibeLogo variant="mark" className="w-[20px]" />
            <span className="text-[8.5px] font-semibold tracking-[0.18em] uppercase text-[#142D4E]/70">
              BUILD. OPERATE. GROW.
            </span>
          </div>
          <div className="flex items-center gap-4 text-[9px] font-mono-gv text-[#092653]/75">
            <span className="text-[#142D4E]/55 font-sans-gv text-[8.5px] tracking-wider uppercase">
              www.genvibesolutions.com
            </span>
            <span className="font-bold text-[#092653]">{paddedPage}</span>
          </div>
        </footer>
      )}
    </article>
  );
};

interface ScaledA4PageProps {
  targetWidth: number;
  targetHeight: number;
  children: React.ReactNode;
}

export const ScaledA4Page: React.FC<ScaledA4PageProps> = ({
  targetWidth,
  targetHeight,
  children,
}) => {
  const scale = targetWidth / A4_CANVAS_WIDTH;
  return (
    <div
      style={{
        width: `${targetWidth}px`,
        height: `${targetHeight}px`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${A4_CANVAS_WIDTH}px`,
          height: `${A4_CANVAS_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {children}
      </div>
    </div>
  );
};
