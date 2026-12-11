import Link from "next/link";
import type { ReactNode } from "react";
import type { Operator } from "@/lib/schemas/operator";
import { COMMERCIAL_STATUS_LABELS, LICENCE_STATUS_LABELS } from "@/lib/operator-labels";
import { categoryLabels } from "@/lib/operator-sorting";
import { formatDate } from "@/lib/format";
import { ExternalLink } from "@/components/ExternalLink";
import { operatorOutboundUrl } from "@/lib/tracking";
import { NotConfirmed, VerifiedValue } from "@/components/operators/VerifiedValue";

type Row = { label: string; render: (op: Operator) => ReactNode };

const LEGAL_SELF_EXCLUSION =
  "Autoexclusão no website do operador e através da plataforma central do SRIJ (obrigação legal)";

const rows: Row[] = [
  { label: "Entidade exploradora", render: (op) => op.legalEntity },
  {
    label: "Licenças",
    render: (op) => (
      <ul className="space-y-1">
        {op.licenceReferences.map((l) => (
          <li key={l.number}>
            <span className="font-mono font-semibold text-text">n.º {l.number}</span> — {l.licenceType}
            {l.status !== "ativa" ? <span className="block text-xs text-gold-light">{LICENCE_STATUS_LABELS[l.status]}</span> : null}
          </li>
        ))}
      </ul>
    ),
  },
  { label: "Categorias autorizadas", render: (op) => categoryLabels(op.authorisedCategories).join(", ") || "Nenhuma" },
  {
    label: "Jogos autorizados (registo SRIJ)",
    render: (op) => (
      <ul className="list-inside list-disc space-y-0.5">
        {op.authorisedGames.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>
    ),
  },
  {
    label: "Domínio oficial",
    render: (op) => (
      <ExternalLink href={operatorOutboundUrl(op)} className="link break-all">
        {op.officialPortugueseDomain}
      </ExternalLink>
    ),
  },
  { label: "Métodos de pagamento", render: (op) => <VerifiedValue value={op.paymentMethods} render={(v) => v.join(", ")} /> },
  {
    label: "Apoio ao cliente",
    render: (op) => <VerifiedValue value={op.customerSupport} render={(v) => `${v.channels.join(", ")} · ${v.hours}`} />,
  },
  {
    label: "Limites de depósito e de tempo",
    render: (op) => <VerifiedValue value={op.playerProtectionTools} render={(v) => v.join(", ")} />,
  },
  { label: "Autoexclusão", render: () => LEGAL_SELF_EXCLUSION },
  {
    label: "Termos e condições",
    render: (op) =>
      op.termsAndConditionsUrl.status === "verificado" ? (
        <ExternalLink href={op.termsAndConditionsUrl.value}>Consultar</ExternalLink>
      ) : (
        <NotConfirmed />
      ),
  },
  {
    label: "Restrições importantes",
    render: (op) => (
      <ul className="space-y-1">
        {op.regulatoryNotes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    ),
  },
  { label: "Relação comercial", render: (op) => COMMERCIAL_STATUS_LABELS[op.commercialRelationshipStatus] },
  {
    label: "Última verificação",
    render: (op) => <time dateTime={op.licenceVerificationDate}>{formatDate(op.licenceVerificationDate)}</time>,
  },
];

export function OperatorComparisonTable({ operators }: { operators: Operator[] }) {
  return (
    <div className="table-wrap" role="region" aria-label="Tabela de comparação de operadores (deslizável na horizontal)" tabIndex={0}>
      <table className="data-table min-w-[40rem]">
        <caption className="sr-only">Comparação factual entre {operators.map((o) => o.brandName).join(", ")}</caption>
        <thead>
          <tr>
            <th scope="col" className="w-44">
              Atributo
            </th>
            {operators.map((op) => (
              <th key={op.slug} scope="col">
                <Link href={`/operadores/${op.slug}`} className="link font-display text-base">
                  {op.brandName}
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row">{row.label}</th>
              {operators.map((op) => (
                <td key={op.slug}>{row.render(op)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
