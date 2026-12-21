import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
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
  clampPageIndex,
  clampZoom,
  getBookDimensions,
  getSpreadLabel,
  MAX_ZOOM,
  MIN_ZOOM,
  ZOOM_STEP,
} from './utils/catalogueNavigation';
import { GenVibeLogo } from './components/catalogue/GenVibeBrand';
import { renderCataloguePageByIndex } from './components/catalogue/CataloguePagesRegistry';
import { ScaledA4Page } from './components/catalogue/PageShell';
import { FlipBookViewer, type FlipBookHandle } from './components/viewer/FlipBookViewer';
import { MobileReadViewer } from './components/viewer/MobileReadViewer';
import { ThumbnailsDrawer } from './components/viewer/ThumbnailsDrawer';
import { TocDrawer } from './components/viewer/TocDrawer';

export default function App() {
  const viewerShellRef = useRef<HTMLDivElement | null>(null);
  const bookRef = useRef<FlipBookHandle | null>(null);

  const [currentPage, setCurrentPage] = useState<number>(0);
  const [zoom, setZoom] = useState<number>(1);
  const [isThumbnailsOpen, setIsThumbnailsOpen] = useState<boolean>(false);
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [selectedRecId, setSelectedRecId] = useState<string>('rec-performance');
  const [mobileViewMode, setMobileViewMode] = useState<'read' | 'book'>('book');
  const [readJumpTarget, setReadJumpTarget] = useState<{ index: number; seq: number } | null>(null);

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

  const isMobileReadMode = dimensions.isPortrait && mobileViewMode === 'read';

  const jumpReadToPage = useCallback((pageIndex: number) => {
    const bounded = clampPageIndex(pageIndex, CATALOGUE_PAGES.length);
    setCurrentPage(bounded);
    setReadJumpTarget((prev) => ({ index: bounded, seq: (prev?.seq ?? 0) + 1 }));
  }, []);

  const handleGoToPage = useCallback(
    (pageIndex: number) => {
      const bounded = clampPageIndex(pageIndex, CATALOGUE_PAGES.length);
      if (isMobileReadMode) {
        jumpReadToPage(bounded);
      } else {
        bookRef.current?.flipTo(bounded);
      }
    },
    [isMobileReadMode, jumpReadToPage],
  );

  const handlePrevPage = useCallback(() => {
    if (isMobileReadMode) {
      jumpReadToPage(currentPage - 1);
    } else {
      bookRef.current?.flipPrev();
    }
  }, [isMobileReadMode, currentPage, jumpReadToPage]);

  const handleNextPage = useCallback(() => {
    if (isMobileReadMode) {
      jumpReadToPage(currentPage + 1);
    } else {
      bookRef.current?.flipNext();
    }
  }, [isMobileReadMode, currentPage, jumpReadToPage]);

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
      if (isThumbnailsOpen || isTocOpen) return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNextPage();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrevPage();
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
  }, [isThumbnailsOpen, isTocOpen, handleGoToPage, handleNextPage, handlePrevPage]);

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

  const handlePrintCatalogue = useCallback(() => {
    window.print();
  }, []);

  const spreadLabel = getSpreadLabel(
    currentPage,
    CATALOGUE_PAGES.length,
    dimensions.isPortrait,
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
        <header className="h-11 sm:h-12 px-2 sm:px-4 md:px-6 bg-white/90 backdrop-blur-sm border-b border-[#092653]/10 flex items-center justify-between gap-1.5 sm:gap-4 shrink-0 z-30">
          <div className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0">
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

          <div className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsTocOpen(true)}
              aria-label="Open table of contents"
              className="h-8 px-2 md:px-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <List className="w-3.5 h-3.5 text-[#62C900]" />
              <span className="hidden sm:inline">Contents</span>
            </button>

            <button
              type="button"
              onClick={() => setIsThumbnailsOpen(true)}
              aria-label="Open page thumbnails"
              className="h-8 px-2 md:px-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-[#62C900]" />
              <span className="hidden sm:inline">Thumbnails</span>
            </button>

            <button
              type="button"
              onClick={handlePrintCatalogue}
              aria-label="Print or save catalogue as PDF"
              className="h-8 px-2 md:px-3 inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#142D4E]" />
              <span className="hidden md:inline">Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={handleToggleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              className="h-8 w-7 sm:w-8 inline-flex items-center justify-center text-[#092653] hover:bg-[#F7F9F5] border border-transparent hover:border-[#092653]/12 transition-colors shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </header>

        {/* Mobile / Portrait Mode Switcher & Top Prev/Next Bar */}
        {dimensions.isPortrait && (
          <div
            aria-label="Mobile reading controls"
            className="h-9 px-2.5 bg-[#F7F9F5] border-b border-[#092653]/12 flex items-center justify-between gap-2 shrink-0 z-20"
          >
            {/* Read / Book Mode Segmented Toggle */}
            <div
              role="group"
              aria-label="View mode"
              className="inline-flex items-center border border-[#092653]/18 bg-white overflow-hidden shrink-0"
            >
              <button
                type="button"
                onClick={() => {
                  setReadJumpTarget(null);
                  setMobileViewMode('read');
                }}
                aria-pressed={mobileViewMode === 'read'}
                className={`h-7 px-2.5 inline-flex items-center gap-1 text-[10.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  mobileViewMode === 'read'
                    ? 'bg-[#092653] text-white'
                    : 'text-[#092653] hover:bg-[#F7F9F5]'
                }`}
              >
                <FileText className="w-3 h-3" />
                <span>Read</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileViewMode('book')}
                aria-pressed={mobileViewMode === 'book'}
                className={`h-7 px-2.5 inline-flex items-center gap-1 text-[10.5px] font-semibold border-l border-[#092653]/15 transition-colors cursor-pointer whitespace-nowrap ${
                  mobileViewMode === 'book'
                    ? 'bg-[#092653] text-white'
                    : 'text-[#092653] hover:bg-[#F7F9F5]'
                }`}
              >
                <BookOpen className="w-3 h-3" />
                <span>Book</span>
              </button>
            </div>

            {/* Top Prev / Next Navigation */}
            <div className="inline-flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={currentPage === 0}
                aria-label="Previous page"
                className={`h-7 px-2 inline-flex items-center gap-0.5 text-[10.5px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                  currentPage === 0
                    ? 'bg-white/60 border-[#092653]/10 text-[#092653]/30 cursor-not-allowed'
                    : 'bg-white border-[#092653]/18 text-[#092653] active:bg-[#092653] active:text-white'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={handleNextPage}
                disabled={currentPage === CATALOGUE_PAGES.length - 1}
                aria-label="Next page"
                className={`h-7 px-2 inline-flex items-center gap-0.5 text-[10.5px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                  currentPage === CATALOGUE_PAGES.length - 1
                    ? 'bg-white/60 border-[#092653]/10 text-[#092653]/30 cursor-not-allowed'
                    : 'bg-white border-[#092653]/18 text-[#092653] active:bg-[#092653] active:text-white'
                }`}
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Central Publication Stage: Flat Read Mode on Mobile or 3D Flipbook */}
        <main className="flex-1 min-h-0 flex flex-col">
          <h1 className="sr-only">
            Digital Marketing Packages &amp; Pricing Sri Lanka | GenVibe Solutions Catalogue
          </h1>
          {isMobileReadMode ? (
            <MobileReadViewer
              currentPage={currentPage}
              jumpTarget={readJumpTarget}
              selectedRecId={selectedRecId}
              onSelectRec={setSelectedRecId}
              onNavigatePage={handleGoToPage}
              onActivePageChange={setCurrentPage}
            />
          ) : (
            <FlipBookViewer
              pageWidth={dimensions.pageWidth}
              pageHeight={dimensions.pageHeight}
              isPortrait={dimensions.isPortrait}
              zoom={zoom}
              currentPage={currentPage}
              onPageChange={setCurrentPage}
              selectedRecId={selectedRecId}
              onSelectRec={setSelectedRecId}
              bookRef={bookRef}
              hideSideArrows={dimensions.isPortrait}
            />
          )}
        </main>

        {/* Quiet Bottom Navigation & Zoom Bar */}
        <footer className="h-11 sm:h-12 px-2.5 sm:px-4 md:px-6 bg-white/90 backdrop-blur-sm border-t border-[#092653]/10 flex items-center justify-between gap-1.5 sm:gap-3 shrink-0 z-30">
          {/* Left: Quick Cover Return */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => handleGoToPage(0)}
              disabled={currentPage === 0}
              aria-label="Return to Cover"
              className={`h-8 px-2 sm:px-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                currentPage === 0
                  ? 'border-[#092653]/8 text-[#092653]/35 cursor-not-allowed'
                  : 'border-[#092653]/15 text-[#092653] hover:bg-[#092653] hover:text-white'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cover</span>
            </button>
          </div>

          {/* Center: Prev / Counter / Next */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {!dimensions.isPortrait && (
              <button
                type="button"
                onClick={handlePrevPage}
                disabled={currentPage === 0}
                aria-label="Previous page"
                className={`inline-flex h-8 px-3 items-center gap-1 text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                  currentPage === 0
                    ? 'border-[#092653]/8 text-[#092653]/30 cursor-not-allowed'
                    : 'border-[#092653]/15 text-[#092653] bg-white hover:bg-[#092653] hover:text-white'
                }`}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
            )}

            <div
              className="px-1.5 sm:px-2.5 text-[10.5px] sm:text-[11.5px] font-mono-gv font-semibold text-[#092653] whitespace-nowrap flex items-center gap-1.5"
              aria-live="polite"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#62C900] hidden sm:inline" />
              <span className="sm:hidden">
                {currentPage + 1} / {CATALOGUE_PAGES.length}
              </span>
              <span className="hidden sm:inline">{spreadLabel}</span>
            </div>

            {!dimensions.isPortrait && (
              <button
                type="button"
                onClick={handleNextPage}
                disabled={currentPage === CATALOGUE_PAGES.length - 1}
                aria-label="Next page"
                className={`inline-flex h-8 px-3 items-center gap-1 text-[11px] font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                  currentPage === CATALOGUE_PAGES.length - 1
                    ? 'border-[#092653]/8 text-[#092653]/30 cursor-not-allowed'
                    : 'border-[#092653]/15 text-[#092653] bg-white hover:bg-[#092653] hover:text-white'
                }`}
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Right: Zoom Controls (hidden in native mobile website Read Mode) */}
          {isMobileReadMode ? (
            <span className="text-[10.5px] min-[390px]:text-[11px] font-semibold text-[#142D4E]/75 truncate max-w-[116px] min-[390px]:max-w-[148px]">
              {activeMeta.title}
            </span>
          ) : (
            <div className="flex items-center gap-1 shrink-0">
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
          )}
        </footer>

        {/* Drawers */}
        <ThumbnailsDrawer
          isOpen={isThumbnailsOpen}
          currentPage={currentPage}
          isPortrait={dimensions.isPortrait}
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
      <div className="hidden print-only-catalogue">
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
      </div>
    </>
  );
}
