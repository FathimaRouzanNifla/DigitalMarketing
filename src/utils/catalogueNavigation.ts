import {
  CATALOGUE_PAGES,
  PACKAGE_RECOMMENDATIONS,
  type PackageRecommendationProfile,
} from '../data/catalogue';

export const MIN_ZOOM = 0.85;
export const MAX_ZOOM = 1.75;
export const ZOOM_STEP = 0.15;

export function clampZoom(zoom: number): number {
  const clamped = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, zoom));
  return Math.round(clamped * 100) / 100;
}

export function clampPageIndex(index: number, totalPages: number = CATALOGUE_PAGES.length): number {
  if (totalPages <= 0) return 0;
  return Math.min(totalPages - 1, Math.max(0, Math.floor(index)));
}

// Cover and back cover are standalone; inner pages share an even/odd spread.
export function getVisiblePageIndices(index: number, totalPages: number, isPortrait: boolean): number[] {
  const current = clampPageIndex(index, totalPages);
  if (isPortrait || current === 0 || current === totalPages - 1) return [current];
  const left = current % 2 === 1 ? current : current - 1;
  return left + 1 < totalPages - 1 ? [left, left + 1] : [left];
}

// Navigate once per visible spread, or one page at a time on phones.
export function stepPageIndex(
  index: number, direction: -1 | 1, totalPages: number, isPortrait: boolean,
): number {
  const visible = getVisiblePageIndices(index, totalPages, isPortrait);
  const target = direction === 1 ? visible[visible.length - 1] + 1 : visible[0] - 1;
  if (target < 0 || target >= totalPages) return index;
  return getVisiblePageIndices(target, totalPages, isPortrait)[0];
}

/**
 * Formats the visible page/spread label accurately for cover, two-page spreads,
 * back cover, and single-page portrait mode.
 */
export function getSpreadLabel(
  currentIndex: number,
  totalPages: number,
  isPortrait: boolean,
): string {
  const safeIndex = clampPageIndex(currentIndex, totalPages);
  const pageNum = safeIndex + 1;

  if (isPortrait || safeIndex === 0 || safeIndex === totalPages - 1) {
    return `Page ${pageNum} of ${totalPages}`;
  }

  // Index 1 & 2 form spread 1 (pages 2-3),
  // index 3 & 4 form spread 2 (pages 4-5), etc.
  const leftIndex = safeIndex % 2 === 1 ? safeIndex : safeIndex - 1;
  const rightIndex = Math.min(totalPages - 1, leftIndex + 1);

  if (leftIndex === rightIndex || rightIndex === totalPages - 1 && totalPages % 2 === 1) {
    return `Page ${leftIndex + 1} of ${totalPages}`;
  }

  return `Pages ${leftIndex + 1}–${rightIndex + 1} of ${totalPages}`;
}

export function getBookDimensions(
  viewportWidth: number,
  viewportHeight: number,
): { pageWidth: number; pageHeight: number; isPortrait: boolean } {
  const isPortrait = viewportWidth < 900;
  // Reserve room for quiet top/bottom bars and gentle margins
  const availableHeight = Math.max(360, viewportHeight - 138);
  const availableWidth = Math.max(280, viewportWidth - (isPortrait ? 32 : 128));

  // A4 aspect ratio = 210 : 297 (width / height = 0.70707)
  const A4_RATIO = 210 / 297;

  if (isPortrait) {
    let pageWidth = Math.min(availableWidth, availableHeight * A4_RATIO, 500);
    let pageHeight = pageWidth / A4_RATIO;
    if (pageHeight > availableHeight) {
      pageHeight = availableHeight;
      pageWidth = pageHeight * A4_RATIO;
    }
    return {
      pageWidth: Math.round(pageWidth),
      pageHeight: Math.round(pageHeight),
      isPortrait: true,
    };
  }

  // Spread mode: two A4 pages side-by-side
  const maxSingleWidthFromSpread = availableWidth / 2;
  let pageHeight = Math.min(availableHeight, maxSingleWidthFromSpread / A4_RATIO, 740);
  let pageWidth = pageHeight * A4_RATIO;

  if (pageWidth * 2 > availableWidth) {
    pageWidth = maxSingleWidthFromSpread;
    pageHeight = pageWidth / A4_RATIO;
  }

  return {
    pageWidth: Math.round(pageWidth),
    pageHeight: Math.round(pageHeight),
    isPortrait: false,
  };
}

export function getRecommendationById(id: string): PackageRecommendationProfile {
  return (
    PACKAGE_RECOMMENDATIONS.find((item) => item.id === id) ??
    PACKAGE_RECOMMENDATIONS[2] // Default highlight: Performance Growth
  );
}
