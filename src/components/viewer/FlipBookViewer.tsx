import React from 'react';
import { useBookDrag } from '../../utils/useBookDrag';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATALOGUE_PAGES } from '../../data/catalogue';
import { getVisiblePageIndices, stepPageIndex } from '../../utils/catalogueNavigation';
import { renderCataloguePageByIndex } from '../catalogue/CataloguePagesRegistry';
import { ScaledA4Page } from '../catalogue/PageShell';

interface FlipBookViewerProps {
  pageWidth: number;
  pageHeight: number;
  isPortrait: boolean;
  turnDirection: 'forward' | 'backward';
  zoom: number;
  currentPage: number;
  selectedRecId: string;
  onSelectRec: (id: string) => void;
  onNavigatePage: (pageIndex: number) => void;
  onPrevious: () => void;
  onNext: () => void;
}

// Render only the visible pages, retaining A4 proportions and the open-book layout.
export const FlipBookViewer = React.memo(function FlipBookViewer({
  pageWidth, pageHeight, isPortrait, turnDirection, zoom, currentPage, selectedRecId, onSelectRec,
  onNavigatePage, onPrevious, onNext,
}: FlipBookViewerProps) {
  const total = CATALOGUE_PAGES.length;
  const pages = getVisiblePageIndices(currentPage, total, isPortrait);
  const width = Math.round(pageWidth * zoom);
  const height = Math.round(pageHeight * zoom);
  const canGoPrev = stepPageIndex(currentPage, -1, total, isPortrait) !== currentPage;
  const canGoNext = stepPageIndex(currentPage, 1, total, isPortrait) !== currentPage;
  const { dragDirection, dragHandlers } = useBookDrag({ canGoNext, canGoPrev, onNext, onPrevious });
  const previewPages = dragDirection
    ? getVisiblePageIndices(stepPageIndex(currentPage, dragDirection === 'forward' ? 1 : -1, total, isPortrait), total, isPortrait)
    : [];
  const previewPage = dragDirection === 'forward' ? previewPages.at(-1) : previewPages[0];

  return (
    <div className="relative flex-1 min-h-0 w-full flex items-center overflow-hidden">
      <button type="button" onClick={onPrevious} disabled={!canGoPrev} aria-label="Previous page"
        className="hidden lg:flex absolute top-1/2 -translate-y-1/2 left-3 z-30 w-11 h-11 items-center justify-center border border-[#092653]/20 bg-white text-[#092653] hover:bg-[#092653] hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div className="relative flex-1 min-h-0 h-full w-full flex items-center overflow-auto gv-scroll py-2 px-3 md:px-16">
        <div data-testid="flipbook-stage" className={`gv-book-stack-shadow gv-book-draggable gv-turn-${turnDirection} relative m-auto flex shrink-0`}
          title="Drag a page left or right to turn it" {...dragHandlers}
          style={{ width: width * pages.length, height }}>
          {dragDirection && previewPage !== undefined && (
            <div className="gv-drag-underpage" inert aria-hidden="true"
              style={{ left: dragDirection === 'forward' ? width * (pages.length - 1) : 0, width, height }}>
              <ScaledA4Page targetWidth={width} targetHeight={height}>
                {renderCataloguePageByIndex(previewPage, { selectedRecId, isPreview: true })}
              </ScaledA4Page>
            </div>
          )}
          {pages.map((index, position) => (
            <div key={index} data-page-number={index + 1}
              className={pages.length === 1 ? 'gv-reader-cover' : position === 0 ? 'gv-reader-left' : 'gv-reader-right'}>
              <ScaledA4Page targetWidth={width} targetHeight={height}>
                {renderCataloguePageByIndex(index, { selectedRecId, onSelectRec, onNavigatePage })}
              </ScaledA4Page>
            </div>
          ))}
        </div>
      </div>
      <button type="button" onClick={onNext} disabled={!canGoNext} aria-label="Next page"
        className="hidden lg:flex absolute top-1/2 -translate-y-1/2 right-3 z-30 w-11 h-11 items-center justify-center border border-[#092653]/20 bg-white text-[#092653] hover:bg-[#092653] hover:text-white disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed">
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
});
