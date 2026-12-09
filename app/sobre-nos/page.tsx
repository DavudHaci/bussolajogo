import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, PUBLISHER_LEGAL_STATUS_LABELS } from "@/config/site";
import { LegalPageLayout, Pending } from "@/components/legal/LegalPageLayout";

export const metadata = pageMetadata({
  title: "Sobre nós",
  description:
    "Quem publica este guia editorial independente sobre jogo online licenciado em Portugal, o que fazemos e o que não fazemos.",
  path: "/sobre-nos",
});

export default function AboutPage() {
  const pending = !siteConfig.PUBLISHER_LEGAL_NAME;
  return (
    <LegalPageLayout
      title="Sobre nós"
      crumbs={[{ name: "Sobre nós", path: "/sobre-nos" }]}
      updatedOn="2026-12-09"
      hasPendingInformation={pending}
    >
      <p>
        {siteConfig.WEBSITE_NAME} é um guia editorial independente sobre o mercado regulado de jogos e apostas online em
        Portugal. Reunimos informação do registo oficial do SRIJ, da legislação aplicável e de entidades públicas de apoio,
        e apresentamo-la de forma estruturada, com fontes e datas de verificação.
      </p>
      <h2>O que fazemos</h2>
      <ul>
        <li>Fichas factuais de operadores licenciados, baseadas no registo do SRIJ.</li>
        <li>Comparação de atributos objetivos: licenças, categorias autorizadas, domínios e restrições.</li>
        <li>Guias sobre licenças, direitos do jogador, pagamentos, reclamações e proteção do jogador.</li>
        <li>Informação acessível sobre jogo responsável, autoexclusão e serviços de apoio.</li>
      </ul>
      <h2>O que não fazemos</h2>
      <ul>
        <li>Não exploramos jogos nem aceitamos apostas, depósitos ou pagamentos.</li>
        <li>Não criamos nem gerimos contas de jogadores e não verificamos identidades.</li>
        <li>Não somos um website oficial e não temos qualquer ligação ao SRIJ ou a outra entidade pública.</li>
        <li>Não publicamos pontuações, testemunhos, estratégias de jogo nem ofertas promocionais.</li>
      </ul>
      <h2>Quem somos</h2>
      <p>
        Editor: <Pending value={siteConfig.PUBLISHER_LEGAL_NAME} />
        {siteConfig.PUBLISHER_LEGAL_STATUS ? ` (${PUBLISHER_LEGAL_STATUS_LABELS[siteConfig.PUBLISHER_LEGAL_STATUS]})` : null}.
        Responsável pela publicação: <Pending value={siteConfig.PUBLICATION_RESPONSIBLE_PERSON} />.
      </p>
      <p>
        Os dados completos do editor estão em <Link href="/informacoes-legais">Informações legais</Link>. A forma como
        trabalhamos está descrita na <Link href="/metodologia">Metodologia</Link> e na{" "}
        <Link href="/politica-editorial">Política editorial</Link>.
      </p>
    </LegalPageLayout>
  );
}
