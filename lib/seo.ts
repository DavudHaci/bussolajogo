import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function absoluteUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.WEBSITE_DOMAIN}${clean}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Usar `true` apenas quando o título já inclui o nome do website. */
  absoluteTitle?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.WEBSITE_NAME}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "pt_PT",
      siteName: siteConfig.WEBSITE_NAME,
      title: fullTitle,
      description,
      url: path,
      images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: siteConfig.WEBSITE_NAME }],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/brand/og-image.png"],
    },
  };
}
