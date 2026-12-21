import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useMobileReader } from './utils/useMobileReader';
import { usePrintDeck } from './utils/usePrintDeck';
import { useReaderTables } from './utils/useReaderTables';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Home,
  LayoutGrid,
  List,
  Maximize2,
  Minimize2,
  Printer,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { CATALOGUE_PAGES } from './data/catalogue';
import {
  clampZoom,
  getBookDimensions,
  getSpreadLabel,
  clampPageIndex,
  stepPageIndex,
  MAX_ZOOM,
  MIN_ZOOM,
  ZOOM_STEP,
} from './utils/catalogueNavigation';
import { GenVibeLogo } from './components/catalogue/GenVibeBrand';
import { renderCataloguePageByIndex } from './components/catalogue/CataloguePagesRegistry';
import { ScaledA4Page } from './components/catalogue/PageShell';
import { FlipBookViewer } from './components/viewer/FlipBookViewer';
import { ThumbnailsDrawer } from './components/viewer/ThumbnailsDrawer';
import { TocDrawer } from './components/viewer/TocDrawer';

export default function App() {
  const mobile = useMobileReader();
  const [readMode, setReadMode] = useState(false);
  const [turnDirection, setTurnDirection] = useState<'forward' | 'backward'>('forward');
  const mobileReader = mobile && readMode;
  const { printing, print } = usePrintDeck();
  const viewerShellRef = useRef<HTMLDivElement | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(0);
  const readerRef = useReaderTables(currentPage, mobileReader);
  const [zoom, setZoom] = useState<number>(1);
  const [isThumbnailsOpen, setIsThumbnailsOpen] = useState<boolean>(false);
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [selectedRecId, setSelectedRecId] = useState<string>('rec-performance');

  const [dimensions, setDimensions] = useState(() =>
    getBookDimensions(
      typeof window !== 'undefined' ? window.innerWidth : 1440,
      typeof window !== 'undefined' ? window.innerHeight : 900,
    ),
  );

  // Debounced responsive A4 sizing across desktop spread and mobile portrait
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    const handleResize = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        const next = getBookDimensions(window.innerWidth, window.innerHeight);
        setDimensions((prev) => {
          if (
            Math.abs(prev.pageWidth - next.pageWidth) < 6 &&
            Math.abs(prev.pageHeight - next.pageHeight) < 6 &&
            prev.isPortrait === next.isPortrait
          ) {
            return prev;
          }
          return next;
        });
      }, 60);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      if (timer) clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Track Fullscreen API state cleanly
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const singlePage = mobile || dimensions.isPortrait;

  // Direct state updates handle fast repeated clicks without waiting for animation.
  const handleGoToPage = useCallback((pageIndex: number) => {
    setTurnDirection(pageIndex >= currentPage ? 'forward' : 'backward');
    setCurrentPage(clampPageIndex(pageIndex));
  }, [currentPage]);
  const handlePrev = useCallback(() => {
    setTurnDirection('backward');
    setCurrentPage(page => stepPageIndex(page, -1, CATALOGUE_PAGES.length, singlePage));
  }, [singlePage]);
  const handleNext = useCallback(() => {
    setTurnDirection('forward');
    setCurrentPage(page => stepPageIndex(page, 1, CATALOGUE_PAGES.length, singlePage));
  }, [singlePage]);

  // Support natural touch swipes without hijacking vertical scroll or wide tables.
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const handleTouchStart = useCallback((event: React.TouchEvent<HTMLElement>) => {
    touchStart.current = null;
    if (event.touches.length !== 1 ||
        (event.target instanceof Element && event.target.closest('a, button, input, select, textarea, [data-horizontal-scroll], table'))) return;
    const touch = event.touches[0];
    touchStart.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchEnd = useCallback((event: React.TouchEvent<HTMLElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.changedTouches.length !== 1) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 65 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) handleNext();
    else handlePrev();
  }, [handleNext, handlePrev]);

  // Keyboard navigation (arrows, Home, End, Escape)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'Escape') {
        setIsThumbnailsOpen(false);
        setIsTocOpen(false);
        return;
      }
      if (isThumbnailsOpen || isTocOpen || target?.closest('[data-horizontal-scroll]')) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Home') {
        e.preventDefault();
        handleGoToPage(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        handleGoToPage(CATALOGUE_PAGES.length - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isThumbnailsOpen, isTocOpen, handleNext, handlePrev, handleGoToPage]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await (viewerShellRef.current ?? document.documentElement).requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fallback: if iframe restricts fullscreen, toggle maximized viewport padding state
      setIsFullscreen((prev) => !prev);
    }
  }, []);



  const spreadLabel = getSpreadLabel(
    currentPage,
    CATALOGUE_PAGES.length,
    singlePage,
  );
  const activeMeta = CATALOGUE_PAGES[currentPage] ?? CATALOGUE_PAGES[0];

  return (
    <>
      {/* Main Interactive Publication Viewer */}
      <div
        ref={viewerShellRef}
        className="no-print h-dvh w-screen overflow-hidden flex flex-col bg-[#E8EDE6] text-[#092653]"
      >
        {/* Quiet Top Utility Bar */}
        <header className="h-12 px-2 md:px-6 bg-white/90 border-b border-[#092653]/10 flex items-center justify-between gap-1 md:gap-4 shrink-0 z-30">
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleGoToPage(0)}
              aria-label="Return to cover page"
              className="flex items-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#62C900]"
            >
              <GenVibeLogo variant="compact" />
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-[11px] text-[#142D4E]/75 min-w-0">
            <span className="font-semibold text-[#092653] truncate">
              {activeMeta.section}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{activeMeta.title}</span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsTocOpen(true)}
              aria-label="Open table of contents"
              className="h-11 w-11 justify-center md:w-auto md:h-8 md:px-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <List className="w-3.5 h-3.5 text-[#62C900]" />
              <span className="hidden md:inline">Contents</span>
            </button>

            <button
              type="button"
              onClick={() => setIsThumbnailsOpen(true)}
              aria-label="Open page thumbnails"
              className="h-11 w-11 justify-center md:w-auto md:h-8 md:px-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#62C900]" />
              <span className="hidden md:inline">Thumbnails</span>
            </button>

            <button
              type="button"
              onClick={() => void print()}
              aria-label="Print or save catalogue as PDF"
              className="h-11 w-11 justify-center md:w-auto md:h-8 md:px-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#142D4E]" />
              <span className="hidden md:inline">Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="h-11 w-11 md:h-8 md:w-8 inline-flex items-center justify-center text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </header>

        {/* Central catalogue reading stage */}
        <main className="order-2 lg:order-none flex-1 min-h-0 flex flex-col"
          onTouchStart={mobileReader ? handleTouchStart : undefined}
          onTouchEnd={mobileReader ? handleTouchEnd : undefined}
          onTouchCancel={() => { touchStart.current = null; }}>
          <h1 className="sr-only">
            Digital Marketing Packages &amp; Pricing Sri Lanka | GenVibe Solutions Catalogue
          </h1>
          {mobileReader ? (
            <div key={currentPage} ref={readerRef} className="mobile-reader" aria-label={activeMeta.title} data-page-number={currentPage + 1}>
              {renderCataloguePageByIndex(currentPage, { selectedRecId, onSelectRec: setSelectedRecId, onNavigatePage: handleGoToPage })}
            </div>
          ) : (
          <FlipBookViewer
            pageWidth={dimensions.pageWidth}
            pageHeight={dimensions.pageHeight}
            isPortrait={singlePage}
            turnDirection={turnDirection}
            zoom={zoom}
            currentPage={currentPage}
            onPrevious={handlePrev}
            onNext={handleNext}
            onNavigatePage={handleGoToPage}
            selectedRecId={selectedRecId}
            onSelectRec={setSelectedRecId}
          />
          )}
        </main>

        {/* Quiet Bottom Navigation & Zoom Bar */}
        <footer className="order-1 lg:order-none h-12 px-2.5 sm:px-4 md:px-6 bg-white/90 border-t border-[#092653]/10 flex items-center justify-between gap-1.5 sm:gap-3 shrink-0 z-30">
          {/* Left: Quick Cover Return */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleGoToPage(0)}
              disabled={currentPage === 0}
              aria-label="Return to Cover"
              className={`hidden lg:inline-flex h-8 px-2 sm:px-2.5 items-center gap-1.5 text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                currentPage === 0
                  ? 'border-[#092653]/8 text-[#092653]/35 cursor-not-allowed'
                  : 'border-[#092653]/15 text-[#092653] hover:bg-[#092653] hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cover</span>
            </button>
            <button type="button" onClick={() => setReadMode(value => !value)}
              aria-label={readMode ? 'Switch to book view' : 'Switch to reading view'}
              className="lg:hidden h-11 px-2 flex items-center gap-1 border border-[#092653]/15 text-[11px] font-semibold text-[#092653]">
              <BookOpen className="w-3.5 h-3.5" /> {readMode ? 'Book' : 'Read'}
            </button>
          </div>

          {/* Center: Prev / Counter / Next */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentPage === 0}
              aria-label="Previous page"
              className={`inline-flex h-11 min-w-11 justify-center px-2 md:px-3 items-center gap-1 text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                currentPage === 0
                  ? 'border-[#092653]/8 text-[#092653]/30 cursor-not-allowed'
                  : 'border-[#092653]/15 text-[#092653] bg-white hover:bg-[#092653] hover:text-white'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>

            <div
              className="px-1.5 sm:px-2.5 text-[10.5px] sm:text-[11.5px] font-mono-gv font-semibold text-[#092653] whitespace-nowrap flex items-center gap-1.5"
              data-testid="page-indicator"
              aria-live="polite"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#62C900] hidden sm:inline" />
              <span className="sm:hidden">
                {currentPage + 1} / {CATALOGUE_PAGES.length}
              </span>
              <span className="hidden sm:inline">{spreadLabel}</span>
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentPage === CATALOGUE_PAGES.length - 1}
              aria-label="Next page"
              className={`inline-flex h-11 min-w-11 justify-center px-2 md:px-3 items-center gap-1 text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                currentPage === CATALOGUE_PAGES.length - 1
                  ? 'border-[#092653]/8 text-[#092653]/30 cursor-not-allowed'
                  : 'border-[#092653]/15 text-[#092653] bg-white hover:bg-[#092653] hover:text-white'
              }`}
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Desktop zoom controls; mobile uses reflowed text and native zoom. */}
          <div className="hidden lg:flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setZoom((z) => clampZoom(z - ZOOM_STEP))}
              disabled={zoom <= MIN_ZOOM}
              aria-label="Zoom out"
              className={`w-7 h-8 sm:w-8 inline-flex items-center justify-center border transition-colors cursor-pointer ${
                zoom <= MIN_ZOOM
                  ? 'border-[#092653]/8 text-[#092653]/30 cursor-not-allowed'
                  : 'border-[#092653]/15 text-[#092653] hover:bg-[#F7F9F5]'
              }`}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>

            <span className="w-9 sm:w-11 text-center font-mono-gv text-[10px] sm:text-[11px] font-semibold text-[#092653]">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() => setZoom((z) => clampZoom(z + ZOOM_STEP))}
              disabled={zoom >= MAX_ZOOM}
              aria-label="Zoom in"
              className={`w-7 h-8 sm:w-8 inline-flex items-center justify-center border transition-colors cursor-pointer ${
                zoom >= MAX_ZOOM
                  ? 'border-[#092653]/8 text-[#092653]/30 cursor-not-allowed'
                  : 'border-[#092653]/15 text-[#092653] hover:bg-[#F7F9F5]'
              }`}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>

            {zoom !== 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="w-7 h-8 sm:w-8 inline-flex items-center justify-center border border-[#092653]/15 text-[#62C900] hover:bg-[#F7F9F5] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </footer>

        {/* Drawers */}
        <ThumbnailsDrawer
          isOpen={isThumbnailsOpen}
          currentPage={currentPage}
          isPortrait={mobile || dimensions.isPortrait}
          onSelectPage={handleGoToPage}
          onClose={() => setIsThumbnailsOpen(false)}
        />
        <TocDrawer
          isOpen={isTocOpen}
          currentPage={currentPage}
          onSelectPage={handleGoToPage}
          onClose={() => setIsTocOpen(false)}
        />
      </div>

      {/* Print-Only Sequential A4 Publication Pages (hidden on screen, active on Print / Save PDF) */}
      {printing && <div id="catalogue-print" className="hidden print-only-catalogue" aria-hidden="true">
        {CATALOGUE_PAGES.map((meta) => (
          <div key={`print-${meta.id}`} className="print-a4-page">
            <ScaledA4Page targetWidth={794} targetHeight={1123}>
              {renderCataloguePageByIndex(meta.index, {
                selectedRecId,
                onSelectRec: setSelectedRecId,
              })}
            </ScaledA4Page>
          </div>
        ))}
      </div>}
    </>
  );
}
