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
  SocialStarterPoster,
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
import {
  AdditionalVideoServicesPage,
  VideoProductionPackagesPage,
  VideoTermsPartOnePage,
  VideoTermsPartThreePage,
  VideoTermsPartTwoPage,
} from './VideoProductionPages';

export interface RenderPageOptions {
  selectedRecId?: string;
  onSelectRec?: (id: string) => void;
  onNavigatePage?: (pageIndex: number) => void;
  isPreview?: boolean;
}

/**
 * Renders any of the 28 individually art-directed A4 publication pages by 0-based index.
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
      return <SocialStarterPoster />;
    case 3:
      return <Package01Poster onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 4:
      return <Package02Poster onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 5:
      return <Package03Poster onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 6:
      return <Package04Poster onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 7:
      return <Package05Poster onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 8:
      return <Package06Poster onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 9:
      return <ComparisonPage onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
    case 10:
      return <InternationalPage />;
    case 11:
      return <SocialMediaServicesPage />;
    case 12:
      return <SeoServicesPartOnePage />;
    case 13:
      return <SeoServicesPartTwoPage />;
    case 14:
      return <AdvertisingServicesPage />;
    case 15:
      return <BrandingServicesPage />;
    case 16:
      return <AnalyticsServicesPage />;
    case 17:
      return <AddOnsPartOnePage />;
    case 18:
      return <AddOnsPartTwoPage />;
    case 19:
      return <VideoProductionPackagesPage />;
    case 20:
      return <AdditionalVideoServicesPage />;
    case 21:
      return <TermsPartOnePage />;
    case 22:
      return <TermsPartTwoPage />;
    case 23:
      return <VideoTermsPartOnePage />;
    case 24:
      return <VideoTermsPartTwoPage />;
    case 25:
      return <VideoTermsPartThreePage />;
    case 26:
      return (
        <RecommendationPage
          selectedRecId={options.selectedRecId}
          onSelectRec={options.onSelectRec}
          onNavigatePage={options.onNavigatePage}
          isPreview={options.isPreview}
        />
      );
    case 27:
      return <BackCoverPage />;
    default:
      return <CoverPage onNavigatePage={options.onNavigatePage} isPreview={options.isPreview} />;
  }
}
