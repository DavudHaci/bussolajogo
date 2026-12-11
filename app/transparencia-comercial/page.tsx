import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { getPublishedOperators } from "@/lib/operators";
import { COMMERCIAL_STATUS_LABELS } from "@/lib/operator-labels";import { LegalPageLayout } from "@/components/legal/LegalPageLayout";

export const metadata = pageMetadata({
  title: "Transparência comercial",
  description:
    "Como este website se financia, que relações comerciais existem com operadores e de que forma podem ou não influenciar a apresentação da informação.",
  path: "/transparencia-comercial",
});

export default function CommercialTransparencyPage() {
  const operators = getPublishedOperators();
  const relationships = siteConfig.AFFILIATE_RELATIONSHIPS;
  return (
    <LegalPageLayout
      title="Transparência comercial"
      crumbs={[{ name: "Transparência comercial", path: "/transparencia-comercial" }]}
      updatedOn="2026-12-09"
    >
      <h2>Natureza do website</h2>
      <p>
        Este website é um guia editorial sobre operadores de jogos e apostas online licenciados em Portugal. Não exploramos
        jogos de fortuna ou azar, não aceitamos apostas, não recebemos pagamentos de jogadores e não gerimos contas de
        jogadores. Não somos um website oficial nem um parceiro do SRIJ.
      </p>
      <h2>Modelo de financiamento</h2>
      <p>
        O modelo previsto é a afiliação: o editor pode receber uma comissão de um operador licenciado quando um leitor segue
        uma ligação comercial identificada. As comissões podem assumir a forma de pagamento por registo (CPA), partilha de
        receitas ou modelo híbrido, consoante o acordo.
      </p>
      <h2>Relações comerciais atuais</h2>
      {relationships.length === 0 ? (
        <p>
          <strong>À data da última atualização, não existe nenhuma relação comercial confirmada com os operadores apresentados
          neste website, e nenhuma ficha contém ligações de afiliação.</strong>{" "}
          {siteConfig.AFFILIATE_RELATIONSHIPS_CONFIRMED_BY_OWNER
            ? "O editor confirmou a inexistência de acordos comerciais."
            : "O estado de cada operador está assinalado como «Não confirmado» até o editor confirmar formalmente a existência ou inexistência de acordos."}
        </p>
      ) : (
        <ul>
          {relationships.map((r) => (
            <li key={r.operatorId}>
              {r.operatorId}: {r.programmeName} ({r.compensationModel}), verificado em {r.agreementVerifiedOn}.{" "}
              {r.influencesOrdering ? "Este acordo influencia a apresentação." : "Este acordo não influencia a ordem nem a inclusão."}
            </li>
          ))}
        </ul>
      )}
      <div className="table-wrap" role="region" aria-label="Estado da relação comercial por operador" tabIndex={0}>
        <table className="data-table">
          <caption className="sr-only">Estado da relação comercial por operador</caption>
          <thead>
            <tr>
              <th scope="col">Operador</th>
              <th scope="col">Estado da relação comercial</th>
              <th scope="col">Ligação comercial</th>
            </tr>
          </thead>
          <tbody>
            {operators.map((op) => (
              <tr key={op.slug}>
                <th scope="row">{op.brandName}</th>
                <td>{COMMERCIAL_STATUS_LABELS[op.commercialRelationshipStatus]}</td>
                <td>{op.authorisedAffiliateUrl ? "Sim, identificada como patrocinada" : "Não"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2>O que as relações comerciais não alteram</h2>
      <ul>
        <li>A inclusão de um operador depende exclusivamente da verificação da licença no registo do SRIJ.</li>
        <li>As categorias dependem exclusivamente de licenças ativas.</li>
        <li>A ordem predefinida é alfabética.</li>
        <li>Não existem pontuações, classificações nem posições pagas.</li>
        <li>A informação não verificada continua a aparecer como «Não confirmado», qualquer que seja a relação comercial.</li>
      </ul>
      <p>
        Se, no futuro, alguma relação comercial passar a influenciar a inclusão, a ordem ou a apresentação, isso será
        divulgado nesta página e junto da lista de operadores antes de produzir efeitos.
      </p>
      <h2>Regras para ligações comerciais</h2>
      <ul>
        <li>Só são publicadas com relação de afiliação ativa e documentada.</li>
        <li>O destino final tem de ser o domínio licenciado do operador em Portugal.</li>
        <li>São marcadas com o atributo <code>rel=&quot;sponsored&quot;</code> e identificadas visualmente como comerciais.</li>
        <li>Não há redirecionamentos automáticos, páginas intermédias enganosas nem identificadores de acompanhamento inventados.</li>
        <li>O editor não promove serviços de jogo de que seja proprietário.</li>
      </ul>
      <h2>Parâmetros de origem nas ligações para operadores</h2>
      <p>
        As ligações para os domínios licenciados dos operadores incluem parâmetros UTM (<code>utm_source</code>,{" "}
        <code>utm_medium</code>, <code>utm_campaign</code>, <code>utm_content</code> e <code>utm_id</code>) definidos pelo
        editor. Servem apenas para identificar este website e a campanha como origem da visita. Não são ligações de
        afiliação, não geram comissões e não transmitem dados pessoais sobre si. O destino é sempre o domínio licenciado
        do operador, sem redirecionamentos intermédios.
      </p>
      <p>
        Ver também <Link href="/metodologia">Metodologia</Link> e o guia{" "}
        <Link href="/guias/como-identificamos-e-divulgamos-relacoes-comerciais">Como identificamos e divulgamos relações comerciais</Link>.
      </p>
    </LegalPageLayout>
  );
}
