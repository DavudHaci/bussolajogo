import { getOperatorsByCategory } from "@/lib/operators";
import { pageMetadata } from "@/lib/seo";
import { SRIJ } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { CommercialDisclosure } from "@/components/CommercialDisclosure";
import { OperatorExplorer } from "@/components/operators/OperatorExplorer";
import { SourceReferences } from "@/components/SourceReferences";
import { ResponsibleGamblingPanel } from "@/components/ResponsibleGamblingPanel";

export const metadata = pageMetadata({
  title: "Poker online licenciado em Portugal",
  description:
    "Operadores com licença SRIJ para póquer online, variantes autorizadas e o que significa o regime de liquidez partilhada.",
  path: "/poker-online",
});

export default function PokerPage() {
  const operators = getOperatorsByCategory("poker");
  return (
    <>
      <PageHeader
        title="Poker online licenciado em Portugal"
        eyebrow="Poker online"
        crumbs={[{ name: "Poker online", path: "/poker-online" }]}
        lead={
          <p>
            O póquer online integra a categoria de jogos de fortuna ou azar, mas só pode ser explorado quando a licença
            o inclui expressamente. Entre os operadores analisados, {operators.length} têm essa autorização.
          </p>
        }
      />
      <div className="container-page mt-10 space-y-14">
        <section aria-labelledby="variantes" className="max-w-3xl space-y-4 text-text-2">
          <h2 id="variantes" className="text-2xl font-semibold text-text">
            Variantes de póquer reguladas
          </h2>
          <p>Segundo o SRIJ, podem ser autorizadas as seguintes modalidades, cada uma com regulamento próprio:</p>
          <ul className="space-y-2">
            <li className="rounded-lg border border-line bg-card px-4 py-3">Póquer em modo de torneio — Regulamento n.º 810/2015, alterado pelos Regulamentos n.º 819/2016 e n.º 348/2021.</li>
            <li className="rounded-lg border border-line bg-card px-4 py-3">Póquer não bancado na variante «Hold’em» — Regulamento n.º 806/2015.</li>
            <li className="rounded-lg border border-line bg-card px-4 py-3">Póquer não bancado na variante «Omaha» — Regulamento n.º 811/2015.</li>
            <li className="rounded-lg border border-line bg-card px-4 py-3">Póquer sintético — Regulamento n.º 809/2015.</li>
            <li className="rounded-lg border border-line bg-card px-4 py-3">Póquer sem descarte — Regulamento n.º 803/2015.</li>
          </ul>
        </section>

        <section aria-labelledby="liquidez" className="max-w-3xl space-y-4 text-text-2">
          <h2 id="liquidez" className="text-2xl font-semibold text-text">
            Liquidez partilhada
          </h2>
          <p>
            Algumas licenças incluem a menção «incluindo em regime de liquidez partilhada». Esta autorização permite que
            mesas e torneios reúnam jogadores registados noutras jurisdições, nos termos fixados pela regulamentação.
            Os dois operadores apresentados abaixo têm esta autorização para torneios e para as variantes «Hold’em» e
            «Omaha».
          </p>
          <p>
            Para o jogador registado em Portugal, as regras de proteção mantêm-se: verificação de identidade, limites,
            autoexclusão e conta de jogador sujeitas ao regime português.
          </p>
        </section>

        <section aria-labelledby="lista-poker">
          <h2 id="lista-poker" className="text-2xl font-semibold text-text">
            Operadores com licença de póquer ativa
          </h2>
          <CommercialDisclosure className="my-5" />
          <OperatorExplorer operators={operators} showFilters={false} />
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
