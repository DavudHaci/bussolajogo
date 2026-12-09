import Link from "next/link";
import { getPublishedOperators } from "@/lib/operators";
import { LICENCE_STATUS_LABELS } from "@/lib/operator-labels";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { SRIJ, LEGISLATION } from "@/config/official-resources";
import { srijRegisterSnapshot, SRIJ_REGISTER_SNAPSHOT_DATE } from "@/data/srij-register-snapshot";
import { PageHeader } from "@/components/PageHeader";
import { SourceReferences } from "@/components/SourceReferences";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: "Licenças SRIJ: como funcionam e como verificar",
  description:
    "Como funciona o licenciamento do jogo online em Portugal, como ler uma licença SRIJ e a lista de entidades licenciadas consultada no registo oficial.",
  path: "/licencas-srij",
});

export default function LicencesPage() {
  const operators = getPublishedOperators();
  return (
    <>
      <PageHeader
        title="Licenças SRIJ: como funcionam e como verificar"
        eyebrow="Licenças"
        crumbs={[{ name: "Licenças SRIJ", path: "/licencas-srij" }]}
        lead={
          <p>
            Em Portugal, só as entidades licenciadas pelo Serviço de Regulação e Inspeção de Jogos podem explorar jogos e
            apostas online. Esta página explica como funcionam as licenças e como as pode confirmar.
          </p>
        }
      />
      <div className="container-page mt-10 space-y-14">
        <div className="prose-editorial max-w-3xl">
          <h2>Enquadramento</h2>
          <p>
            O licenciamento do jogo online está previsto no {LEGISLATION.rjo.label}. As licenças são atribuídas pelo SRIJ,
            no âmbito do Turismo de Portugal, I.P., a entidades que demonstrem idoneidade, capacidade técnica e capacidade
            económica e financeira, e que tenham o seu sistema técnico de jogo certificado e homologado.
          </p>
          <h2>Dois tipos de licença relevantes</h2>
          <ul>
            <li>
              <strong>Apostas desportivas à cota</strong>, em que o jogador aposta contra a entidade exploradora, sobre
              as modalidades e competições aprovadas pela Comissão de Jogos.
            </li>
            <li>
              <strong>Jogos de fortuna ou azar</strong>, emitidas para tipos de jogo concretos — por exemplo, jogos de
              máquinas, roleta francesa ou póquer em modo de torneio — e alargáveis por averbamento.
            </li>
          </ul>
          <p>
            Existem também licenças de bingo e de apostas hípicas. Nenhum dos operadores atualmente analisados neste
            website detém licença de apostas hípicas.
          </p>
          <h2>Como ler o registo</h2>
          <p>Para cada marca, o registo do SRIJ indica:</p>
          <ul>
            <li>a marca e o domínio do website licenciado;</li>
            <li>a entidade exploradora (a empresa titular da licença);</li>
            <li>os tipos de jogos e apostas que pode explorar;</li>
            <li>as licenças, numeradas, e os respetivos averbamentos (novos jogos, prorrogações, alterações de marca, domínio ou sede);</li>
            <li>notas sobre exploração temporariamente suspensa, quando aplicável.</li>
          </ul>
          <p>
            Para um passo a passo, consulte o guia{" "}
            <Link href="/guias/como-verificar-uma-licenca-srij">Como verificar uma licença SRIJ</Link>.
          </p>
        </div>

        <section aria-labelledby="licencas-analisadas">
          <h2 id="licencas-analisadas" className="text-2xl font-semibold text-text">
            Licenças dos operadores analisados
          </h2>
          <p className="mt-2 text-text-2">Transcrição do registo do SRIJ consultado em {formatDate(SRIJ_REGISTER_SNAPSHOT_DATE)}.</p>
          <div className="table-wrap mt-5" role="region" aria-label="Licenças dos operadores analisados (deslizável na horizontal)" tabIndex={0}>
            <table className="data-table min-w-[44rem]">
              <caption className="sr-only">Licenças SRIJ dos operadores analisados</caption>
              <thead>
                <tr>
                  <th scope="col">Operador</th>
                  <th scope="col">Entidade exploradora</th>
                  <th scope="col">Licença</th>
                  <th scope="col">Tipo</th>
                  <th scope="col">Estado</th>
                  <th scope="col">Averbamentos</th>
                </tr>
              </thead>
              <tbody>
                {operators.flatMap((op) =>
                  op.licenceReferences.map((l, i) => (
                    <tr key={`${op.slug}-${l.number}`}>
                      {i === 0 ? (
                        <th scope="row" rowSpan={op.licenceReferences.length}>
                          <Link href={`/operadores/${op.slug}`} className="link">
                            {op.brandName}
                          </Link>
                        </th>
                      ) : null}
                      {i === 0 ? <td rowSpan={op.licenceReferences.length}>{op.legalEntity}</td> : null}
                      <td className="font-mono text-text">n.º {l.number}</td>
                      <td>{l.licenceType}</td>
                      <td>{LICENCE_STATUS_LABELS[l.status]}</td>
                      <td>{l.endorsements.length}</td>
                    </tr>
                  )),
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="registo-titulo" id="registo" className="scroll-mt-6">
          <h2 id="registo-titulo" className="text-2xl font-semibold text-text">
            Todas as entidades no registo do SRIJ
          </h2>
          <p className="mt-2 max-w-3xl text-text-2">
            Para ajudar a reconhecer domínios legais, reproduzimos a lista de marcas e domínios publicada pelo SRIJ em{" "}
            {formatDate(SRIJ_REGISTER_SNAPSHOT_DATE)} ({srijRegisterSnapshot.length} marcas). Só as marcas assinaladas têm
            ficha editorial neste website; as restantes ainda não foram analisadas. A lista pode ter mudado: confirme sempre
            no <ExternalLink href={SRIJ.urls.licensedOperators}>registo oficial</ExternalLink>.
          </p>
          <div className="table-wrap mt-5" role="region" aria-label="Tabela de entidades no registo do SRIJ (deslizável na horizontal)" tabIndex={0}>
            <table className="data-table min-w-[40rem]">
              <caption className="sr-only">Marcas e domínios no registo do SRIJ</caption>
              <thead>
                <tr>
                  <th scope="col">Marca</th>
                  <th scope="col">Domínio</th>
                  <th scope="col">Entidade exploradora</th>
                  <th scope="col">Ficha neste website</th>
                </tr>
              </thead>
              <tbody>
                {srijRegisterSnapshot.map((e) => (
                  <tr key={e.brand}>
                    <th scope="row">{e.brand}</th>
                    <td className="font-mono text-sm">{e.domain}</td>
                    <td>
                      {e.entity}
                      {e.note ? <span className="mt-1 block text-xs text-gold-light">{e.note}</span> : null}
                    </td>
                    <td>
                      {e.coveredSlug ? (
                        <Link href={`/operadores/${e.coveredSlug}`} className="link">
                          Ver ficha
                        </Link>
                      ) : (
                        <span className="text-muted">Ainda não analisada</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <SourceReferences
          sources={[
            { label: "SRIJ — Entidades licenciadas", url: SRIJ.urls.licensedOperators, accessedOn: "2026-12-09" },
            { label: "SRIJ — Jogos e apostas regulamentados", url: SRIJ.urls.regulatedGames, accessedOn: "2026-12-09" },
            { label: LEGISLATION.rjo.label, url: LEGISLATION.rjo.url, accessedOn: LEGISLATION.rjo.accessedOn },
          ]}
        />
      </div>
    </>
  );
}
