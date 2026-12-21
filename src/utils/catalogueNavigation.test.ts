import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BRAND,
  CATALOGUE_PAGES,
  SOCIAL_STARTER_PACKAGE,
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
  SOCIAL_MEDIA_BULK_ORDERS,
  SEO_BULK_ORDERS,
  ADVERTISING_BULK_ORDERS,
  BRANDING_BULK_ORDERS,
  ANALYTICS_BULK_ORDERS,
  EMAIL_AUTOMATION_BULK_ORDERS,
  VIDEO_PRODUCTION_PACKAGES,
  ADDITIONAL_VIDEO_SERVICES,
  ADDITIONAL_VIDEO_CONDITIONS,
  VIDEO_PRODUCTION_TERMS,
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
  getVisiblePageIndices,
  stepPageIndex,
} from './catalogueNavigation';

test('commercial catalogue data completeness matches source specification', () => {
  assert.equal(CATALOGUE_PAGES.length, 28);
  assert.equal(CATALOGUE_PAGES.length % 2, 0);

  assert.equal(SOCIAL_STARTER_PACKAGE.name, 'SOCIAL STARTER');
  assert.equal(SOCIAL_STARTER_PACKAGE.priceLkr, 'LKR 29,900');
  assert.equal(SOCIAL_STARTER_PACKAGE.pageNumber, 3);
  assert.equal(SOCIAL_STARTER_PACKAGE.deliverables.length, 6);
  assert.equal(SOCIAL_STARTER_PACKAGE.included.length, 5);
  assert.equal(SOCIAL_STARTER_PACKAGE.notIncluded.length, 5);

  assert.equal(PACKAGES.length, 6);
  const expectedPricing = [
    { original: 'LKR 55,000', discount: '18.18%', final: 'LKR 45,000', page: 4 },
    { original: 'LKR 100,000', discount: '25%', final: 'LKR 75,000', page: 5 },
    { original: 'LKR 150,000', discount: '16.67%', final: 'LKR 125,000', page: 6 },
    { original: 'LKR 250,000', discount: '26%', final: 'LKR 185,000', page: 7 },
    { original: 'LKR 350,000', discount: '21.43%', final: 'LKR 275,000', page: 8 },
    { original: 'LKR 500,000', discount: '20%', final: 'LKR 400,000', page: 9 },
  ];
  expectedPricing.forEach((expected, index) => {
    assert.equal(PACKAGES[index].originalPriceLkr, expected.original);
    assert.equal(PACKAGES[index].discountPercent, expected.discount);
    assert.equal(PACKAGES[index].priceLkr, expected.final);
    assert.equal(PACKAGES[index].pageNumber, expected.page);
    assert.equal(PACKAGES[index].videoShootNote, 'See video shoot details (click here)');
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

  assert.equal(SOCIAL_MEDIA_BULK_ORDERS.length, 4);
  assert.deepEqual(SOCIAL_MEDIA_BULK_ORDERS[2], { service: '10 Social Media Captions', usd: '$75', lkr: '5,000' });
  assert.equal(SEO_BULK_ORDERS.length, 9);
  assert.deepEqual(SEO_BULK_ORDERS[3], { service: 'Technical SEO Audits – 3 Websites', usd: '$850', lkr: '85,000' });
  assert.equal(ADVERTISING_BULK_ORDERS.length, 5);
  assert.deepEqual(ADVERTISING_BULK_ORDERS[3], { service: '10 Ad Creatives', usd: '$120', lkr: '12,000' });
  assert.equal(BRANDING_BULK_ORDERS.length, 7);
  assert.deepEqual(BRANDING_BULK_ORDERS[5], { service: '5 Promotional Videos', usd: '$450', lkr: '45,000' });
  assert.equal(ANALYTICS_BULK_ORDERS.length, 8);
  assert.deepEqual(ANALYTICS_BULK_ORDERS[6], { service: 'Marketing Data Analysis – 3 Reports', usd: '$500', lkr: '50,000' });
  assert.equal(EMAIL_AUTOMATION_BULK_ORDERS.length, 8);
  assert.deepEqual(EMAIL_AUTOMATION_BULK_ORDERS[1], { service: 'Email Automation – 3 Workflows', usd: '$800', lkr: '80,000' });

  assert.equal(VIDEO_PRODUCTION_PACKAGES.length, 4);
  assert.equal(VIDEO_PRODUCTION_PACKAGES[0].priceLkr, '20,000');
  assert.equal(VIDEO_PRODUCTION_PACKAGES[1].priceLkr, '40,000');
  assert.equal(VIDEO_PRODUCTION_PACKAGES[2].priceLkr, '50,000');
  assert.equal(VIDEO_PRODUCTION_PACKAGES[3].priceLkr, 'Custom Quote');
  assert.equal(ADDITIONAL_VIDEO_SERVICES.length, 13);
  assert.equal(ADDITIONAL_VIDEO_CONDITIONS.length, 7);
  assert.equal(VIDEO_PRODUCTION_TERMS.length, 18);
  assert.equal(VIDEO_PRODUCTION_TERMS[7].table?.rows.length, 5);
  assert.equal(VIDEO_PRODUCTION_TERMS[10].table?.rows.length, 2);

  assert.equal(COMMERCIAL_POLICIES.length, 14);
  assert.equal(ADDITIONAL_CONDITIONS.length, 5);
  assert.equal(PACKAGE_RECOMMENDATIONS.length, 6);

  assert.equal(BRAND.website, 'www.genvibesolutions.com');
  assert.equal(BRAND.phone, '+94 71 594 6881');
});

test('getSpreadLabel formats cover, 2-page spreads, back cover, and portrait mode', () => {
  assert.equal(getSpreadLabel(0, 28, false), 'Page 1 of 28');
  assert.equal(getSpreadLabel(1, 28, false), 'Pages 2–3 of 28');
  assert.equal(getSpreadLabel(2, 28, false), 'Pages 2–3 of 28');
  assert.equal(getSpreadLabel(19, 28, false), 'Pages 20–21 of 28');
  assert.equal(getSpreadLabel(27, 28, false), 'Page 28 of 28');

  assert.equal(getSpreadLabel(1, 28, true), 'Page 2 of 28');
  assert.equal(getSpreadLabel(19, 28, true), 'Page 20 of 28');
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

  assert.equal(clampPageIndex(-3, 28), 0);
  assert.equal(clampPageIndex(99, 28), 27);

  assert.equal(getRecommendationById('rec-business').packageName, 'BUSINESS GROWTH');
  assert.equal(getRecommendationById('unknown').packageName, 'PERFORMANCE GROWTH');
});

test('all pages are reachable in both directions without animation queues', () => {
  assert.deepEqual(getVisiblePageIndices(0, 28, false), [0]);
  assert.deepEqual(getVisiblePageIndices(2, 28, false), [1, 2]);
  assert.deepEqual(getVisiblePageIndices(27, 28, false), [27]);
  let index = 0;
  const forward = [index];
  for (let i = 0; i < 28; i++) {
    const next = stepPageIndex(index, 1, 28, false);
    if (next === index) break;
    index = next;
    forward.push(index);
  }
  assert.deepEqual(forward, [0, 1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27]);
  for (let i = forward.length - 2; i >= 0; i--) {
    index = stepPageIndex(index, -1, 28, false);
    assert.equal(index, forward[i]);
  }
  for (let i = 0; i < 27; i++) assert.equal(stepPageIndex(i, 1, 28, true), i + 1);
  assert.equal(stepPageIndex(27, 1, 28, true), 27);
  assert.equal(stepPageIndex(2, -1, 28, false), 0);
});
