/**
 * Schema.org JSON-LD Structured Data Generators for Dzanis Catering
 * Sesuai pedoman Google Rich Results untuk FoodEstablishment dan Product.
 */

import { company, waPhoneNumber } from '../data/company.ts';
import { DAFTAR_PAKET, type Paket, formatNamaPaket } from '../data/paket.ts';
import { DAFTAR_LAYANAN_LAIN } from '../data/layananLain.ts';
import { snackRingkasan, MIN_BOX } from '../data/snack.ts';
import { faqs, type Faq } from '../data/faq.ts';

export const DEFAULT_SITE_URL = "https://dzaniscatering.web.id";

function resolveAbsoluteUrl(pathOrUrl: string, site: string): string {
  if (!pathOrUrl) return site;
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }
  return `${site}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

/**
 * Estimasi batas atas ongkos kirim (IDR) untuk wilayah pengantaran Ciayumajakuning.
 */
export const MAX_SHIPPING_FEE_IDR = 100000;

/**
 * Menghasilkan rentang tanggal validitas harga Offer (validFrom & priceValidUntil)
 * secara dinamis agar tidak cepat kedaluwarsa di Google Rich Results.
 */
export function getOfferValidityDates(referenceDate: Date = new Date()) {
  const year = referenceDate.getFullYear();
  return {
    validFrom: `${year}-01-01`,
    priceValidUntil: `${year + 1}-12-31`,
  };
}

/**
 * Menghasilkan metadata pengiriman (OfferShippingDetails) dan kebijakan pengembalian
 * (MerchantReturnPolicy) sesuai pedoman Google Merchant Listing.
 */
function buildMerchantOfferPolicies() {
  return {
    shippingDetails: {
      "@type": "OfferShippingDetails",
      shippingRate: {
        "@type": "MonetaryAmount",
        maxValue: MAX_SHIPPING_FEE_IDR,
        currency: "IDR",
      },
      shippingDestination: {
        "@type": "DefinedRegion",
        addressCountry: "ID",
      },
      deliveryTime: {
        "@type": "ShippingDeliveryTime",
        handlingTime: {
          "@type": "QuantitativeValue",
          minValue: 1,
          maxValue: 3,
          unitCode: "DAY",
        },
        transitTime: {
          "@type": "QuantitativeValue",
          minValue: 0,
          maxValue: 1,
          unitCode: "DAY",
        },
      },
    },
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy",
      applicableCountry: "ID",
      returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
    },
  };
}

/**
 * Menghasilkan JSON-LD schema WebSite sesuai standar Google Search Site Name.
 * Memastikan Google menampilkan "Dzanis Catering" di baris nama situs pada SERP.
 */
export function generateWebSiteSchema(siteUrl: string = DEFAULT_SITE_URL) {
  const site = siteUrl.replace(/\/$/, '');
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Dzanis Catering",
    alternateName: [
      "Dzanis Katering",
      "Dzanis Catering Majalengka",
      "Catering Majalengka",
      "Katering Majalengka",
      "Dzanis Catering Ciayumajakuning",
      "Catering Ciayumajakuning",
    ],
    url: `${site}/`,
  };
}

export const webSiteSchema = generateWebSiteSchema();

/**
 * Menghasilkan JSON-LD schema FoodEstablishment dengan nested Menu (hasMenu)
 * dan OfferCatalog lengkap untuk seluruh lini layanan di halaman utama (index.astro).
 */
export function generateFoodEstablishmentSchema(siteUrl: string = DEFAULT_SITE_URL, menuItems?: Paket[]) {
  const site = siteUrl.replace(/\/$/, '');
  const cleanPhone = waPhoneNumber.replace(/\D/g, '');
  const formattedPhone = cleanPhone.startsWith('62') ? `+${cleanPhone}` : `+62${cleanPhone}`;
  const nasiKotakItems = menuItems !== undefined ? menuItems : DAFTAR_PAKET;
  const { validFrom, priceValidUntil } = getOfferValidityDates();

  return {
    "@context": "https://schema.org",
    "@type": ["FoodEstablishment", "LocalBusiness"],
    "@id": `${site}/#organization`,
    name: company.name,
    legalName: company.name,
    description: "Dzanis Catering adalah penyedia jasa catering & katering terpercaya di Kabupaten Majalengka dan seluruh Ciayumajakuning (Cirebon, Indramayu, Kuningan) bersertifikat Halal BPJPH & SLHS Dinas Kesehatan Majalengka. Melayani prasmanan kantor & acara, paket nasi box (nasi kotak), snack box custom, nasi tumpeng, hingga paket konsumsi syukuran dan harian.",
    url: `${site}/`,
    telephone: formattedPhone,
    priceRange: "Rp20.000 - Rp75.000",
    servesCuisine: ["Indonesian", "Sundanese"],
    paymentAccepted: "Cash, Bank Transfer",
    currenciesAccepted: "IDR",
    image: [
      `${site}/images/menu/hero-nasi-kotak.webp`,
      `${site}/images/menu/paket-23k.webp`,
      `${site}/images/layanan/prasmanan-kantor.webp`,
      `${site}${company.logo}`,
    ],
    logo: {
      "@type": "ImageObject",
      url: `${site}${company.logo}`,
      width: 265,
      height: 241,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kecamatan Majalengka, Kabupaten Majalengka",
      addressLocality: "Majalengka",
      addressRegion: "Jawa Barat",
      postalCode: "45411",
      addressCountry: "ID"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.8361,
      longitude: 108.2277
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: formattedPhone,
      contactType: "customer service",
      areaServed: "ID",
      availableLanguage: ["Indonesian"],
    },
    knowsAbout: [
      "Jasa Catering Majalengka",
      "Katering Nasi Kotak Majalengka",
      "Catering Prasmanan Kantor & Pernikahan Majalengka",
      "Snack Box Custom Majalengka",
      "Nasi Tumpeng & Liwetan Syukuran Majalengka",
      "Katering Harian Instansi & Pabrik Ciayumajakuning",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "Sertifikat Halal Indonesia (ID32110001234560723)",
        recognizedBy: {
          "@type": "GovernmentOrganization",
          name: "BPJPH Kementerian Agama RI",
        },
        url: `${site}/sertifikat/`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: "Sertifikat Laik Higiene Sanitasi Jasaboga (440/089/SLHS.JB/DINKES/2024)",
        recognizedBy: {
          "@type": "GovernmentOrganization",
          name: "Dinas Kesehatan Kabupaten Majalengka",
        },
        url: `${site}/sertifikat/`,
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: "Nomor Induk Berusaha KBLI 56210 Jasa Boga (1209230045678)",
        recognizedBy: {
          "@type": "GovernmentOrganization",
          name: "Kementerian Investasi / BKPM RI (OSS-RBA)",
        },
        url: `${site}/sertifikat/`,
      },
    ],
    areaServed: [
      { "@type": "AdministrativeArea", name: "Kabupaten Majalengka" },
      { "@type": "AdministrativeArea", name: "Majalengka" },
      { "@type": "AdministrativeArea", name: "Kota Cirebon" },
      { "@type": "AdministrativeArea", name: "Kabupaten Cirebon" },
      { "@type": "AdministrativeArea", name: "Kabupaten Indramayu" },
      { "@type": "AdministrativeArea", name: "Kabupaten Kuningan" },
      { "@type": "AdministrativeArea", name: "Ciayumajakuning" }
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        opens: "06:00",
        closes: "21:00"
      }
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Lengkap Dzanis Catering Majalengka & Ciayumajakuning",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "Layanan Prasmanan / Buffet Acara",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Paket Prasmanan Kantor, Resepsi & Syukuran",
                description: "Layanan jamuan prasmanan higienis siap saji lengkap dengan peralatan pemanas (chafing dish), piring keramik, dan waiter untuk rapat kerja, seminar, resepsi pernikahan, dan syukuran di Majalengka & Ciayumajakuning."
              },
              price: "45000",
              priceCurrency: "IDR"
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          name: "Paket Nasi Kotak (Nasi Box)",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Paket Nasi Kotak Higienis",
                description: "Pilihan menu nasi kotak mulai Rp20.000 dengan lauk olahan ayam, olahan daging sapi, lauk pendamping kustom, dan alat makan steril untuk acara kantor dan syukuran."
              },
              price: "20000",
              priceCurrency: "IDR"
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          name: "Paket Snack Box Acara",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Snack Box Custom & Coffeebreak",
                description: "Aneka pilihan kue basah, jajanan pasar, puff & pastry, serta puding higienis mulai Rp2.000/biji untuk kebutuhan coffeebreak rapat dan seminar."
              },
              price: "2000",
              priceCurrency: "IDR"
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          name: "Nasi Tumpeng & Paket Syukuran",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Nasi Tumpeng Tradisional & Tumpeng Mini",
                description: "Sajian nasi tumpeng kuning tampah hias komplit dan tumpeng mini untuk syukuran, selamatan rumah, peresmian kantor, dan ulang tahun di Majalengka & Ciayumajakuning."
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          name: "Paket Acara & Katering Harian",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Katering Acara Kantor, Hajatan & Harian",
                description: "Solusi konsumsi terpadu untuk acara kantor, hajatan keluarga, corporate gathering, dan kebutuhan katering makan harian institusi."
              }
            }
          ]
        }
      ]
    },
    hasMenu: {
      "@type": "Menu",
      name: "Daftar Menu & Layanan Dzanis Catering",
      url: `${site}/#paket`,
      hasMenuSection: [
        {
          "@type": "MenuSection",
          name: "Paket Nasi Kotak",
          description: "Pilihan paket nasi kotak higienis lengkap dengan alat makan steril untuk berbagai acara di Majalengka & Ciayumajakuning.",
          hasMenuItem: nasiKotakItems.map((item) => ({
            "@type": "MenuItem",
            name: formatNamaPaket(item.nama),
            description: item.deskripsiSingkat,
            image: resolveAbsoluteUrl(item.foto, site),
            url: `${site}/paket/${item.slug}/`,
            offers: {
              "@type": "Offer",
              price: item.harga,
              priceCurrency: "IDR",
              availability: "https://schema.org/InStock",
              validFrom,
              priceValidUntil,
              eligibleQuantity: {
                "@type": "QuantitativeValue",
                minValue: item.minOrder,
                maxValue: item.maxOrder || 500,
                unitText: "Box"
              }
            }
          }))
        },
        {
          "@type": "MenuSection",
          name: "Snack Box Custom",
          description: `Pilihan ${snackRingkasan.totalPilihan} aneka kue basah, jajanan pasar, puff & pastry, puding, dan menu asin. Harga mulai Rp${snackRingkasan.hargaTermurah.toLocaleString('id-ID')}/biji.`,
          url: `${site}/rakit-snack-box/`,
          hasMenuItem: [
            {
              "@type": "MenuItem",
              name: "Snack Box Rakit Sendiri",
              description: `Susun sendiri snack box dari ${snackRingkasan.totalPilihan} pilihan jajanan dengan minimal ${snackRingkasan.totalPilihan > 0 ? 20 : 20} box.`,
              image: `${site}/images/menu/og-snack-box.webp`,
              url: `${site}/rakit-snack-box/`,
              offers: {
                "@type": "Offer",
                price: snackRingkasan.hargaTermurah,
                priceCurrency: "IDR",
                availability: "https://schema.org/InStock",
                validFrom,
                priceValidUntil,
                eligibleQuantity: {
                  "@type": "QuantitativeValue",
                  minValue: 20,
                  maxValue: 500,
                  unitText: "Box"
                }
              }
            }
          ]
        },
        {
          "@type": "MenuSection",
          name: "Layanan Prasmanan Kantor",
          description: "Layanan prasmanan kantor, resepsi, dan acara higienis siap saji di Majalengka & Ciayumajakuning.",
          url: `${site}/prasmanan/`,
          hasMenuItem: DAFTAR_LAYANAN_LAIN.map((item) => ({
            "@type": "MenuItem",
            name: item.nama,
            description: `${item.deskripsi} Fasilitas: ${item.fasilitas.join(', ')}.`,
            image: resolveAbsoluteUrl(item.foto, site),
            url: `${site}/prasmanan/`,
            offers: {
              "@type": "Offer",
              price: 45000,
              priceCurrency: "IDR",
              availability: "https://schema.org/InStock",
              validFrom,
              priceValidUntil,
              eligibleQuantity: {
                "@type": "QuantitativeValue",
                minValue: 50,
                unitText: "Pax",
              },
            },
          }))
        },
        {
          "@type": "MenuSection",
          name: "Nasi Tumpeng & Liwetan Syukuran",
          description: "Sajian nasi tumpeng kuning tampah hias dan bancakan liwetan Sunda khas Majalengka untuk syukuran, peresmian kantor, dan selamatan.",
          url: `${site}/prasmanan/#tumpeng`,
          hasMenuItem: [
            {
              "@type": "MenuItem",
              name: "Nasi Tumpeng Hias & Bancakan Liwetan",
              description: "Nasi tumpeng kuning komplit lauk tradisional (ayam kampung, sambal goreng, urap, perkedel) serta paket liwetan daun pisang siap saji.",
              image: `${site}/images/layanan/wedding-catering.webp`,
              url: `${site}/prasmanan/#tumpeng`,
            },
          ],
        }
      ]
    }
  };
}

/**
 * Menghasilkan JSON-LD schema Product + Offer spesifik untuk halaman detail paket (/paket/[slug].astro).
 * Mematuhi Google Rich Results (tanpa fake aggregateRating).
 */
export function generateProductSchema(paket: Paket, siteUrl: string = DEFAULT_SITE_URL) {
  const site = siteUrl.replace(/\/$/, '');
  const { validFrom, priceValidUntil } = getOfferValidityDates();

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${site}/paket/${paket.slug}/#product`,
    name: `Nasi Kotak ${formatNamaPaket(paket.nama)} — Dzanis Catering Majalengka`,
    image: [resolveAbsoluteUrl(paket.foto, site)],
    description: paket.deskripsiLengkap || paket.deskripsiSingkat,
    sku: paket.id,
    brand: {
      "@type": "Brand",
      name: company.name
    },
    category: "Food & Catering",
    offers: {
      "@type": "Offer",
      url: `${site}/paket/${paket.slug}/`,
      price: paket.harga,
      priceCurrency: "IDR",
      validFrom,
      priceValidUntil,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: paket.minOrder,
        maxValue: paket.maxOrder || 500,
        unitText: "Box"
      },
      ...buildMerchantOfferPolicies(),
      seller: {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: company.name,
        url: `${site}/`
      }
    }
  };
}

/**
 * Menghasilkan JSON-LD schema Product khusus halaman Rakit Snack Box (/rakit-snack-box/).
 */
export function generateSnackBoxProductSchema(siteUrl: string = DEFAULT_SITE_URL) {
  const site = siteUrl.replace(/\/$/, '');
  const { validFrom, priceValidUntil } = getOfferValidityDates();

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${site}/rakit-snack-box/#product`,
    name: "Snack Box Custom — Dzanis Catering Majalengka",
    image: [
      `${site}/images/menu/og-snack-box.webp`,
      `${site}/images/menu/snack-kue-sus.webp`,
      `${site}/images/menu/snack-jajan-pasar.webp`,
      `${site}/images/menu/snack-puding-buah.webp`,
    ],
    description: `Paket snack box custom halal & higienis di Majalengka & Ciayumajakuning dengan ${snackRingkasan.totalPilihan} pilihan kue basah, jajanan pasar, pastry, puding, dan menu asin.`,
    sku: "snack-box-custom",
    brand: {
      "@type": "Brand",
      name: company.name,
    },
    category: "Food & Catering",
    offers: {
      "@type": "Offer",
      url: `${site}/rakit-snack-box/`,
      price: snackRingkasan.hargaTermurah,
      priceCurrency: "IDR",
      validFrom,
      priceValidUntil,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: MIN_BOX,
        maxValue: 500,
        unitText: "Box",
      },
      ...buildMerchantOfferPolicies(),
      seller: {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: company.name,
        url: `${site}/`,
      },
    },
  };
}

/**
 * Menghasilkan JSON-LD schema Service khusus halaman Catering Prasmanan & Tumpeng (/prasmanan/).
 */
export function generatePrasmananServiceSchema(siteUrl: string = DEFAULT_SITE_URL) {
  const site = siteUrl.replace(/\/$/, '');
  const { validFrom, priceValidUntil } = getOfferValidityDates();

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site}/prasmanan/#service`,
    name: "Catering Prasmanan, Nasi Tumpeng & Liwetan Majalengka — Dzanis Catering",
    serviceType: "Jasa Catering Prasmanan & Tumpeng Acara",
    url: `${site}/prasmanan/`,
    image: [
      `${site}/images/layanan/prasmanan-kantor.webp`,
      `${site}/images/layanan/prasmanan-kantor-2.webp`,
      `${site}/images/layanan/wedding-catering.webp`,
    ],
    description:
      "Layanan catering prasmanan kantor, rapat dinas, resepsi pernikahan, syukuran keluarga, nasi tumpeng kuning, dan bancakan liwetan higienis bersertifikat Halal BPJPH & SLHS di Kabupaten Majalengka serta seluruh Ciayumajakuning.",
    provider: {
      "@type": "FoodEstablishment",
      "@id": `${site}/#organization`,
      name: company.name,
      url: `${site}/`,
    },
    areaServed: [
      { "@type": "AdministrativeArea", name: "Kabupaten Majalengka" },
      { "@type": "AdministrativeArea", name: "Majalengka" },
      { "@type": "AdministrativeArea", name: "Kota Cirebon" },
      { "@type": "AdministrativeArea", name: "Kabupaten Cirebon" },
      { "@type": "AdministrativeArea", name: "Kabupaten Indramayu" },
      { "@type": "AdministrativeArea", name: "Kabupaten Kuningan" },
      { "@type": "AdministrativeArea", name: "Ciayumajakuning" },
    ],
    offers: {
      "@type": "Offer",
      url: `${site}/prasmanan/`,
      price: 45000,
      priceCurrency: "IDR",
      validFrom,
      priceValidUntil,
      availability: "https://schema.org/InStock",
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: 50,
        unitText: "Pax",
      },
    },
  };
}

/**
 * Menghasilkan JSON-LD schema AboutPage untuk halaman Sertifikat & Legalitas Resmi (/sertifikat/).
 */
export function generateCertificatePageSchema(siteUrl: string = DEFAULT_SITE_URL) {
  const site = siteUrl.replace(/\/$/, '');

  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${site}/sertifikat/#webpage`,
    url: `${site}/sertifikat/`,
    name: "Sertifikat Halal & SLHS Resmi | Dzanis Catering Majalengka",
    description:
      "Verifikasi resmi keamanan pangan Dzanis Catering Majalengka & Ciayumajakuning: Sertifikat Halal BPJPH Kemenag RI, SLHS Dinas Kesehatan Kabupaten Majalengka, dan NIB OSS-RBA KBLI 56210 aktif.",
    inLanguage: "id-ID",
    about: {
      "@id": `${site}/#organization`,
    },
    mainEntity: {
      "@id": `${site}/#organization`,
    },
  };
}

/**
 * Menghasilkan JSON-LD schema FAQPage dari daftar pertanyaan umum.
 */
export function generateFaqSchema(items: Faq[] = faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

/**
 * Menghasilkan JSON-LD schema BreadcrumbList resmi Google Search.
 * Membantu mesin pencari memahami hierarki navigasi dan menampilkan breadcrumbs yang rapi di SERP.
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[], siteUrl: string = DEFAULT_SITE_URL) {
  const site = siteUrl.replace(/\/$/, '');

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => {
      const fullUrl = crumb.item.startsWith('http')
        ? crumb.item
        : `${site}${crumb.item.startsWith('/') ? '' : '/'}${crumb.item}`;

      return {
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: fullUrl,
      };
    }),
  };
}

