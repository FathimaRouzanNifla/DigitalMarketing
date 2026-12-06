import React from 'react';
import {
  BackCoverPage,
  RecommendationPage,
  TermsPartOnePage,
  TermsPartTwoPage,
} from './ClosingPages';
import { ComparisonPage, InternationalPage } from './ComparisonAndIntlPages';
import { CoverPage, IntroPage } from './CoverAndIntroPages';
import {
  Package01Poster,
  Package02Poster,
  Package03Poster,
  Package04Poster,
  Package05Poster,
  Package06Poster,
} from './PackagePosters';
import {
  AddOnsPartOnePage,
  AddOnsPartTwoPage,
  AdvertisingServicesPage,
  AnalyticsServicesPage,
  BrandingServicesPage,
  SeoServicesPartOnePage,
  SeoServicesPartTwoPage,
  SocialMediaServicesPage,
} from './ServiceCatalogPages';

export interface RenderPageOptions {
  selectedRecId?: string;
  onSelectRec?: (id: string) => void;
  onNavigatePage?: (pageIndex: number) => void;
  isPreview?: boolean;
}

/**
 * Renders any of the 22 individually art-directed A4 publication pages by 0-based index.
 */
export function renderCataloguePageByIndex(
  index: number,
  options: RenderPageOptions = {},
): React.ReactNode {
  switch (index) {
    case 0:
      return <CoverPage onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 1:
      return <IntroPage onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 2:
      return <Package01Poster />;
    case 3:
      return <Package02Poster />;
    case 4:
      return <Package03Poster />;
    case 5:
      return <Package04Poster />;
    case 6:
      return <Package05Poster />;
    case 7:
      return <Package06Poster />;
    case 8:
      return <ComparisonPage />;
    case 9:
      return <InternationalPage />;
    case 10:
      return <SocialMediaServicesPage />;
    case 11:
      return <SeoServicesPartOnePage />;
    case 12:
      return <SeoServicesPartTwoPage />;
    case 13:
      return <AdvertisingServicesPage />;
    case 14:
      return <BrandingServicesPage />;
    case 15:
      return <AnalyticsServicesPage />;
    case 16:
      return <AddOnsPartOnePage />;
    case 17:
      return <AddOnsPartTwoPage />;
    case 18:
      return <TermsPartOnePage />;
    case 19:
      return <TermsPartTwoPage />;
    case 20:
      return (
        <RecommendationPage
          selectedRecId={options.selectedRecId}
          onSelectRec={options.onSelectRec}
          onNavigatePage={options.onNavigatePage}
          isPreview={options.isPreview}
        />
      );
    case 21:
      return <BackCoverPage />;
    default:
      return <CoverPage onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
  }
}
