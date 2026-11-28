import { site } from "@/data/site";
import { absoluteUrl } from "./env";

/** JSON-LD builders (schema.org). Kept as plain objects; rendered by <JsonLd>. */

export const ORG_ID = absoluteUrl("/#organization");

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: site.address.street,
  addressLocality: site.address.locality,
  addressRegion: site.address.region,
  postalCode: site.address.postalCode,
  addressCountry: site.address.country,
};

const areaServed = site.areaServed.map((name) => ({ "@type": "AdministrativeArea", name }));

/** Full TravelAgency (a LocalBusiness subtype) for the home page. */
export function travelAgencySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": ORG_ID,
    name: site.name,
    description: site.description,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/opengraph-image"),
    telephone: site.phone,
    email: site.email,
    priceRange: site.priceRange,
    address: postalAddress,
    areaServed,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.phone,
      contactType: "customer service",
      availableLanguage: ["id"],
      areaServed: "ID",
    },
  };
}

/** Compact provider reference used inside Service/Article on inner pages. */
export function providerRef() {
  return {
    "@type": "TravelAgency",
    "@id": ORG_ID,
    name: site.name,
    url: absoluteUrl("/"),
    telephone: site.phone,
    address: postalAddress,
  };
}

export type Crumb = { name: string; path: string };

export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

type OfferInput = {
  name?: string;
  price: number;
  path: string;
  unitText?: string;
  availability?: "InStock" | "LimitedAvailability" | "SoldOut";
  validFrom?: string;
  availabilityEnds?: string;
  inventoryLevel?: number;
};

export function offer({ name, price, path, unitText, availability = "InStock", validFrom, availabilityEnds, inventoryLevel }: OfferInput) {
  return {
    "@type": "Offer",
    ...(name ? { name } : {}),
    price: price.toFixed(2),
    priceCurrency: "IDR",
    url: absoluteUrl(path),
    availability: `https://schema.org/${availability}`,
    ...(validFrom ? { validFrom } : {}),
    ...(availabilityEnds ? { availabilityEnds } : {}),
    ...(inventoryLevel !== undefined
      ? { inventoryLevel: { "@type": "QuantitativeValue", value: inventoryLevel } }
      : {}),
    ...(unitText
      ? {
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: price.toFixed(2),
            priceCurrency: "IDR",
            unitText,
          },
        }
      : {}),
  };
}

type ServiceInput = {
  name: string;
  description: string;
  serviceType: string;
  path: string;
  areaServed?: string[];
  offers: ReturnType<typeof offer> | ReturnType<typeof offer>[];
};

export function serviceSchema({ name, description, serviceType, path, areaServed: areas, offers }: ServiceInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType,
    url: absoluteUrl(path),
    provider: providerRef(),
    areaServed: (areas ?? site.areaServed).map((n) => ({ "@type": "AdministrativeArea", name: n })),
    offers,
  };
}

type ArticleInput = {
  headline: string;
  description: string;
  path: string;
  image: string;
  datePublished: string;
  dateModified: string;
  author: string;
};

export function articleSchema({ headline, description, path, image, datePublished, dateModified, author }: ArticleInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(path) },
    image: [absoluteUrl(image)],
    datePublished: `${datePublished}T08:00:00+07:00`,
    dateModified: `${dateModified}T08:00:00+07:00`,
    inLanguage: "id-ID",
    author: { "@type": "Organization", name: author, url: absoluteUrl("/") },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: absoluteUrl("/"),
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
    },
  };
}
