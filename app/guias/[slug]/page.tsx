import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { EditorialArticle } from "@/components/EditorialArticle";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGuides().map((g) => ({ slug: g.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    description: guide.description,
    path: `/guias/${guide.slug}`,
    type: "article",
    publishedTime: guide.publishedOn,
    modifiedTime: guide.updatedOn,
  });
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();
  const related = getAllGuides()
    .filter((g) => g.slug !== guide.slug && g.topic === guide.topic)
    .slice(0, 3);
  return <EditorialArticle guide={guide} related={related} />;
}
