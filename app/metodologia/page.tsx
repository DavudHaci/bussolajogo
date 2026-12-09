import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { SRIJ } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { ExternalLink } from "@/components/ExternalLink";
import { SourceTypeBadge } from "@/components/operators/SourceTypeBadge";

export const metadata = pageMetadata({
  title: "Metodologia: como verificamos operadores e licenças",
  description:
    "Como selecionamos operadores, verificamos licenças SRIJ, tratamos informação não confirmada, definimos a ordem de apresentação e corrigimos erros.",
  path: "/metodologia",
});

export default function MethodologyPage() {
  return (
    <>
      <PageHeader
        title="Metodologia"
        eyebrow="Transparência editorial"
        crumbs={[{ name: "Metodologia", path: "/metodologia" }]}
        lead={<p>Como reunimos, verificamos, apresentamos e atualizamos a informação sobre operadores licenciados.</p>}
      />
      <div className="container-page mt-10">
        <div className="prose-editorial mx-auto max-w-3xl">
          <h2 id="selecao">Como selecionamos operadores</h2>
          <p>
            Só analisamos marcas que constam do{" "}
            <ExternalLink href={SRIJ.urls.licensedOperators}>registo de entidades licenciadas do SRIJ</ExternalLink>. Não
            incluímos operadores sem licença portuguesa, websites espelho, operadores offshore ou produtos fora do âmbito
            autorizado. A lista inicial de oito marcas foi definida pelo editor como lista de investigação; cada marca só é
            publicada depois de verificada no registo. Não substituímos uma marca que não possa ser verificada por outra
            para manter um número fixo de operadores.
          </p>
          <p>
            O registo inclui outras entidades licenciadas que ainda não analisámos. A sua ausência das fichas não constitui
            qualquer juízo sobre elas; estão identificadas na página <Link href="/licencas-srij#registo">Licenças SRIJ</Link>.
          </p>

          <h2 id="licencas">Como verificamos as licenças</h2>
          <ul>
            <li>Localizamos a marca no registo oficial do SRIJ e registamos a entidade exploradora e o domínio publicados.</li>
            <li>Transcrevemos os números das licenças, os averbamentos e a lista de jogos que a entidade pode explorar.</li>
            <li>Atribuímos as categorias editoriais (casino, apostas desportivas, poker) apenas com base em licenças ativas.</li>
            <li>Se o registo indicar que a exploração está suspensa, retiramos a categoria correspondente.</li>
            <li>Se o texto da licença e a lista de jogos autorizados divergirem, apresentamos a lista mais restritiva e assinalamos a divergência.</li>
            <li>Registamos a data em que a verificação foi efetivamente feita. A última verificação do registo ocorreu em {formatDate(siteConfig.CONTENT_VERIFICATION_DATE)}.</li>
          </ul>
          <p>
            A validação técnica dos dados impede a publicação de uma categoria sem licença ativa correspondente, de uma
            ligação comercial sem relação de afiliação documentada ou de um logótipo sem autorização.
          </p>

          <h2 id="fontes">Fontes utilizadas</h2>
          <p>Por ordem de prioridade:</p>
          <ul>
            <li>Registo e páginas oficiais do SRIJ.</li>
            <li>Legislação publicada no Diário da República, em particular o Decreto-Lei n.º 66/2015 e o Código da Publicidade.</li>
            <li>Páginas oficiais dos operadores, no domínio licenciado — apenas para informação operacional (pagamentos, apoio, termos).</li>
            <li>Entidades públicas de apoio, como o ICAD.</li>
          </ul>
          <p>Não utilizamos outros websites de afiliados, fóruns ou redes sociais como fonte de factos.</p>

          <h2 id="tipos">Tipos de informação</h2>
          <p>Em cada ficha distinguimos claramente quatro tipos de informação:</p>
          <ul>
            <li><SourceTypeBadge kind="regulador" /> informação oficial do regulador, transcrita do registo do SRIJ;</li>
            <li><SourceTypeBadge kind="operador" /> informação publicada pelo próprio operador, com URL e data;</li>
            <li><SourceTypeBadge kind="editorial" /> interpretação editorial, assinalada como tal;</li>
            <li><SourceTypeBadge kind="pendente" /> informação ainda não verificada, apresentada como «Não confirmado».</li>
          </ul>
          <p>
            Não afirmamos ter testado plataformas de operadores. Não foram realizados testes de registo, depósito ou
            levantamento, e nenhuma ficha deve ser lida como resultado de tais testes.
          </p>

          <h2 id="ordem">Como é definida a ordem de apresentação</h2>
          <p>
            A ordem predefinida é alfabética pelo nome da marca registado no SRIJ. O leitor pode reordenar por número de
            categorias autorizadas ou por data da última verificação. Não existem posições pagas, pontuações, estrelas ou
            classificações. Eventuais relações comerciais futuras não alteram a ordem predefinida nem a inclusão numa
            categoria; se isso alguma vez mudar, esta página e a de{" "}
            <Link href="/transparencia-comercial">transparência comercial</Link> serão atualizadas antes da alteração.
          </p>
          <p>
            Não avaliamos operadores com base em bónus, incentivos financeiros, ganhos potenciais, conversão de depósitos
            ou envolvimento no jogo.
          </p>

          <h2 id="atualizacao">Como atualizamos a informação</h2>
          <ul>
            <li>Revemos o registo do SRIJ periodicamente — pelo menos uma vez por mês — e sempre que tomamos conhecimento de alterações.</li>
            <li>Se uma licença deixar de estar ativa ou não puder ser confirmada, a ficha é assinalada para revisão manual e removida da publicação, sem substituição automática.</li>
            <li>A data de verificação só muda quando a verificação é efetivamente repetida.</li>
          </ul>

          <h2 id="correcoes">Correções</h2>
          <p>
            Se detetar informação incorreta, comunique-a através da página de <Link href="/contactos">contactos</Link>,
            indicando a página, a informação em causa e, se possível, a fonte oficial. Analisamos cada pedido, corrigimos
            os erros confirmados e atualizamos a data de revisão da página afetada.
          </p>
        </div>
      </div>
    </>
  );
}
