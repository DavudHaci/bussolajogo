import Link from "next/link";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, PUBLISHER_LEGAL_STATUS_LABELS } from "@/config/site";
import { LegalPageLayout, Pending } from "@/components/legal/LegalPageLayout";

export const metadata = pageMetadata({
  title: "Informações legais",
  description: "Identificação do editor, alojamento, atividade do website, propriedade intelectual e divulgações comerciais.",
  path: "/informacoes-legais",
});

function Row({ label, value, children }: { label: string; value: string | null; children?: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[14rem_1fr]">
      <dt className="font-semibold text-text">{label}</dt>
      <dd>
        <Pending value={value}>{children}</Pending>
      </dd>
    </div>
  );
}

export default function LegalInfoPage() {
  const c = siteConfig;
  const pending = !c.PUBLISHER_LEGAL_NAME || !c.HOSTING_PROVIDER || !c.CONTACT_EMAIL;
  return (
    <LegalPageLayout
      title="Informações legais"
      crumbs={[{ name: "Informações legais", path: "/informacoes-legais" }]}
      updatedOn="2026-12-09"
      hasPendingInformation={pending}
    >
      <h2>Identificação do editor</h2>
      <dl className="space-y-3 rounded-xl border border-line bg-card p-5 text-base">
        <Row label="Nome ou denominação" value={c.PUBLISHER_LEGAL_NAME} />
        <Row
          label="Natureza jurídica"
          value={c.PUBLISHER_LEGAL_STATUS ? PUBLISHER_LEGAL_STATUS_LABELS[c.PUBLISHER_LEGAL_STATUS] : null}
        />
        <Row label="País de estabelecimento" value={c.COUNTRY_OF_ESTABLISHMENT} />
        <Row label="Morada" value={c.PUBLISHER_ADDRESS} />
        <Row label="Responsável pela publicação" value={c.PUBLICATION_RESPONSIBLE_PERSON} />
        <Row label="Contacto" value={c.CONTACT_EMAIL}>
          {c.CONTACT_EMAIL ? <a href={`mailto:${c.CONTACT_EMAIL}`}>{c.CONTACT_EMAIL}</a> : null}
        </Row>
        {c.BUSINESS_REGISTRATION_NUMBER_IF_APPLICABLE ? (
          <Row label="Registo comercial" value={c.BUSINESS_REGISTRATION_NUMBER_IF_APPLICABLE} />
        ) : null}
        {c.TAX_IDENTIFICATION_NUMBER_IF_LEGALLY_REQUIRED ? (
          <Row label="Número de identificação fiscal" value={c.TAX_IDENTIFICATION_NUMBER_IF_LEGALLY_REQUIRED} />
        ) : null}
      </dl>

      <h2>Alojamento</h2>
      <dl className="space-y-3 rounded-xl border border-line bg-card p-5 text-base">
        <Row label="Fornecedor de alojamento" value={c.HOSTING_PROVIDER} />
        <Row label="Morada" value={c.HOSTING_PROVIDER_ADDRESS} />
        <Row label="Contacto" value={c.HOSTING_PROVIDER_CONTACT} />
      </dl>

      <h2>Atividade do website</h2>
      <p>
        Este website é um guia editorial sobre operadores de jogos e apostas online licenciados em Portugal. Não explora
        jogos de fortuna ou azar, não aceita apostas, não recebe depósitos ou pagamentos de jogadores e não gere contas de
        jogadores. Não é um operador licenciado, não é um website oficial e não tem qualquer ligação ao Serviço de
        Regulação e Inspeção de Jogos (SRIJ), ao Turismo de Portugal, I.P. ou a outra entidade pública. Não detém nem
        reivindica qualquer certificação da Google ou de terceiros como selo de aprovação.
      </p>

      <h2>Divulgação comercial</h2>
      <p>
        O editor pode receber comissões de afiliação de operadores licenciados. À data desta versão, não existe nenhuma
        relação comercial confirmada e nenhuma página contém ligações comerciais. Detalhes em{" "}
        <Link href="/transparencia-comercial">Transparência comercial</Link>.
      </p>

      <h2>Propriedade intelectual</h2>
      <p>
        Os textos, a estrutura, o logótipo e os elementos gráficos originais deste website pertencem ao editor. As marcas e
        denominações dos operadores pertencem aos respetivos titulares e são referidas apenas para fins de identificação.
        Não utilizamos logótipos de operadores sem autorização documentada. A informação transcrita de fontes oficiais é
        identificada e acompanhada da respetiva ligação.
      </p>

      <h2>Restrição de idade</h2>
      <p>O conteúdo destina-se a maiores de 18 anos. O jogo é proibido a menores.</p>
    </LegalPageLayout>
  );
}
