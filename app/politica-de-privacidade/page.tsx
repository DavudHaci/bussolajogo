import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { CNPD } from "@/config/official-resources";
import { CONSENT_COOKIE_NAME, CONSENT_COOKIE_MAX_AGE_DAYS } from "@/data/cookies";
import { LegalPageLayout, Pending } from "@/components/legal/LegalPageLayout";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: "Política de privacidade",
  description:
    "Que dados pessoais são tratados neste website, para que finalidades, com que fundamento, durante quanto tempo e como exercer os seus direitos.",
  path: "/politica-de-privacidade",
});

export default function PrivacyPage() {
  const c = siteConfig;
  return (
    <LegalPageLayout
      title="Política de privacidade"
      crumbs={[{ name: "Política de privacidade", path: "/politica-de-privacidade" }]}
      updatedOn="2026-12-09"
      hasPendingInformation={!c.DATA_CONTROLLER || !c.HOSTING_PROVIDER}
    >
      <p>
        Esta política descreve os tratamentos de dados pessoais efetivamente realizados neste website, nos termos do
        Regulamento Geral sobre a Proteção de Dados (RGPD) e da legislação portuguesa aplicável. O website foi desenhado
        para tratar o mínimo de dados possível: não tem contas de utilizador, formulários, newsletter, ferramentas de
        medição de audiência nem publicidade ativa.
      </p>

      <h2>Responsável pelo tratamento</h2>
      <p>
        <Pending value={c.DATA_CONTROLLER} />
        {c.PUBLISHER_ADDRESS ? `, ${c.PUBLISHER_ADDRESS}` : null}. Contacto para questões de privacidade:{" "}
        {c.CONTACT_EMAIL ? <a href={`mailto:${c.CONTACT_EMAIL}`}>{c.CONTACT_EMAIL}</a> : <Pending value={null} />}.
      </p>

      <h2>Dados tratados, finalidades e fundamentos</h2>
      <div className="table-wrap" role="region" aria-label="Tratamentos de dados" tabIndex={0}>
        <table className="data-table min-w-[40rem]">
          <caption className="sr-only">Tratamentos de dados pessoais</caption>
          <thead>
            <tr>
              <th scope="col">Tratamento</th>
              <th scope="col">Dados</th>
              <th scope="col">Finalidade</th>
              <th scope="col">Fundamento (RGPD)</th>
              <th scope="col">Conservação</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Registos técnicos do servidor</th>
              <td>Endereço IP, data e hora, página pedida, navegador e sistema operativo</td>
              <td>Disponibilizar o website, garantir a segurança e prevenir abusos</td>
              <td>Interesse legítimo (art. 6.º, n.º 1, al. f))</td>
              <td><Pending value={c.SERVER_LOG_RETENTION} /></td>
            </tr>
            <tr>
              <th scope="row">Preferências de cookies</th>
              <td>Escolhas de consentimento e data/hora da escolha, guardadas no seu navegador</td>
              <td>Respeitar e demonstrar as suas escolhas de consentimento</td>
              <td>Obrigação legal (art. 6.º, n.º 1, al. c), e art. 7.º, n.º 1)</td>
              <td>{CONSENT_COOKIE_MAX_AGE_DAYS} dias no seu dispositivo</td>
            </tr>
            <tr>
              <th scope="row">Mensagens por email</th>
              <td>Endereço de email, nome (se indicado) e conteúdo da mensagem</td>
              <td>Responder ao pedido, corrigir informação, exercer direitos</td>
              <td>Interesse legítimo ou cumprimento de obrigação legal, consoante o pedido</td>
              <td><Pending value={c.CONTACT_DATA_RETENTION} /></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        O cookie <code>{CONSENT_COOKIE_NAME}</code> não identifica o utilizador e não é partilhado com terceiros. Não
        recolhemos datas de nascimento, documentos de identificação, dados de pagamento nem dados sobre comportamentos de
        jogo.
      </p>

      <h2>Medição de audiência e publicidade</h2>
      <p>
        Não estão ativos serviços de medição de audiência nem de publicidade. Se forem introduzidos no futuro, só serão
        ativados depois do seu consentimento expresso, esta política e a <Link href="/politica-de-cookies">política de
        cookies</Link> serão previamente atualizadas e nunca serão criados públicos publicitários com base em comportamentos
        de jogo.
      </p>

      <h2>Destinatários</h2>
      <p>
        Fornecedor de alojamento, na qualidade de subcontratante: <Pending value={c.HOSTING_PROVIDER} />. Fornecedor do
        serviço de email do editor: <Pending value={null} />. Não vendemos dados pessoais nem os partilhamos com operadores
        de jogo.
      </p>

      <h2>Transferências internacionais</h2>
      <p>
        <Pending value={c.INTERNATIONAL_TRANSFERS} />. Quando existam transferências para fora do Espaço Económico Europeu,
        serão asseguradas as garantias previstas no capítulo V do RGPD.
      </p>

      <h2>Os seus direitos</h2>
      <p>Nos termos do RGPD, tem direito a:</p>
      <ul>
        <li>aceder aos seus dados pessoais e obter cópia;</li>
        <li>retificar dados inexatos;</li>
        <li>obter o apagamento dos dados, quando aplicável;</li>
        <li>limitar o tratamento;</li>
        <li>opor-se a tratamentos baseados em interesse legítimo;</li>
        <li>à portabilidade, quando aplicável;</li>
        <li>retirar o consentimento a qualquer momento, sem afetar a licitude do tratamento anterior — use «Gerir preferências de cookies» no rodapé.</li>
      </ul>
      <p>Para exercer os seus direitos, contacte o responsável pelo tratamento através do email indicado acima.</p>

      <h2>Direito de reclamação</h2>
      <p>
        Pode apresentar reclamação à autoridade de controlo, a{" "}
        <ExternalLink href={CNPD.website}>{CNPD.name} (CNPD)</ExternalLink>.
      </p>

      <h2>Decisões automatizadas e menores</h2>
      <p>
        Não tomamos decisões exclusivamente automatizadas nem fazemos definição de perfis. O website não se destina a
        menores de 18 anos e não recolhemos intencionalmente dados de menores.
      </p>
    </LegalPageLayout>
  );
}
