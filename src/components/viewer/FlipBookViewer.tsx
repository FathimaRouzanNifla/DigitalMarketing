import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { PageFlip } from 'page-flip';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATALOGUE_PAGES } from '../../data/catalogue';
import { renderCataloguePageByIndex } from '../catalogue/CataloguePagesRegistry';
import { ScaledA4Page } from '../catalogue/PageShell';

export interface FlipBookHandle {
  flipNext: () => void;
  flipPrev: () => void;
  flipTo: (pageIndex: number) => void;
}

interface FlipBookViewerProps {
  pageWidth: number;
  pageHeight: number;
  isPortrait: boolean;
  zoom: number;
  currentPage: number;
  onPageChange: (pageIndex: number) => void;
  selectedRecId: string;
  onSelectRec: (id: string) => void;
  bookRef: React.MutableRefObject<FlipBookHandle | null>;
}

export const FlipBookViewer: React.FC<FlipBookViewerProps> = ({
  pageWidth,
  pageHeight,
  isPortrait,
  zoom,
  currentPage,
  onPageChange,
  selectedRecId,
  onSelectRec,
  bookRef,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const pageFlipInstanceRef = useRef<PageFlip | null>(null);
  const currentPageRef = useRef<number>(currentPage);
  const onPageChangeRef = useRef(onPageChange);

  useEffect(() => {
    currentPageRef.current = currentPage;
  }, [currentPage]);

  useEffect(() => {
    onPageChangeRef.current = onPageChange;
  }, [onPageChange]);

  // Pre-allocate 22 stable detached page container nodes once.
  // React portals render into these nodes while PageFlip manages them inside .stf__block.
  const pageElements = useMemo(() => {
    return CATALOGUE_PAGES.map((meta) => {
      const el = document.createElement('div');
      el.className = 'gv-flip-page bg-white overflow-hidden select-none';
      if (meta.isHard) {
        el.setAttribute('data-density', 'hard');
      } else {
        el.setAttribute('data-density', 'soft');
      }
      return el;
    });
  }, []);

  const navigateToPage = useCallback((targetIndex: number) => {
    const inst = pageFlipInstanceRef.current;
    if (!inst) return;
    const bounded = Math.max(0, Math.min(CATALOGUE_PAGES.length - 1, targetIndex));
    try {
      inst.flip(bounded);
    } catch {
      inst.turnToPage(bounded);
    }
  }, []);

  // Initialize / re-initialize PageFlip cleanly when A4 page dimensions or portrait mode change
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    // Reset host cleanly and create an unmanaged child element for PageFlip
    host.innerHTML = '';
    const bookRoot = document.createElement('div');
    const targetSpreadWidth = isPortrait ? pageWidth : pageWidth * 2;
    bookRoot.style.width = `${targetSpreadWidth}px`;
    bookRoot.style.height = `${pageHeight}px`;
    host.appendChild(bookRoot);

    // Clear any stale inline layout or orientation classes left by a previous PageFlip instance
    pageElements.forEach((el) => {
      el.removeAttribute('style');
      el.classList.remove('--left', '--right', '--simple', '--hard');
    });

    const startPage = currentPageRef.current;

    const flip = new PageFlip(bookRoot, {
      width: pageWidth,
      height: pageHeight,
      size: 'fixed' as never,
      minWidth: pageWidth,
      maxWidth: pageWidth,
      minHeight: pageHeight,
      maxHeight: pageHeight,
      startPage,
      drawShadow: true,
      maxShadowOpacity: 0.42,
      flippingTime: 780,
      usePortrait: isPortrait,
      showCover: true,
      autoSize: false,
      mobileScrollSupport: false,
      clickEventForward: true,
      useMouseEvents: true,
      showPageCorners: true,
      disableFlipByClick: false,
      swipeDistance: 28,
    });

    flip.loadFromHTML(pageElements);

    flip.on('flip', (e: { data: number }) => {
      if (typeof e?.data === 'number') {
        onPageChangeRef.current(e.data);
      }
    });

    pageFlipInstanceRef.current = flip;

    bookRef.current = {
      flipNext: () => {
        try {
          flip.flipNext();
        } catch {
          // ignore if already flipping
        }
      },
      flipPrev: () => {
        try {
          flip.flipPrev();
        } catch {
          // ignore if already flipping
        }
      },
      flipTo: (idx: number) => {
        const bounded = Math.max(0, Math.min(CATALOGUE_PAGES.length - 1, idx));
        try {
          flip.flip(bounded);
        } catch {
          flip.turnToPage(bounded);
        }
      },
    };

    return () => {
      bookRef.current = null;
      pageFlipInstanceRef.current = null;
      try {
        flip.destroy();
      } catch {
        // safe cleanup
      }
    };
  }, [pageWidth, pageHeight, isPortrait, pageElements, bookRef]);

  // Center the Front Cover and Back Cover cleanly in 2-page desktop mode
  const isAtFrontCover = currentPage === 0;
  const isAtBackCover = currentPage === CATALOGUE_PAGES.length - 1;
  let coverShiftX = 0;
  if (!isPortrait) {
    if (isAtFrontCover) coverShiftX = -Math.round(pageWidth / 2);
    else if (isAtBackCover) coverShiftX = Math.round(pageWidth / 2);
  }

  const spreadWidth = isPortrait ? pageWidth : pageWidth * 2;
  const canGoPrev = currentPage > 0;
  const canGoNext = currentPage < CATALOGUE_PAGES.length - 1;

  return (
    <div className="relative flex-1 min-h-0 w-full flex items-center overflow-hidden">
      {/* Left Page Turn Button — pinned middle-left on mobile & desktop */}
      <button
        type="button"
        onClick={() => bookRef.current?.flipPrev()}
        disabled={!canGoPrev}
        aria-label="Previous page"
        className={`inline-flex items-center justify-center border transition-all z-30 shrink-0 cursor-pointer absolute top-1/2 -translate-y-1/2 left-0.5 w-7 h-11 backdrop-blur-sm md:left-3 md:w-11 md:h-11 ${
          canGoPrev
            ? 'bg-white/88 md:bg-white/95 border-[#092653]/20 text-[#092653] md:hover:bg-[#092653] md:hover:text-white active:bg-[#092653] active:text-white active:scale-95 shadow-md md:shadow-sm'
            : 'bg-white/45 border-[#092653]/10 text-[#092653]/25 cursor-not-allowed'
        }`}
      >
        <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" />
      </button>

      {/* Scrollable Publication Stage */}
      <div className="relative flex-1 min-h-0 h-full w-full flex items-center overflow-auto gv-scroll py-2 px-3 md:px-16">
        {/* Book Stage with Zoom & Smooth Cover Centering */}
        <div
          className={`relative m-auto flex items-center justify-center shrink-0 ${
            isPortrait ? '' : 'transition-transform duration-500 ease-out'
          }`}
          style={{
            width: `${Math.round(spreadWidth * zoom)}px`,
            height: `${Math.round(pageHeight * zoom)}px`,
            transform: `translateX(${Math.round(coverShiftX * zoom)}px)`,
          }}
        >
          <div
            style={{
              width: `${spreadWidth}px`,
              height: `${pageHeight}px`,
              transform: zoom === 1 ? 'none' : `scale(${zoom})`,
              transformOrigin: 'center center',
            }}
            className="relative"
          >
            {/* Subtle central spine shadow line when open on desktop */}
            {!isPortrait && !isAtFrontCover && !isAtBackCover && (
              <div
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[3px] z-20 bg-gradient-to-r from-[#092653]/20 via-[#092653]/35 to-[#092653]/15"
                aria-hidden="true"
              />
            )}

            {/* Stacked paper edge thickness indicator on outer book edges */}
            {!isPortrait && !isAtFrontCover && !isAtBackCover && (
              <>
                <div
                  className="pointer-events-none absolute top-1 bottom-1 -left-1.5 w-1.5 bg-gradient-to-r from-[#D5DDD0] to-[#F7F9F5] border-y border-l border-[#092653]/15 z-0"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute top-1 bottom-1 -right-1.5 w-1.5 bg-gradient-to-l from-[#D5DDD0] to-[#F7F9F5] border-y border-r border-[#092653]/15 z-0"
                  aria-hidden="true"
                />
              </>
            )}

            {/* StPageFlip Unmanaged Host */}
            <div
              ref={hostRef}
              data-testid="flipbook-stage"
              className="relative z-10 w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Right Page Turn Button — pinned middle-right on mobile & desktop */}
      <button
        type="button"
        onClick={() => bookRef.current?.flipNext()}
        disabled={!canGoNext}
        aria-label="Next page"
        className={`inline-flex items-center justify-center border transition-all z-30 shrink-0 cursor-pointer absolute top-1/2 -translate-y-1/2 right-0.5 w-7 h-11 backdrop-blur-sm md:right-3 md:w-11 md:h-11 ${
          canGoNext
            ? 'bg-white/88 md:bg-white/95 border-[#092653]/20 text-[#092653] md:hover:bg-[#092653] md:hover:text-white active:bg-[#092653] active:text-white active:scale-95 shadow-md md:shadow-sm'
            : 'bg-white/45 border-[#092653]/10 text-[#092653]/25 cursor-not-allowed'
        }`}
      >
        <ChevronRight className="w-4 h-4 md:w-5 md:h-5" />
      </button>

      {/* Portals rendering all 22 live React pages into PageFlip's page elements */}
      {pageElements.map((container, idx) =>
        createPortal(
          <ScaledA4Page targetWidth={pageWidth} targetHeight={pageHeight}>
            {renderCataloguePageByIndex(idx, {
              selectedRecId,
              onSelectRec,
              onNavigatePage: navigateToPage,
            })}
          </ScaledA4Page>,
          container,
          `page-${idx}`,
        ),
      )}
    </div>
  );
};
