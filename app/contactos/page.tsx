import Link from "next/link";
import { Mail } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { LINHA_1414, SRIJ } from "@/config/official-resources";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: "Contactos",
  description: "Como contactar o editor para correções, questões editoriais ou exercício de direitos de proteção de dados.",
  path: "/contactos",
});

export default function ContactPage() {
  const email = siteConfig.CONTACT_EMAIL;
  return (
    <LegalPageLayout
      title="Contactos"
      crumbs={[{ name: "Contactos", path: "/contactos" }]}
      updatedOn="2026-12-09"
      hasPendingInformation={!email}
    >
      <div className="not-prose flex items-start gap-4 rounded-2xl border border-gold/40 bg-card p-6">
        <Mail aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-gold" />
        <div>
          <p className="font-display text-lg font-semibold text-text">Email do editor</p>
          {email ? (
            <a href={`mailto:${email}`} className="link mt-1 inline-block text-lg">
              {email}
            </a>
          ) : (
            <p className="mt-1 text-text-2">
              O endereço de contacto ainda não foi configurado. Não disponibilizamos formulário de contacto, telefone nem
              morada de atendimento.
            </p>
          )}
        </div>
      </div>

      <h2>Para que pode contactar-nos</h2>
      <ul>
        <li>Comunicar informação incorreta ou desatualizada numa ficha ou guia (indique a página e, se possível, a fonte oficial).</li>
        <li>Questões sobre a nossa metodologia ou relações comerciais.</li>
        <li>Exercer direitos de proteção de dados — ver <Link href="/politica-de-privacidade">Política de privacidade</Link>.</li>
      </ul>
      <p>Não indicamos prazos de resposta garantidos. Respondemos pela ordem de receção.</p>

      <h2>O que não podemos fazer</h2>
      <p>
        Não somos um operador de jogo nem o regulador. Não temos acesso a contas de jogadores e não intervimos em litígios
        com operadores. Não nos envie documentos de identificação nem dados de pagamento.
      </p>
      <ul>
        <li>
          <strong>Reclamações sobre um operador:</strong> contacte diretamente a entidade exploradora através do seu website
          licenciado. Se considerar que houve incumprimento legal, pode contactar o SRIJ através dos{" "}
          <ExternalLink href={SRIJ.urls.contacts}>contactos oficiais do regulador</ExternalLink>.
        </li>
        <li>
          <strong>Autoexclusão:</strong> utilize a <ExternalLink href={SRIJ.urls.selfExclusion}>plataforma do SRIJ</ExternalLink>.
        </li>
        <li>
          <strong>Apoio em caso de jogo problemático:</strong> {LINHA_1414.name}, <a href="tel:1414">1414</a> (
          {LINHA_1414.hours.toLowerCase()}) ou <a href={`mailto:${LINHA_1414.email}`}>{LINHA_1414.email}</a>.
        </li>
      </ul>
    </LegalPageLayout>
  );
}
