import Link from "next/link";
import { getAllGuides, readingMinutes } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import type { Guide } from "@/data/guides";

export const metadata = pageMetadata({
  title: "Guias sobre jogo online licenciado em Portugal",
  description:
    "Guias editoriais sobre licenças SRIJ, verificação de identidade, pagamentos, reclamações, limites de depósito, autoexclusão e apoio ao jogador.",
  path: "/guias",
});

const TOPIC_ORDER: Guide["topic"][] = [
  "Licenças",
  "Proteção do jogador",
  "Conta e pagamentos",
  "Direitos e reclamações",
  "Transparência",
];

export default function GuidesPage() {
  const guides = getAllGuides();
  return (
    <>
      <PageHeader
        title="Guias"
        eyebrow="Informação editorial"
        crumbs={[{ name: "Guias", path: "/guias" }]}
        lead={
          <p>
            Guias originais, baseados em fontes oficiais, para compreender a regulação, os seus direitos como jogador e os
            mecanismos de proteção. Não publicamos estratégias de jogo, prognósticos nem incentivos para jogar.
          </p>
        }
      />
      <div className="container-page mt-10 space-y-12">
        {TOPIC_ORDER.map((topic) => {
          const items = guides.filter((g) => g.topic === topic);
          if (items.length === 0) return null;
          const id = `tema-${topic.toLowerCase().replace(/[^a-z]+/g, "-")}`;
          return (
            <section key={topic} aria-labelledby={id}>
              <h2 id={id} className="text-2xl font-semibold text-text">
                {topic}
              </h2>
              <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guias/${g.slug}`}
                      className="card flex h-full flex-col p-5 no-underline transition-colors hover:border-gold/60"
                    >
                      <h3 className="text-lg font-semibold text-text">{g.title}</h3>
                      <p className="mt-2 flex-1 text-sm text-text-2">{g.description}</p>
                      <p className="mt-4 text-xs text-muted">Leitura de cerca de {readingMinutes(g)} minutos</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
