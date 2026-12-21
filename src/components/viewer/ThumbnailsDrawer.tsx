import React from 'react';
import { X } from 'lucide-react';
import { CATALOGUE_PAGES } from '../../data/catalogue';
import { renderCataloguePageByIndex } from '../catalogue/CataloguePagesRegistry';
import { ScaledA4Page } from '../catalogue/PageShell';

interface ThumbnailsDrawerProps {
  isOpen: boolean;
  currentPage: number;
  isPortrait: boolean;
  onSelectPage: (pageIndex: number) => void;
  onClose: () => void;
}

export const ThumbnailsDrawer: React.FC<ThumbnailsDrawerProps> = ({
  isOpen,
  currentPage,
  isPortrait,
  onSelectPage,
  onClose,
}) => {
  if (!isOpen) return null;

  const isPageActive = (idx: number) => {
    if (isPortrait || currentPage === 0 || currentPage === CATALOGUE_PAGES.length - 1) {
      return idx === currentPage;
    }
    const left = currentPage % 2 === 1 ? currentPage : currentPage - 1;
    const right = Math.min(CATALOGUE_PAGES.length - 1, left + 1);
    return idx === left || idx === right;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#092653]/35 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Page thumbnails navigation"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-[440px] h-full bg-[#F7F9F5] border-l border-[#092653]/15 shadow-2xl flex flex-col">
        <div className="px-6 py-4 bg-white border-b border-[#092653]/12 flex items-center justify-between shrink-0">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#62C900]">
              PAGE PREVIEWS
            </p>
            <h2 className="text-[16px] font-bold text-[#092653] mt-0.5">
              Catalogue Thumbnails
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close thumbnails panel"
            className="w-9 h-9 inline-flex items-center justify-center border border-[#092653]/15 text-[#092653] hover:bg-[#092653] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto gv-scroll p-3 sm:p-5">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
            {CATALOGUE_PAGES.map((meta) => {
              const active = isPageActive(meta.index);
              return (
                <button
                  key={meta.id}
                  type="button"
                  onClick={() => {
                    onSelectPage(meta.index);
                    onClose();
                  }}
                  aria-label={`Go to Page ${meta.pageNumber}: ${meta.title}`}
                  className={`group text-left bg-white p-2 sm:p-2.5 border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-[#62C900] min-w-0 overflow-hidden ${
                    active
                      ? 'border-[#62C900] ring-2 ring-[#62C900]/30'
                      : 'border-[#092653]/12 hover:border-[#092653]/45'
                  }`}
                >
                  <div className="mx-auto w-[118px] h-[167px] min-[390px]:w-[140px] min-[390px]:h-[198px] border border-[#092653]/10 overflow-hidden bg-white pointer-events-none flex items-center justify-center">
                    <div className="scale-[0.843] min-[390px]:scale-100 origin-center shrink-0">
                      <ScaledA4Page targetWidth={140} targetHeight={198}>
                        {renderCataloguePageByIndex(meta.index, { isPreview: true })}
                      </ScaledA4Page>
                    </div>
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="text-[10.5px] font-semibold text-[#092653] truncate">
                      {meta.title}
                    </span>
                    <span
                      className={`font-mono-gv text-[10px] font-bold shrink-0 ${
                        active ? 'text-[#62C900]' : 'text-[#142D4E]/60'
                      }`}
                    >
                      {String(meta.pageNumber).padStart(2, '0')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
};
