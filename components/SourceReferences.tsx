import { BookOpenCheck } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { formatDate } from "@/lib/format";

export type SourceItem = { label: string; url: string; publisher?: string; accessedOn?: string | null };

export function SourceReferences({
  sources,
  title = "Fontes e verificação",
  headingId = "fontes",
}: {
  sources: SourceItem[];
  title?: string;
  headingId?: string;
}) {
  return (
    <section aria-labelledby={headingId} className="card p-5 sm:p-6">
      <h2 id={headingId} className="flex items-center gap-2 font-display text-lg font-semibold text-text">
        <BookOpenCheck aria-hidden="true" className="h-5 w-5 text-gold" />
        {title}
      </h2>
      <ul className="mt-4 space-y-3 text-sm">
        {sources.map((s) => (
          <li key={s.url + s.label} className="text-text-2">
            <ExternalLink href={s.url}>{s.label}</ExternalLink>
            {s.publisher ? <span className="text-muted"> — {s.publisher}</span> : null}
            {s.accessedOn ? (
              <span className="block text-xs text-muted">
                Consultado em <time dateTime={s.accessedOn}>{formatDate(s.accessedOn)}</time>
              </span>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
