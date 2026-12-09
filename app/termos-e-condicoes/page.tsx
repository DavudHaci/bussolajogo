import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LegalPageLayout, Pending } from "@/components/legal/LegalPageLayout";

export const metadata = pageMetadata({
  title: "Termos e condições",
  description: "Condições de utilização deste guia editorial: âmbito, natureza da informação, idade, ligações externas e propriedade intelectual.",
  path: "/termos-e-condicoes",
});

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Termos e condições"
      crumbs={[{ name: "Termos e condições", path: "/termos-e-condicoes" }]}
      updatedOn="2026-12-09"
      hasPendingInformation={!siteConfig.PUBLISHER_LEGAL_NAME}
    >
      <h2>1. Âmbito</h2>
      <p>
        Estes termos regulam a utilização do website {siteConfig.WEBSITE_NAME}, publicado por{" "}
        <Pending value={siteConfig.PUBLISHER_LEGAL_NAME} />. Ao utilizar o website, aceita estes termos.
      </p>
      <h2>2. Natureza editorial</h2>
      <p>
        O website é um guia editorial informativo. Não é um operador de jogo, não explora jogos de fortuna ou azar, não
        aceita apostas, depósitos ou pagamentos e não cria nem gere contas de jogadores. Não é um website oficial nem
        representa o SRIJ ou qualquer entidade pública. A informação publicada não constitui aconselhamento jurídico,
        financeiro ou de outra natureza, nem recomendação para jogar.
      </p>
      <h2>3. Exatidão da informação</h2>
      <p>
        Procuramos manter a informação exata e atualizada, com indicação das fontes e datas de verificação. A situação
        dos operadores pode mudar entre verificações. A fonte de referência sobre licenças é sempre o registo oficial do
        SRIJ. Informação não verificada é assinalada como «Não confirmado».
      </p>
      <h2>4. Idade</h2>
      <p>
        O website destina-se exclusivamente a maiores de 18 anos. O jogo é proibido a menores. Não verificamos a idade dos
        visitantes nem recolhemos documentos de identificação; a verificação de identidade é uma obrigação dos operadores
        licenciados.
      </p>
      <h2>5. Ligações externas</h2>
      <p>
        O website contém ligações para fontes oficiais e para os domínios licenciados dos operadores. Estas ligações abrem
        numa nova janela e não são comerciais, salvo quando expressamente identificadas como tal. Não controlamos o conteúdo
        de websites de terceiros. Não fazemos redirecionamentos automáticos.
      </p>
      <h2>6. Relações comerciais</h2>
      <p>
        O editor pode receber comissões de afiliação de operadores licenciados, sempre divulgadas. Ver{" "}
        <Link href="/transparencia-comercial">Transparência comercial</Link>.
      </p>
      <h2>7. Propriedade intelectual</h2>
      <p>
        Os conteúdos originais pertencem ao editor. É permitida a citação de excertos com indicação da fonte e ligação para a
        página original. As marcas dos operadores pertencem aos respetivos titulares.
      </p>
      <h2>8. Responsabilidade</h2>
      <p>
        Na medida permitida por lei, o editor não responde por decisões tomadas com base na informação publicada nem pelo
        conteúdo de websites de terceiros. Esta limitação não afasta os direitos que a lei imperativamente reconhece aos
        consumidores.
      </p>
      <h2>9. Alterações</h2>
      <p>Estes termos podem ser atualizados. A data da última atualização está indicada no topo da página.</p>
    </LegalPageLayout>
  );
}
