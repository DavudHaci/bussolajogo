import Link from "next/link";
import { getOperatorsByCategory, getPublishedOperators } from "@/lib/operators";
import { pageMetadata } from "@/lib/seo";
import { SRIJ } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { CommercialDisclosure } from "@/components/CommercialDisclosure";
import { OperatorExplorer } from "@/components/operators/OperatorExplorer";
import { SourceReferences } from "@/components/SourceReferences";
import { ExternalLink } from "@/components/ExternalLink";
import { ResponsibleGamblingPanel } from "@/components/ResponsibleGamblingPanel";

export const metadata = pageMetadata({
  title: "Apostas desportivas licenciadas em Portugal",
  description:
    "Operadores com licença SRIJ ativa para apostas desportivas à cota, licenças suspensas e regras sobre modalidades e competições autorizadas.",
  path: "/apostas-desportivas",
});

export default function SportsBettingPage() {
  const operators = getOperatorsByCategory("sports");
  const all = getPublishedOperators();
  const suspended = all.filter((o) =>
    o.licenceReferences.some((l) => l.categories.includes("sports") && l.status !== "ativa"),
  );
  const noLicence = all.filter((o) => !o.licenceReferences.some((l) => l.categories.includes("sports")));

  return (
    <>
      <PageHeader
        title="Apostas desportivas licenciadas em Portugal"
        eyebrow="Apostas desportivas"
        crumbs={[{ name: "Apostas desportivas", path: "/apostas-desportivas" }]}
        lead={
          <p>
            As apostas desportivas online autorizadas em Portugal são apostas à cota em que o jogador aposta contra a
            entidade exploradora. Exigem uma licença própria, distinta da licença de casino.
          </p>
        }
      />
      <div className="container-page mt-10 space-y-14">
        <section aria-labelledby="regras" className="max-w-3xl space-y-4 text-text-2">
          <h2 id="regras" className="text-2xl font-semibold text-text">
            O que está regulado
          </h2>
          <p>
            As regras de execução das apostas desportivas à cota constam do Regulamento n.º 903-A/2015, de 23 de
            dezembro. As apostas só podem incidir sobre as modalidades, competições e provas desportivas que constam de
            uma lista aprovada pela Comissão de Jogos, depois de ouvidas as federações desportivas com utilidade pública
            reconhecida.
          </p>
          <p>
            Essa lista define também os tipos e momentos das apostas e os tipos de resultados admitidos. Uma aposta sobre
            uma competição que não conste da lista não é permitida, mesmo num operador licenciado. A lista pode ser
            consultada em{" "}
            <ExternalLink href={SRIJ.urls.sportsCompetitions}>«Modalidades e competições» no website do SRIJ</ExternalLink>.
          </p>
          <p>
            Apostar não é uma forma de obter rendimento. O resultado de um evento desportivo é incerto e as perdas não
            podem ser recuperadas de forma fiável.
          </p>
        </section>

        <section aria-labelledby="lista-apostas">
          <h2 id="lista-apostas" className="text-2xl font-semibold text-text">
            Operadores com licença de apostas desportivas ativa
          </h2>
          <CommercialDisclosure className="my-5" />
          <OperatorExplorer operators={operators} showFilters={false} />
        </section>

        {suspended.length > 0 ? (
          <section aria-labelledby="suspensas" className="max-w-3xl">
            <h2 id="suspensas" className="text-2xl font-semibold text-text">
              Licenças de apostas desportivas suspensas a pedido da entidade
            </h2>
            <p className="mt-3 text-text-2">
              Os operadores seguintes têm licença de apostas desportivas, mas o registo do SRIJ indica que a exploração
              está temporariamente suspensa a pedido da própria entidade. Por isso não aparecem nesta categoria.
            </p>
            <ul className="mt-4 space-y-2">
              {suspended.map((o) => {
                const lic = o.licenceReferences.find((l) => l.categories.includes("sports"));
                return (
                  <li key={o.slug} className="card flex flex-wrap items-center justify-between gap-2 p-4">
                    <span>
                      <Link href={`/operadores/${o.slug}`} className="link font-semibold">
                        {o.brandName}
                      </Link>{" "}
                      <span className="text-text-2">— licença n.º {lic?.number}</span>
                    </span>
                    <span className="text-sm text-gold-light">Exploração temporariamente suspensa</span>
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}

        {noLicence.length > 0 ? (
          <p className="max-w-3xl text-sm text-text-2">
            Sem licença de apostas desportivas entre os operadores analisados: {noLicence.map((o) => o.brandName).join(", ")}.
          </p>
        ) : null}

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
