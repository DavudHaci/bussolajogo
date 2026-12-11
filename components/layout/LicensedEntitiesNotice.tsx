import { ShieldCheck } from "lucide-react";
import { getPublishedOperators } from "@/lib/operators";
import { LICENCE_STATUS_LABELS } from "@/lib/operator-labels";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/config/site";
import type { LicenceReference } from "@/lib/schemas/operator";

function licenceText(l: LicenceReference): string {
  const status = l.status === "ativa" ? "" : ` — ${LICENCE_STATUS_LABELS[l.status].toLowerCase()}`;
  return `n.º ${l.number} (${l.licenceType.toLowerCase()}${status})`;
}

/**
 * Declaração de ligações externas e identificação das entidades licenciadas
 * referidas, apresentada no rodapé de todas as páginas.
 */
export function LicensedEntitiesNotice() {
  const operators = getPublishedOperators();
  return (
    <section
      aria-labelledby="footer-ligacoes"
      className="mt-10 rounded-2xl border-2 border-gold/50 bg-gold/[0.06] p-5 sm:p-6"
      data-testid="outbound-links-statement"
    >
      <div className="flex gap-3">
        <ShieldCheck aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
        <div className="min-w-0 space-y-2">
          <h2 id="footer-ligacoes" className="font-display text-base font-semibold text-text sm:text-lg">
            Ligações exclusivamente para operadores licenciados em Portugal
          </h2>
          <p className="text-sm leading-relaxed text-text">
            Todas as ligações deste website para operadores de jogo encaminham exclusivamente para entidades licenciadas
            e autorizadas pelo Serviço de Regulação e Inspeção de Jogos (SRIJ) a explorar jogos e apostas online em
            Portugal, e apenas para os respetivos domínios .pt licenciados. As restantes ligações externas destinam-se a
            entidades públicas (SRIJ, ICAD, CNPD e Diário da República).
          </p>
        </div>
      </div>

      <h3 className="mt-5 text-sm font-semibold text-text">Entidades licenciadas referidas neste website</h3>
      <ul className="mt-2 grid gap-x-8 gap-y-2 text-sm text-text-2 lg:grid-cols-2">
        {operators.map((op) => (
          <li key={op.slug} className="min-w-0">
            <span className="font-semibold text-text">{op.brandName}</span> ({op.officialPortugueseDomain}) —{" "}
            {op.legalEntity} — licença{op.licenceReferences.length > 1 ? "s" : ""}{" "}
            {op.licenceReferences.map(licenceText).join("; ")}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted">
        Fonte: registo de entidades licenciadas do SRIJ, consultado em {formatDate(siteConfig.CONTENT_VERIFICATION_DATE)}.
      </p>
    </section>
  );
}
