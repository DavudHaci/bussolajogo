import Link from "next/link";
import { ArrowRight, ShieldCheck, Globe2, Headset, CreditCard, AlertTriangle, Handshake } from "lucide-react";
import type { ReactNode } from "react";
import type { Operator } from "@/lib/schemas/operator";
import { COMMERCIAL_STATUS_LABELS } from "@/lib/operator-labels";
import { ExternalLink } from "@/components/ExternalLink";
import { operatorOutboundUrl } from "@/lib/tracking";
import { OperatorLogo } from "@/components/operators/OperatorLogo";
import { CategoryChips } from "@/components/operators/CategoryChips";
import { LicenceList } from "@/components/operators/LicenceInformation";
import { LicenceVerificationDate } from "@/components/operators/LicenceVerificationDate";
import { NotConfirmed, VerifiedValue } from "@/components/operators/VerifiedValue";

type Props = {
  operator: Operator;
  headingLevel?: "h2" | "h3";
  compareControl?: ReactNode;
};

function Attribute({
  icon,
  label,
  children,
  className = "",
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`grid grid-cols-[1rem_minmax(0,1fr)] gap-x-2.5 ${className}`}>
      <dt className="contents">
        <span className="mt-0.5 text-gold" aria-hidden="true">
          {icon}
        </span>
        <span className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</span>
      </dt>
      <dd className="col-start-2 mt-0.5 text-sm text-text-2">{children}</dd>
    </div>
  );
}

export function OperatorComparisonCard({ operator: op, headingLevel = "h3", compareControl }: Props) {
  const Heading = headingLevel;
  const headingId = `operador-${op.slug}`;
  const keyLimitation = op.regulatoryNotes[0];

  return (
    <article
      aria-labelledby={headingId}
      className="card relative overflow-hidden p-4 transition-colors hover:border-gold/50 sm:p-6 lg:p-7"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <div className="grid gap-5 lg:grid-cols-[200px_minmax(0,1.1fr)_minmax(0,1.3fr)_180px] lg:gap-7">
        {/* Área 1 — Identidade da marca */}
        <div className="flex items-center gap-4 lg:flex-col lg:items-start">
          <OperatorLogo operator={op} />
          <div className="min-w-0">
            <Heading id={headingId} className="font-display text-xl font-semibold text-text">
              {op.brandName}
            </Heading>
            <p className="mt-1 break-words text-xs uppercase leading-snug tracking-wide text-muted">{op.legalEntity}</p>
            <p className="mt-1.5 inline-flex items-center gap-1 text-sm text-text-2">
              <Globe2 aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
              <ExternalLink href={operatorOutboundUrl(op)} className="link break-all">
                {op.officialPortugueseDomain}
              </ExternalLink>
            </p>
          </div>
        </div>

        {/* Área 2 — Informação regulatória */}
        <div className="space-y-3 border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <p className="eyebrow">Licenças SRIJ</p>
          <LicenceList licences={op.licenceReferences} />
          <CategoryChips categories={op.authorisedCategories} />
          <LicenceVerificationDate date={op.licenceVerificationDate} compact />
        </div>

        {/* Área 3 — Atributos factuais */}
        <dl className="grid gap-3 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-1 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0 xl:grid-cols-2">
          <Attribute icon={<ShieldCheck className="h-4 w-4" />} label="Jogos autorizados">
            {op.authorisedGames.filter((g) => !g.includes("suspensa")).length} tipos de jogo no registo
          </Attribute>
          <Attribute icon={<Headset className="h-4 w-4" />} label="Apoio ao cliente">
            <VerifiedValue value={op.customerSupport} render={(v) => v.channels.join(", ")} />
          </Attribute>
          <Attribute icon={<CreditCard className="h-4 w-4" />} label="Métodos de pagamento">
            <VerifiedValue value={op.paymentMethods} render={(v) => v.join(", ")} />
          </Attribute>
          <Attribute icon={<ShieldCheck className="h-4 w-4" />} label="Proteção do jogador">
            <VerifiedValue
              value={op.playerProtectionTools}
              render={(v) => v.join(", ")}
            />
          </Attribute>
          {keyLimitation ? (
            <Attribute
              icon={<AlertTriangle className="h-4 w-4" />}
              label="Limitação importante"
              className="sm:col-span-2 lg:col-span-1 xl:col-span-2"
            >
              {keyLimitation}
            </Attribute>
          ) : null}
        </dl>

        {/* Área 4 — Navegação informativa */}
        <div className="flex flex-col gap-2 border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
          <Link href={`/operadores/${op.slug}`} className="btn btn-primary w-full">
            Ver ficha
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
            <span className="sr-only"> de {op.brandName}</span>
          </Link>
          <ExternalLink href={op.regulatorySourceUrl} className="btn btn-secondary w-full" showIcon>
            Consultar licença<span className="sr-only"> de {op.brandName} no SRIJ</span>
          </ExternalLink>
          {compareControl}
          <p className="mt-1 flex items-start gap-1.5 text-xs text-muted">
            <Handshake aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              Relação comercial:{" "}
              {op.commercialRelationshipStatus === "nao-confirmado" ? (
                <NotConfirmed />
              ) : (
                COMMERCIAL_STATUS_LABELS[op.commercialRelationshipStatus]
              )}
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}
