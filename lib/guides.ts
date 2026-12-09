import { guides, type Guide } from "@/data/guides";
import { sourceById } from "@/config/official-resources";

export function getAllGuides(): Guide[] {
  return guides;
}

export function getGuideBySlug(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export function guideSources(guide: Guide) {
  return guide.sourceIds.map((id) => sourceById(id));
}

export function guideWordCount(guide: Guide): number {
  const text = guide.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])]).join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

export function readingMinutes(guide: Guide): number {
  return Math.max(2, Math.round(guideWordCount(guide) / 200));
}
