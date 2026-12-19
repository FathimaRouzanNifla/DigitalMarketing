import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND,
  CATALOGUE_PAGES,
  PACKAGES,
  PACKAGE_COMPARISON_ROWS,
  INTERNATIONAL_USD_STARTING_RATES,
  COUNTRY_SPECIFIC_PRICING,
  SOCIAL_MEDIA_SERVICES,
  SEO_SERVICES,
  ADVERTISING_SERVICES,
  BRANDING_SERVICES,
  ANALYTICS_SERVICES,
  OPTIONAL_ADDONS,
  COMMERCIAL_POLICIES,
  ADDITIONAL_CONDITIONS,
  PACKAGE_RECOMMENDATIONS,
} from '../data/catalogue';
import {
  clampPageIndex,
  clampZoom,
  getBookDimensions,
  getRecommendationById,
  getSpreadLabel,
} from './catalogueNavigation';

test('commercial catalogue data completeness matches source specification', () => {
  assert.equal(CATALOGUE_PAGES.length, 22);
  assert.equal(PACKAGES.length, 6);
  const expectedPricing = [
    { original: 'LKR 55,000', discount: '18.18%', final: 'LKR 45,000' },
    { original: 'LKR 100,000', discount: '25%', final: 'LKR 75,000' },
    { original: 'LKR 150,000', discount: '16.67%', final: 'LKR 125,000' },
    { original: 'LKR 250,000', discount: '26%', final: 'LKR 185,000' },
    { original: 'LKR 350,000', discount: '21.43%', final: 'LKR 275,000' },
    { original: 'LKR 500,000', discount: '20%', final: 'LKR 400,000' },
  ];
  expectedPricing.forEach((expected, index) => {
    assert.equal(PACKAGES[index].originalPriceLkr, expected.original);
    assert.equal(PACKAGES[index].discountPercent, expected.discount);
    assert.equal(PACKAGES[index].priceLkr, expected.final);
    assert.equal(PACKAGES[index].videoShootNote, 'Per video shoot: LKR 10,000 (10% off)');
  });
  assert.equal(PACKAGES[2].isRecommended, true);

  assert.equal(PACKAGE_COMPARISON_ROWS.length, 15);
  assert.equal(INTERNATIONAL_USD_STARTING_RATES.length, 6);
  assert.equal(COUNTRY_SPECIFIC_PRICING.length, 6);

  assert.equal(SOCIAL_MEDIA_SERVICES.length, 14);
  assert.equal(SEO_SERVICES.length, 19);
  assert.equal(ADVERTISING_SERVICES.length, 16);
  assert.equal(BRANDING_SERVICES.length, 10);
  assert.equal(ANALYTICS_SERVICES.length, 8);
  assert.equal(OPTIONAL_ADDONS.length, 14);
  assert.equal(COMMERCIAL_POLICIES.length, 14);
  assert.equal(ADDITIONAL_CONDITIONS.length, 5);
  assert.equal(PACKAGE_RECOMMENDATIONS.length, 6);

  assert.equal(BRAND.website, 'www.genvibesolutions.com');
  assert.equal(BRAND.phone, '+94 71 594 6881');
});

test('getSpreadLabel formats cover, 2-page spreads, back cover, and portrait mode', () => {
  assert.equal(getSpreadLabel(0, 22, false), 'Page 1 of 22');
  assert.equal(getSpreadLabel(1, 22, false), 'Pages 2–3 of 22');
  assert.equal(getSpreadLabel(2, 22, false), 'Pages 2–3 of 22');
  assert.equal(getSpreadLabel(4, 22, false), 'Pages 4–5 of 22');
  assert.equal(getSpreadLabel(21, 22, false), 'Page 22 of 22');

  assert.equal(getSpreadLabel(1, 22, true), 'Page 2 of 22');
  assert.equal(getSpreadLabel(4, 22, true), 'Page 5 of 22');
});

test('getBookDimensions preserves A4 aspect ratio and switches to portrait on mobile', () => {
  const desktop = getBookDimensions(1440, 900);
  assert.equal(desktop.isPortrait, false);
  assert.ok(desktop.pageWidth * 2 <= 1440);
  assert.ok(Math.abs(desktop.pageWidth / desktop.pageHeight - 210 / 297) < 0.02);

  const mobile = getBookDimensions(390, 844);
  assert.equal(mobile.isPortrait, true);
  assert.ok(mobile.pageWidth <= 390);
  assert.ok(Math.abs(mobile.pageWidth / mobile.pageHeight - 210 / 297) < 0.02);
});

test('clampZoom, clampPageIndex, and getRecommendationById behave deterministically', () => {
  assert.equal(clampZoom(0.2), 0.85);
  assert.equal(clampZoom(3.0), 1.75);
  assert.equal(clampZoom(1.15), 1.15);

  assert.equal(clampPageIndex(-3, 22), 0);
  assert.equal(clampPageIndex(99, 22), 21);

  assert.equal(getRecommendationById('rec-business').packageName, 'BUSINESS GROWTH');
  assert.equal(getRecommendationById('unknown').packageName, 'PERFORMANCE GROWTH');
});
