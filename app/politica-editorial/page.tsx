import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LEGISLATION } from "@/config/official-resources";
import { LegalPageLayout, Pending } from "@/components/legal/LegalPageLayout";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: "Política editorial",
  description:
    "Princípios editoriais: exatidão, independência, separação entre conteúdo editorial e comercial, comunicação responsável e proteção de menores.",
  path: "/politica-editorial",
});

export default function EditorialPolicyPage() {
  return (
    <LegalPageLayout
      title="Política editorial"
      crumbs={[{ name: "Política editorial", path: "/politica-editorial" }]}
      updatedOn="2026-12-09"
      hasPendingInformation={!siteConfig.PUBLICATION_RESPONSIBLE_PERSON}
    >
      <h2>Objetivo</h2>
      <p>
        O objetivo deste website é ajudar o leitor a tomar decisões informadas sobre jogo online legal em Portugal,
        privilegiando a exatidão regulatória, a transparência e a proteção dos jogadores. Não pretendemos incentivar a
        participação no jogo.
      </p>
      <h2>Princípios</h2>
      <ul>
        <li><strong>Exatidão:</strong> só publicamos factos verificados numa fonte identificada, com data de consulta.</li>
        <li><strong>Não invenção:</strong> quando um dado não está verificado, dizemos «Não confirmado».</li>
        <li><strong>Separação:</strong> conteúdo editorial e conteúdo comercial estão separados e identificados.</li>
        <li><strong>Independência:</strong> não somos um website oficial e não representamos o SRIJ, o Estado nem qualquer operador.</li>
        <li><strong>Correção:</strong> corrigimos erros confirmados e atualizamos a data de revisão.</li>
      </ul>
      <h2>Comunicação responsável</h2>
      <p>
        Seguimos os princípios do <ExternalLink href={LEGISLATION.advertisingCodeArt21.url}>artigo 21.º do Código da Publicidade</ExternalLink>{" "}
        e as orientações do SRIJ, mesmo em conteúdo editorial. Em concreto, não publicamos conteúdo que:
      </p>
      <ul>
        <li>se dirija a menores ou utilize menores, ou que use linguagem, imagens ou ilustrações apelativas para menores;</li>
        <li>explore pessoas vulneráveis ou em situação de fragilidade financeira ou emocional;</li>
        <li>sugira que o jogo conduz à independência financeira, a ganhos fáceis ou garantidos, ou a sucesso social ou profissional;</li>
        <li>sugira que as perdas podem ser recuperadas de forma fiável;</li>
        <li>encoraje práticas excessivas, crie pressão para jogar ou use urgência artificial (contagens decrescentes, escassez fictícia);</li>
        <li>menospreze quem não joga;</li>
        <li>associe operadores à concessão de empréstimos.</li>
      </ul>
      <p>
        Também não publicamos estratégias de jogo, prognósticos desportivos, testemunhos inventados, pontuações ou
        classificações de operadores.
      </p>
      <h2>Ofertas promocionais</h2>
      <p>
        Não apresentamos ofertas de boas-vindas, bónus ou outros incentivos comerciais. Qualquer alteração exigirá revisão
        jurídica e de conformidade prévia, verificação oficial das condições em vigor e divulgação adequada.
      </p>
      <h2>Imagens e marcas</h2>
      <p>
        Usamos apenas logótipos de operadores cuja utilização esteja autorizada. Sem autorização, apresentamos o nome da
        marca em texto simples. Não utilizamos imagens de dinheiro, jackpots animados ou simulações de prémios.
      </p>
      <h2>Responsável editorial</h2>
      <p>
        Responsável pela publicação: <Pending value={siteConfig.PUBLICATION_RESPONSIBLE_PERSON} />. Ver também{" "}
        <Link href="/metodologia">Metodologia</Link> e <Link href="/informacoes-legais">Informações legais</Link>.
      </p>
    </LegalPageLayout>
  );
}
