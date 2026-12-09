import Link from "next/link";
import type { Guide } from "@/data/guides";
import { PageHeader } from "@/components/PageHeader";
import { SourceReferences } from "@/components/SourceReferences";
import { JsonLd } from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/structured-data";
import { formatDate } from "@/lib/format";
import { guideSources, readingMinutes } from "@/lib/guides";

export function EditorialArticle({ guide, related }: { guide: Guide; related: Guide[] }) {
  const path = `/guias/${guide.slug}`;
  return (
    <article>
      <PageHeader
        title={guide.title}
        eyebrow={guide.topic}
        lead={<p>{guide.description}</p>}
        crumbs={[
          { name: "Guias", path: "/guias" },
          { name: guide.title, path },
        ]}
      >
        <p className="mt-5 text-sm text-muted">
          Publicado em <time dateTime={guide.publishedOn}>{formatDate(guide.publishedOn)}</time> · Atualizado em{" "}
          <time dateTime={guide.updatedOn}>{formatDate(guide.updatedOn)}</time> · Leitura de cerca de{" "}
          {readingMinutes(guide)} minutos
        </p>
      </PageHeader>

      <div className="container-page mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="prose-editorial max-w-3xl">
          {guide.sections.map((s) => (
            <section key={s.id} aria-labelledby={s.id}>
              <h2 id={s.id}>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list ? (
                <ul>
                  {s.list.map((li) => (
                    <li key={li}>{li}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
          <p className="!mt-10 rounded-xl border border-line bg-card p-4 text-sm">
            Este guia tem caráter informativo e não constitui aconselhamento jurídico. Não contém estratégias de jogo nem
            incentivos para jogar. Se o jogo lhe está a causar problemas, consulte a nossa página de{" "}
            <Link href="/jogo-responsavel">jogo responsável</Link>.
          </p>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start" aria-label="Informação complementar">
          <nav aria-label="Neste guia" className="card p-5">
            <p className="font-display text-base font-semibold text-text">Neste guia</p>
            <ol className="mt-3 space-y-1 text-sm">
              {guide.sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="inline-flex min-h-9 items-center text-text-2 no-underline hover:text-gold-light">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          {related.length > 0 ? (
            <nav aria-label="Guias relacionados" className="card p-5">
              <p className="font-display text-base font-semibold text-text">Guias relacionados</p>
              <ul className="mt-3 space-y-2 text-sm">
                {related.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/guias/${g.slug}`} className="link">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ) : null}
        </aside>
      </div>

      <div className="container-page mt-10 max-w-3xl lg:max-w-none">
        <div className="max-w-3xl">
          <SourceReferences sources={guideSources(guide)} title="Fontes oficiais citadas" />
        </div>
      </div>

      <JsonLd
        data={articleJsonLd({
          title: guide.title,
          description: guide.description,
          path,
          publishedOn: guide.publishedOn,
          updatedOn: guide.updatedOn,
        })}
      />
    </article>
  );
}
