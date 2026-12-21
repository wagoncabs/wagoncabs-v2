/**
 * JSON-LD "structured data" that tells search engines what the business and each page are.
 * Every function returns a plain object; the SeoHead component prints it into the page.
 */
import { siteInfo } from "../data/siteInfo";
import type { BreadcrumbItem, FaqItem } from "../types/content";
import { toAbsoluteUrl } from "./urls";

const SCHEMA_CONTEXT = "https://schema.org";
const businessId = `${toAbsoluteUrl("/")}#business`;

export function buildLocalBusinessSchema() {
  const { postalAddress } = siteInfo;

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "AutoRental",
    "@id": businessId,
    name: siteInfo.businessName,
    description: siteInfo.tagline,
    url: toAbsoluteUrl("/"),
    telephone: siteInfo.phoneInternational,
    email: siteInfo.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: postalAddress.streetAddress,
      addressLocality: postalAddress.city,
      postalCode: postalAddress.postalCode,
      addressCountry: postalAddress.countryCode,
    },
    areaServed: { "@type": "City", name: postalAddress.city },
    hasMap: siteInfo.googleMapsLink,
  };
}

interface AboutPageDetails {
  path: string;
  title: string;
  description: string;
}

export function buildAboutPageSchema({
  path,
  title,
  description,
}: AboutPageDetails) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "AboutPage",
    "@id": `${toAbsoluteUrl(path)}#webpage`,
    url: toAbsoluteUrl(path),
    name: title,
    description,
    isPartOf: {
      "@type": "WebSite",
      name: siteInfo.businessName,
      url: toAbsoluteUrl("/"),
    },
    about: { "@id": businessId },
  };
}

export function buildBreadcrumbSchema(breadcrumbs: BreadcrumbItem[]) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((breadcrumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: breadcrumb.name,
      item: toAbsoluteUrl(breadcrumb.path),
    })),
  };
}

export function buildFaqSchema(faqItems: FaqItem[]) {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: faqItems.map((faqItem) => ({
      "@type": "Question",
      name: faqItem.question,
      acceptedAnswer: { "@type": "Answer", text: faqItem.answer },
    })),
  };
}
