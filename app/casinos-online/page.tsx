import Link from "next/link";
import { Check, Minus } from "lucide-react";
import { getOperatorsByCategory, getPublishedOperators } from "@/lib/operators";
import { pageMetadata } from "@/lib/seo";
import { SRIJ } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { CommercialDisclosure } from "@/components/CommercialDisclosure";
import { OperatorExplorer } from "@/components/operators/OperatorExplorer";
import { SourceReferences } from "@/components/SourceReferences";
import { ResponsibleGamblingPanel } from "@/components/ResponsibleGamblingPanel";

export const metadata = pageMetadata({
  title: "Casinos online licenciados em Portugal",
  description:
    "Operadores com licença SRIJ ativa para jogos de fortuna ou azar e os tipos de jogo de casino que cada um está autorizado a explorar.",
  path: "/casinos-online",
});

const GAME_TYPES: { key: string; label: string; match: (g: string) => boolean }[] = [
  { key: "maquinas", label: "Jogos de máquinas", match: (g) => g.startsWith("jogos de máquinas") },
  { key: "roleta-fr", label: "Roleta francesa", match: (g) => g.startsWith("roleta francesa") },
  { key: "roleta-am", label: "Roleta americana", match: (g) => g.startsWith("roleta americana") },
  { key: "blackjack", label: "Blackjack/21", match: (g) => g.startsWith("blackjack") },
  { key: "banca", label: "Banca francesa", match: (g) => g.startsWith("banca francesa") },
  { key: "crash", label: "Saque ou crash", match: (g) => g.startsWith("saque ou crash") },
];

export default function CasinosPage() {
  const operators = getOperatorsByCategory("casino");
  const excluded = getPublishedOperators().filter((o) => !o.authorisedCategories.includes("casino"));

  return (
    <>
      <PageHeader
        title="Casinos online licenciados em Portugal"
        eyebrow="Casino online"
        crumbs={[{ name: "Casinos online", path: "/casinos-online" }]}
        lead={
          <p>
            Em Portugal, «casino online» corresponde à categoria legal de jogos de fortuna ou azar. Cada licença é
            emitida para tipos de jogo concretos, por isso dois casinos licenciados podem ter âmbitos muito diferentes.
          </p>
        }
      />
      <div className="container-page mt-10 space-y-14">
        <section aria-labelledby="tipos" className="max-w-3xl space-y-4 text-text-2">
          <h2 id="tipos" className="text-2xl font-semibold text-text">
            Que jogos de casino podem ser autorizados
          </h2>
          <p>
            O SRIJ enumera os tipos de jogos de fortuna ou azar cuja exploração online pode ser autorizada: bacará ponto
            e banca, banca francesa, blackjack/21, jogos de máquinas, várias modalidades de póquer, roleta americana,
            roleta francesa e saque ou crash. Cada tipo tem regras de execução fixadas em regulamento próprio — por
            exemplo, o Regulamento n.º 828/2015 para máquinas de jogo e o Regulamento n.º 308/2023 para saque ou crash.
          </p>
          <p>
            Tratamos o póquer numa página própria, porque tem regras e licenciamento específicos. Esta página foca-se
            nos restantes jogos de fortuna ou azar.
          </p>
        </section>

        <section aria-labelledby="matriz">
          <h2 id="matriz" className="text-2xl font-semibold text-text">
            Tipos de jogo autorizados por operador
          </h2>
          <p className="mt-2 max-w-3xl text-text-2">
            Matriz construída a partir da lista «Pode explorar» publicada pelo SRIJ para cada entidade. Um traço
            significa que o tipo de jogo não consta da lista autorizada.
          </p>
          <div className="table-wrap mt-5" role="region" aria-label="Matriz de jogos de casino autorizados (deslizável na horizontal)" tabIndex={0}>
            <table className="data-table min-w-[44rem]">
              <caption className="sr-only">Tipos de jogo de casino autorizados por operador, segundo o registo do SRIJ</caption>
              <thead>
                <tr>
                  <th scope="col">Operador</th>
                  {GAME_TYPES.map((t) => (
                    <th key={t.key} scope="col" className="text-center">
                      {t.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {operators.map((op) => {
                  const games = op.authorisedGames.map((g) => g.toLowerCase());
                  return (
                    <tr key={op.slug}>
                      <th scope="row">
                        <Link href={`/operadores/${op.slug}`} className="link">
                          {op.brandName}
                        </Link>
                      </th>
                      {GAME_TYPES.map((t) => {
                        const yes = games.some(t.match);
                        return (
                          <td key={t.key} className="text-center">
                            {yes ? (
                              <Check role="img" aria-label="Autorizado" className="mx-auto h-5 w-5 text-gold" />
                            ) : (
                              <Minus role="img" aria-label="Não autorizado" className="mx-auto h-5 w-5 text-muted" />
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="lista-casino">
          <h2 id="lista-casino" className="text-2xl font-semibold text-text">
            Operadores com licença de casino ativa
          </h2>
          <CommercialDisclosure className="my-5" />
          <OperatorExplorer operators={operators} showFilters={false} />
          {excluded.length > 0 ? (
            <p className="mt-5 text-sm text-text-2">
              Sem licença de jogos de fortuna ou azar para casino entre os operadores analisados:{" "}
              {excluded.map((o) => o.brandName).join(", ")}.
            </p>
          ) : null}
        </section>

        <SourceReferences
          sources={[
            { label: "SRIJ — Entidades licenciadas", url: SRIJ.urls.licensedOperators, accessedOn: "2026-12-09" },
            { label: "SRIJ — Jogos e apostas regulamentados", url: SRIJ.urls.regulatedGames, accessedOn: "2026-12-09" },
          ]}
        />
        <ResponsibleGamblingPanel />
      </div>
    </>
  );
}
