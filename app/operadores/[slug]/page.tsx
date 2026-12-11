import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { Globe2, Building2 } from "lucide-react";
import { getOperatorBySlug, getPublishedOperators } from "@/lib/operators";
import { operatorOutboundUrl } from "@/lib/tracking";
import { categoryLabels } from "@/lib/operator-sorting";
import { COMMERCIAL_STATUS_LABELS } from "@/lib/operator-labels";
import type { Operator, Verifiable } from "@/lib/schemas/operator";
import { pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { SRIJ } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { OperatorLogo } from "@/components/operators/OperatorLogo";
import { CategoryChips } from "@/components/operators/CategoryChips";
import { LicenceInformation } from "@/components/operators/LicenceInformation";
import { LicenceVerificationDate } from "@/components/operators/LicenceVerificationDate";
import { SourceTypeBadge, type SourceKind } from "@/components/operators/SourceTypeBadge";
import { SourceReferences } from "@/components/SourceReferences";
import { ExternalLink } from "@/components/ExternalLink";
import { ResponsibleGamblingPanel } from "@/components/ResponsibleGamblingPanel";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedOperators().map((op) => ({ slug: op.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const op = getOperatorBySlug(slug);
  if (!op) return {};
  const cats = categoryLabels(op.authorisedCategories).join(", ").toLowerCase();
  return pageMetadata({
    title: `${op.brandName}: licenças SRIJ e informação verificada`,
    description: `Ficha de ${op.brandName} (${op.legalEntity}): licenças SRIJ n.º ${op.licenceReferences
      .map((l) => l.number)
      .join(" e ")}, categorias autorizadas (${cats || "nenhuma ativa"}), domínio ${op.officialPortugueseDomain} e fontes oficiais.`,
    path: `/operadores/${op.slug}`,
  });
}

function Section({ id, title, kind, children }: { id: string; title: string; kind: SourceKind; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="scroll-mt-6 border-t border-line pt-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id={id} className="text-2xl font-semibold text-text">
          {title}
        </h2>
        <SourceTypeBadge kind={kind} />
      </div>
      <div className="mt-4 space-y-4 text-text-2">{children}</div>
    </section>
  );
}

function PendingBlock<T>({ value, render }: { value: Verifiable<T>; render: (v: T) => ReactNode }) {
  if (value.status === "verificado") {
    return (
      <div>
        {render(value.value)}
        <p className="mt-2 text-xs text-muted">
          Fonte: <ExternalLink href={value.source.url}>{value.source.label}</ExternalLink>, consultada em{" "}
          {formatDate(value.source.accessedOn)}.
        </p>
      </div>
    );
  }
  return (
    <p className="rounded-xl border border-dashed border-line bg-bg-2 p-4 text-sm">
      <strong className="text-text">Não confirmado.</strong> Ainda não verificámos esta informação numa fonte oficial do
      operador, por isso não a apresentamos. Consulte diretamente o website licenciado.
    </p>
  );
}

const LEGAL_PROTECTION_TOOLS = [
  "Limites de depósitos, com possibilidade de definir, no mínimo, um limite diário, semanal ou mensal.",
  "Limites de apostas, igualmente com períodos diários, semanais ou mensais.",
  "Pausas de jogo por período escolhido pelo jogador, revogáveis a qualquer altura.",
  "Autoexclusão no próprio website, válida apenas para esse website (mínimo de 3 meses ou por tempo indeterminado).",
  "Contactos de entidades de apoio a jogadores com problemas de dependência e alertas contra práticas excessivas.",
];

const TOC = [
  ["identidade", "Identidade do operador"],
  ["licencas", "Licenças e enquadramento legal"],
  ["caracteristicas", "Características da plataforma"],
  ["condicoes", "Condições e limitações"],
  ["pagamentos", "Métodos de pagamento e levantamentos"],
  ["apoio", "Apoio ao cliente"],
  ["protecao", "Proteção dos jogadores"],
  ["transparencia", "Transparência comercial"],
  ["fontes", "Fontes e verificação"],
  ["resumo", "Resumo editorial"],
] as const;

export default async function OperatorPage({ params }: Params) {
  const { slug } = await params;
  const op: Operator | undefined = getOperatorBySlug(slug);
  if (!op) notFound();

  const activeGames = op.authorisedGames.filter((g) => !g.includes("suspensa"));

  return (
    <>
      <PageHeader
        title={op.brandName}
        eyebrow="Ficha de operador"
        crumbs={[
          { name: "Operadores", path: "/operadores" },
          { name: op.brandName, path: `/operadores/${op.slug}` },
        ]}
      >
        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
          <OperatorLogo operator={op} size="hero" />
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-wide text-muted">{op.legalEntity}</p>
            <CategoryChips categories={op.authorisedCategories} />
            <LicenceVerificationDate date={op.licenceVerificationDate} />
          </div>
        </div>
      </PageHeader>

      <div className="container-page mt-10 grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
        <nav aria-label="Secções da ficha" className="hidden lg:block">
          <ol className="sticky top-6 space-y-1 text-sm">
            {TOC.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} className="inline-flex min-h-9 items-center text-text-2 no-underline hover:text-gold-light">
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-10">
          <Section id="identidade" title="Identidade do operador" kind="regulador">
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="card p-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-muted">Marca</dt>
                <dd className="mt-1 text-lg font-semibold text-text">{op.brandName}</dd>
              </div>
              <div className="card p-4">
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
                  <Building2 aria-hidden="true" className="h-3.5 w-3.5" /> Entidade exploradora
                </dt>
                <dd className="mt-1 break-words font-semibold text-text">{op.legalEntity}</dd>
              </div>
              <div className="card p-4 sm:col-span-2">
                <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
                  <Globe2 aria-hidden="true" className="h-3.5 w-3.5" /> Domínio licenciado em Portugal
                </dt>
                <dd className="mt-1 break-all font-mono text-text">{op.officialPortugueseDomain}</dd>
                <dd className="mt-2 text-sm">
                  Confirme sempre que o endereço no navegador coincide exatamente com este domínio. Esta ligação não é
                  comercial; inclui apenas parâmetros que identificam este website como origem da visita:{" "}
                  <ExternalLink href={operatorOutboundUrl(op)}>{op.officialPortugueseDomain}</ExternalLink>
                </dd>
              </div>
            </dl>
            <p className="text-sm">
              Logótipo: {op.approvedLogoPath ? "logótipo oficial utilizado com autorização documentada." : "ainda não dispomos de um logótipo oficial cuja utilização esteja autorizada, pelo que apresentamos o nome da marca em texto."}
            </p>
          </Section>

          <Section id="licencas" title="Licenças e enquadramento legal" kind="regulador">
            <p>
              Segundo o registo de entidades licenciadas do SRIJ, a {op.legalEntity} detém{" "}
              {op.licenceReferences.length === 1 ? "uma licença" : `${op.licenceReferences.length} licenças`} para a
              exploração de jogos e apostas online em Portugal. Cada licença indica a categoria e os tipos de jogo
              abrangidos; os averbamentos registam alterações posteriores.
            </p>
            <LicenceInformation licences={op.licenceReferences} />
            <div>
              <h3 className="text-lg font-semibold text-text">Jogos e apostas que pode explorar</h3>
              <p className="mt-1 text-sm text-muted">Lista publicada pelo SRIJ para esta entidade.</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {op.authorisedGames.map((g) => (
                  <li key={g} className="rounded-lg border border-line bg-card px-3 py-2 text-sm">
                    {g}
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-sm">
              Data de termo das licenças:{" "}
              {op.licenceExpiryDateIfVerified ? formatDate(op.licenceExpiryDateIfVerified) : "não publicada no registo consultado."}
            </p>
            <p>
              <ExternalLink href={op.regulatorySourceUrl} className="btn btn-secondary">
                Consultar o registo oficial do SRIJ
              </ExternalLink>
            </p>
          </Section>

          <Section id="caracteristicas" title="Características da plataforma" kind="regulador">
            <p>
              Com base nas licenças ativas, a {op.brandName} está autorizada a explorar em Portugal{" "}
              {activeGames.length} {activeGames.length === 1 ? "tipo de jogo ou aposta" : "tipos de jogos e apostas"},
              nas categorias {categoryLabels(op.authorisedCategories).join(", ").toLowerCase() || "—"}.
            </p>
            <p className="text-sm font-semibold text-text">Funcionalidades e acessibilidade documentadas pelo operador:</p>
            <PendingBlock value={op.documentedFeatures} render={(v) => <ul className="list-inside list-disc">{v.map((x) => <li key={x}>{x}</li>)}</ul>} />
          </Section>

          <Section id="condicoes" title="Condições e limitações" kind="regulador">
            <h3 className="text-lg font-semibold text-text">Limitações regulatórias</h3>
            <ul className="space-y-2">
              {op.regulatoryNotes.map((n) => (
                <li key={n} className="rounded-lg border border-line bg-card px-4 py-3 text-sm">
                  {n}
                </li>
              ))}
            </ul>
            <h3 className="text-lg font-semibold text-text">Condições de conta</h3>
            <p className="text-sm">
              Por lei, o registo só se torna efetivo depois de verificada a identidade e a maioridade do jogador e
              confirmada a inexistência de proibição de jogar (artigo 37.º do RJO). Cada jogador só pode ter um registo
              por website.
            </p>
            <PendingBlock value={op.accountConditions} render={(v) => <ul className="list-inside list-disc">{v.map((x) => <li key={x}>{x}</li>)}</ul>} />
            <h3 className="text-lg font-semibold text-text">Restrições contratuais do operador</h3>
            <PendingBlock value={op.documentedLimitations} render={(v) => <ul className="list-inside list-disc">{v.map((x) => <li key={x}>{x}</li>)}</ul>} />
          </Section>

          <Section id="pagamentos" title="Métodos de pagamento e levantamentos" kind="pendente">
            <p className="text-sm">
              Regras legais aplicáveis a todos os operadores licenciados: apenas instrumentos de pagamento eletrónicos em
              moeda com curso legal em Portugal; os saldos só podem ser transferidos para uma conta de pagamento de que o
              jogador seja titular; é proibida a concessão de empréstimos aos jogadores.{" "}
              <Link href="/metodos-de-pagamento" className="link">
                Saiba mais
              </Link>
              .
            </p>
            <h3 className="text-lg font-semibold text-text">Métodos de pagamento</h3>
            <PendingBlock value={op.paymentMethods} render={(v) => <p>{v.join(", ")}</p>} />
            <h3 className="text-lg font-semibold text-text">Condições de levantamento</h3>
            <PendingBlock value={op.withdrawalConditions} render={(v) => <ul className="list-inside list-disc">{v.map((x) => <li key={x}>{x}</li>)}</ul>} />
            <p className="text-xs text-muted">Não indicamos prazos garantidos de levantamento.</p>
          </Section>

          <Section id="apoio" title="Apoio ao cliente" kind="pendente">
            <PendingBlock
              value={op.customerSupport}
              render={(v) => (
                <dl className="space-y-1 text-sm">
                  <div><dt className="inline font-semibold text-text">Canais: </dt><dd className="inline">{v.channels.join(", ")}</dd></div>
                  <div><dt className="inline font-semibold text-text">Idiomas: </dt><dd className="inline">{v.languages.join(", ")}</dd></div>
                  <div><dt className="inline font-semibold text-text">Horário: </dt><dd className="inline">{v.hours}</dd></div>
                </dl>
              )}
            />
          </Section>

          <Section id="protecao" title="Proteção dos jogadores" kind="lei">
            <p>
              Todas as entidades licenciadas são obrigadas a disponibilizar no seu website os seguintes mecanismos,
              segundo o SRIJ e o RJO:
            </p>
            <ul className="list-inside list-disc space-y-1 text-sm">
              {LEGAL_PROTECTION_TOOLS.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <p className="text-sm">
              Independentemente do operador, pode pedir a autoexclusão central na plataforma do SRIJ, válida para todos
              os websites licenciados.{" "}
              <Link href="/autoexclusao" className="link">
                Como funciona a autoexclusão
              </Link>
              .
            </p>
            <h3 className="text-lg font-semibold text-text">Implementação na {op.brandName}</h3>
            <PendingBlock value={op.playerProtectionTools} render={(v) => <ul className="list-inside list-disc">{v.map((x) => <li key={x}>{x}</li>)}</ul>} />
          </Section>

          <Section id="transparencia" title="Transparência comercial" kind="editorial">
            <p>
              <strong className="text-text">Estado: {COMMERCIAL_STATUS_LABELS[op.commercialRelationshipStatus]}.</strong>{" "}
              {op.commercialDisclosure}
            </p>
            <p className="text-sm">
              <Link href="/transparencia-comercial" className="link">
                Como gerimos relações comerciais
              </Link>
            </p>
          </Section>

          <SourceReferences
            headingId="fontes"
            title="Fontes e verificação"
            sources={[
              ...op.sources.map((s) => ({ label: s.label, url: s.url, accessedOn: s.accessedOn })),
              { label: "SRIJ — Estratégias de controlo do jogo", url: SRIJ.urls.controlStrategies, accessedOn: "2026-12-09" },
            ]}
          />
          <p className="-mt-6 text-sm text-muted">
            Revisão editorial: <time dateTime={op.editorialReviewDate}>{formatDate(op.editorialReviewDate)}</time>. Encontrou
            um erro?{" "}
            <Link href="/contactos" className="link">
              Comunique-nos
            </Link>
            .
          </p>

          <Section id="resumo" title="Resumo editorial" kind="editorial">
            {op.editorialSummary.map((s) => (
              <div key={s.heading}>
                <h3 className="text-lg font-semibold text-text">{s.heading}</h3>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-2">
                    {p}
                  </p>
                ))}
              </div>
            ))}
            <p className="rounded-xl border border-line bg-card p-4 text-sm">
              Este resumo descreve apenas informação documentada e não constitui recomendação de registo, depósito ou
              jogo.
            </p>
          </Section>

          <ResponsibleGamblingPanel />
        </div>
      </div>
    </>
  );
}
