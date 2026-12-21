import React from 'react';
import { useDialogFocus } from '../../utils/useDialogFocus';
import { ArrowRight, X } from 'lucide-react';
import { TOC_SHORTCUTS } from '../../data/catalogue';

interface TocDrawerProps {
  isOpen: boolean;
  currentPage: number;
  onSelectPage: (pageIndex: number) => void;
  onClose: () => void;
}

export const TocDrawer: React.FC<TocDrawerProps> = ({
  isOpen,
  currentPage,
  onSelectPage,
  onClose,
}) => {
  const dialogRef = useDialogFocus(isOpen);
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-start bg-[#092653]/35 backdrop-blur-[2px] no-print"
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label="Table of contents navigation"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-[380px] h-full bg-white border-r border-[#092653]/15 shadow-2xl flex flex-col">
        <div className="px-6 py-4 bg-[#092653] text-white flex items-center justify-between shrink-0">
          <div>
            <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[#8BD93B]">
              PUBLICATION INDEX
            </p>
            <h2 className="text-[16px] font-bold text-white mt-0.5">
              Table of Contents
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close table of contents"
            className="w-9 h-9 inline-flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#092653] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto gv-scroll px-5 py-4" aria-label="Catalogue sections">
          <ul className="divide-y divide-[#092653]/10">
            {TOC_SHORTCUTS.map((item) => {
              const isCurrent = item.pageIndex === currentPage;
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectPage(item.pageIndex);
                      onClose();
                    }}
                    className={`w-full py-3 px-2 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      isCurrent
                        ? 'bg-[#F7F9F5] text-[#092653]'
                        : 'hover:bg-[#F7F9F5]/80 text-[#142D4E]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <ArrowRight
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isCurrent ? 'text-[#62C900]' : 'text-[#092653]/35'
                        }`}
                      />
                      <span
                        className={`text-[13px] truncate ${
                          isCurrent ? 'font-bold text-[#092653]' : 'font-medium'
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <span className="font-mono-gv text-[11px] font-semibold text-[#62C900] shrink-0">
                      {item.pageLabel}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="px-6 py-3.5 bg-[#F7F9F5] border-t border-[#092653]/10 text-[11px] text-[#4B5E7A] shrink-0">
          Use Left / Right keyboard arrows, drag page corners, or tap any section above.
        </div>
      </aside>
    </div>
  );
};
