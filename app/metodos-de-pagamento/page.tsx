import Link from "next/link";
import { getPublishedOperators } from "@/lib/operators";
import { pageMetadata } from "@/lib/seo";
import { LEGISLATION, SRIJ } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { SourceReferences } from "@/components/SourceReferences";
import { NotConfirmed } from "@/components/operators/VerifiedValue";

export const metadata = pageMetadata({
  title: "Métodos de pagamento e levantamentos no jogo online",
  description:
    "Regras legais sobre instrumentos de pagamento, conta de jogador e levantamentos nos operadores licenciados em Portugal, e o estado da verificação por operador.",
  path: "/metodos-de-pagamento",
});

export default function PaymentsPage() {
  const operators = getPublishedOperators();
  return (
    <>
      <PageHeader
        title="Métodos de pagamento e levantamentos"
        eyebrow="Conta e pagamentos"
        crumbs={[{ name: "Métodos de pagamento", path: "/metodos-de-pagamento" }]}
        lead={
          <p>
            O que a lei exige aos operadores licenciados em matéria de pagamentos, e que informação já verificámos para
            cada operador.
          </p>
        }
      />
      <div className="container-page mt-10 space-y-14">
        <div className="prose-editorial max-w-3xl">
          <h2>Regras aplicáveis a todos os operadores licenciados</h2>
          <p>O Regime Jurídico dos Jogos e Apostas Online (RJO) estabelece, entre outras, as seguintes regras:</p>
          <ul>
            <li>
              <strong>Instrumentos de pagamento (artigo 42.º):</strong> apenas são admitidos instrumentos eletrónicos que
              utilizem moeda com curso legal em Portugal, fornecidos por prestadores de serviços de pagamento autorizados e
              que permitam identificar corretamente o ordenante.
            </li>
            <li>
              <strong>Proibição de crédito:</strong> os operadores, os seus órgãos sociais e trabalhadores estão proibidos
              de conceder empréstimos aos jogadores ou de disponibilizar mecanismos de empréstimo entre jogadores.
            </li>
            <li>
              <strong>Conta de jogador (artigo 40.º):</strong> uma conta por jogador e por website; nunca pode ter saldo
              negativo; só é movimentada por iniciativa do jogador; não são permitidas transferências entre jogadores.
            </li>
            <li>
              <strong>Levantamentos:</strong> o saldo só pode ser transferido para uma conta de pagamento indicada e
              titulada pelo jogador, que deve fornecer comprovativo dessa titularidade (artigo 38.º).
            </li>
            <li>
              <strong>Informação ao jogador (artigo 30.º):</strong> o website deve informar de forma clara, verdadeira,
              completa e atualizada sobre os instrumentos de pagamento admitidos.
            </li>
          </ul>
          <h2>Antes de depositar</h2>
          <p>
            Confirme nos termos do operador que métodos permitem levantamentos, se existem valores mínimos ou custos, que
            documentos podem ser pedidos e os prazos de processamento indicados. Os prazos indicados pelos operadores são
            estimativas e não garantias. Veja o guia{" "}
            <Link href="/guias/como-interpretar-condicoes-de-pagamento-e-levantamento">
              Como interpretar condições de pagamento e levantamento
            </Link>
            .
          </p>
          <p>
            Defina um limite de depósitos antes de começar e não deposite dinheiro destinado a despesas essenciais. O jogo
            não é uma forma de obter rendimento.
          </p>
        </div>

        <section aria-labelledby="por-operador">
          <h2 id="por-operador" className="text-2xl font-semibold text-text">
            Estado da verificação por operador
          </h2>
          <p className="mt-2 max-w-3xl text-text-2">
            Só publicamos métodos de pagamento depois de os verificarmos numa fonte oficial do operador, com data de
            consulta. Até lá, o campo aparece como «Não confirmado».
          </p>
          <div className="table-wrap mt-5" role="region" aria-label="Estado da verificação de pagamentos por operador" tabIndex={0}>
            <table className="data-table min-w-[36rem]">
              <caption className="sr-only">Métodos de pagamento e condições de levantamento por operador</caption>
              <thead>
                <tr>
                  <th scope="col">Operador</th>
                  <th scope="col">Métodos de pagamento</th>
                  <th scope="col">Condições de levantamento</th>
                </tr>
              </thead>
              <tbody>
                {operators.map((op) => (
                  <tr key={op.slug}>
                    <th scope="row">
                      <Link href={`/operadores/${op.slug}`} className="link">
                        {op.brandName}
                      </Link>
                    </th>
                    <td>{op.paymentMethods.status === "verificado" ? op.paymentMethods.value.join(", ") : <NotConfirmed />}</td>
                    <td>
                      {op.withdrawalConditions.status === "verificado" ? op.withdrawalConditions.value.join("; ") : <NotConfirmed />}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <SourceReferences
          sources={[
            { label: LEGISLATION.rjo.label, url: LEGISLATION.rjo.url, accessedOn: LEGISLATION.rjo.accessedOn },
            { label: "SRIJ — Direitos e deveres do jogador", url: SRIJ.urls.playerRights, accessedOn: "2026-12-09" },
          ]}
        />
      </div>
    </>
  );
}
