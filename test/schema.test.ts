import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { DAFTAR_PAKET } from '../src/data/paket.ts';
import {
  MAX_SHIPPING_FEE_IDR,
  generateCertificatePageSchema,
  generateFaqSchema,
  generateFoodEstablishmentSchema,
  generatePrasmananServiceSchema,
  generateProductSchema,
  generateSnackBoxProductSchema,
  getOfferValidityDates,
} from '../src/utils/schema.ts';

test('generateProductSchema includes Merchant Listing offer fields without fake reviews', () => {
  const paket = DAFTAR_PAKET[0];
  const schema = generateProductSchema(paket);
  const { offers } = schema;

  const currentYear = new Date().getFullYear();
  assert.match(offers.validFrom, /^\d{4}-01-01$/);
  assert.match(offers.priceValidUntil, /^\d{4}-12-31$/);
  assert.equal(offers.validFrom, `${currentYear}-01-01`);
  assert.equal(offers.priceValidUntil, `${currentYear + 1}-12-31`);
  assert.ok(offers.priceValidUntil > offers.validFrom);

  assert.equal(offers.shippingDetails['@type'], 'OfferShippingDetails');
  assert.equal(offers.shippingDetails.shippingRate['@type'], 'MonetaryAmount');
  assert.equal(offers.shippingDetails.shippingRate.maxValue, MAX_SHIPPING_FEE_IDR);
  assert.equal(offers.shippingDetails.shippingRate.currency, 'IDR');
  assert.equal('value' in offers.shippingDetails.shippingRate, false);
  assert.equal('minValue' in offers.shippingDetails.shippingRate, false);

  assert.equal(offers.shippingDetails.shippingDestination.addressCountry, 'ID');
  assert.equal('addressRegion' in offers.shippingDetails.shippingDestination, false);

  assert.equal(offers.shippingDetails.deliveryTime.handlingTime.unitCode, 'DAY');
  assert.equal(offers.shippingDetails.deliveryTime.handlingTime.minValue, 1);
  assert.equal(offers.shippingDetails.deliveryTime.handlingTime.maxValue, 3);
  assert.equal(offers.shippingDetails.deliveryTime.transitTime.unitCode, 'DAY');
  assert.equal(offers.shippingDetails.deliveryTime.transitTime.minValue, 0);
  assert.equal(offers.shippingDetails.deliveryTime.transitTime.maxValue, 1);

  assert.equal(offers.hasMerchantReturnPolicy.applicableCountry, 'ID');
  assert.equal(
    offers.hasMerchantReturnPolicy.returnPolicyCategory,
    'https://schema.org/MerchantReturnNotPermitted',
  );

  assert.equal('review' in schema, false);
  assert.equal('aggregateRating' in schema, false);
});

test('generateFoodEstablishmentSchema uses official Schema.org types, complete PostalAddress, E-E-A-T credentials, and dynamic validity dates', () => {
  const schema = generateFoodEstablishmentSchema();
  const currentYear = new Date().getFullYear();
  const expectedValidFrom = `${currentYear}-01-01`;
  const expectedValidUntil = `${currentYear + 1}-12-31`;

  assert.deepEqual(schema['@type'], ['FoodEstablishment', 'LocalBusiness']);
  assert.ok(schema.address.streetAddress.includes('Majalengka'));
  assert.equal(schema.address.postalCode, '45411');
  assert.equal(schema.areaServed[0].name, 'Kabupaten Majalengka');
  assert.ok(Array.isArray(schema.hasCredential) && schema.hasCredential.length >= 3);
  assert.ok(schema.image.every((img: string) => !img.endsWith('.jpg')), 'Schema images must use optimized WebP/PNG');

  const nasiKotakItems = schema.hasMenu.hasMenuSection[0].hasMenuItem;
  assert.ok(nasiKotakItems.length > 0);
  for (const item of nasiKotakItems) {
    if (!('offers' in item) || !item.offers) {
      assert.fail('Expected offers on Nasi Kotak menu item');
    }
    assert.equal(item.offers.validFrom, expectedValidFrom);
    assert.equal(item.offers.priceValidUntil, expectedValidUntil);
  }

  const snackItem = schema.hasMenu.hasMenuSection[1].hasMenuItem[0];
  if (!('offers' in snackItem) || !snackItem.offers) {
    assert.fail('Expected offers on Snack Box menu item');
  }
  assert.equal(snackItem.offers.validFrom, expectedValidFrom);
  assert.equal(snackItem.offers.priceValidUntil, expectedValidUntil);
});

test('getOfferValidityDates rolls validity window forward dynamically by year', () => {
  const validity2027 = getOfferValidityDates(new Date('2027-06-15T00:00:00Z'));
  assert.deepEqual(validity2027, {
    validFrom: '2027-01-01',
    priceValidUntil: '2028-12-31',
  });
});

test('generateFaqSchema emits valid FAQPage JSON-LD with enriched local & B2B FAQs', () => {
  const schema = generateFaqSchema();
  assert.equal(schema['@type'], 'FAQPage');
  assert.ok(Array.isArray(schema.mainEntity));
  assert.ok(schema.mainEntity.length >= 7);
  for (const q of schema.mainEntity) {
    assert.equal(q['@type'], 'Question');
    assert.ok(q.name.length > 0);
    assert.equal(q.acceptedAnswer['@type'], 'Answer');
    assert.ok(q.acceptedAnswer.text.length > 0);
  }
});

test('generateSnackBoxProductSchema, generatePrasmananServiceSchema, and generateCertificatePageSchema emit compliant schemas', () => {
  const snackSchema = generateSnackBoxProductSchema();
  assert.equal(snackSchema['@type'], 'Product');
  assert.equal(snackSchema.offers.url, 'https://dzaniscatering.web.id/rakit-snack-box/');
  assert.equal(snackSchema.offers.seller['@id'], 'https://dzaniscatering.web.id/#organization');
  assert.ok(snackSchema.image[0].endsWith('/images/menu/og-snack-box.webp'));
  assert.equal('review' in snackSchema, false);
  assert.equal('aggregateRating' in snackSchema, false);

  const prasmananSchema = generatePrasmananServiceSchema();
  assert.equal(prasmananSchema['@type'], 'Service');
  assert.equal(prasmananSchema.url, 'https://dzaniscatering.web.id/prasmanan/');
  assert.equal(prasmananSchema.provider['@id'], 'https://dzaniscatering.web.id/#organization');
  assert.equal(prasmananSchema.areaServed[0].name, 'Kabupaten Majalengka');
  assert.equal(prasmananSchema.offers.price, 45000);
  assert.equal(prasmananSchema.offers.eligibleQuantity.minValue, 50);

  const certPageSchema = generateCertificatePageSchema();
  assert.equal(certPageSchema['@type'], 'AboutPage');
  assert.equal(certPageSchema.url, 'https://dzaniscatering.web.id/sertifikat/');
  assert.equal(certPageSchema.mainEntity['@id'], 'https://dzaniscatering.web.id/#organization');
});

test('generateProductSchema preserves external https image URLs without double-origin prefix', () => {
  const externalPhotoUrl = 'https://dzaniez-back.ethiodeploy.app/uploads/paket-custom.webp';
  const customPkg = {
    ...DAFTAR_PAKET[0],
    foto: externalPhotoUrl,
  };
  const productSchema = generateProductSchema(customPkg);
  assert.deepEqual(productSchema.image, [externalPhotoUrl]);

  const foodSchema = generateFoodEstablishmentSchema(undefined, [customPkg]);
  assert.equal(foodSchema.hasMenu.hasMenuSection[0].hasMenuItem[0].image, externalPhotoUrl);
});

test('SEO asset & built output hygiene: lightweight vector favicon, trailing-slash canonicals, and /prasmanan/ in sitemap', () => {
  const faviconPath = path.resolve('public/favicon.svg');
  const faviconSize = fs.statSync(faviconPath).size;
  assert.ok(faviconSize < 5000, `favicon.svg must be < 5KB pure vector SVG, got ${faviconSize} bytes`);
  const faviconSvg = fs.readFileSync(faviconPath, 'utf8');
  assert.doesNotMatch(faviconSvg, /data:image\/png;base64/i, 'favicon.svg must not embed heavy base64 raster');

  const distDir = path.resolve('dist');
  if (fs.existsSync(distDir)) {
    const sitemapXml = fs.readFileSync(path.join(distDir, 'sitemap-0.xml'), 'utf8');
    assert.match(sitemapXml, /https:\/\/dzaniscatering\.web\.id\/prasmanan\//);
    assert.match(sitemapXml, /https:\/\/dzaniscatering\.web\.id\/rakit-snack-box\//);
    assert.match(sitemapXml, /https:\/\/dzaniscatering\.web\.id\/sertifikat\//);

    const prasmananHtml = fs.readFileSync(path.join(distDir, 'prasmanan/index.html'), 'utf8');
    assert.match(prasmananHtml, /rel="canonical" href="https:\/\/dzaniscatering\.web\.id\/prasmanan\/"/);
    assert.match(prasmananHtml, /og:image:width/);
  }
});
