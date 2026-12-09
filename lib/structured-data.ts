import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

export type Crumb = { name: string; path: string };

/**
 * Dados estruturados limitados ao que é visível na página. Não são gerados
 * dados de Review nem AggregateRating.
 */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organizacao`,
    name: siteConfig.PUBLISHER_LEGAL_NAME ?? siteConfig.WEBSITE_NAME,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/icon-512.png"),
    ...(siteConfig.CONTACT_EMAIL ? { email: siteConfig.CONTACT_EMAIL } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${absoluteUrl("/")}#website`,
    name: siteConfig.WEBSITE_NAME,
    url: absoluteUrl("/"),
    inLanguage: "pt-PT",
    description: siteConfig.WEBSITE_DESCRIPTION,
    publisher: { "@id": `${absoluteUrl("/")}#organizacao` },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  publishedOn: string;
  updatedOn: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    inLanguage: "pt-PT",
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.publishedOn,
    dateModified: input.updatedOn,
    image: absoluteUrl("/brand/og-image.png"),
    author: { "@id": `${absoluteUrl("/")}#organizacao` },
    publisher: { "@id": `${absoluteUrl("/")}#organizacao` },
  };
}
