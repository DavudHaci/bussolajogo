import { getPublishedOperators } from "@/lib/operators";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/PageHeader";
import { CommercialDisclosure } from "@/components/CommercialDisclosure";
import { OperatorComparisonTable } from "@/components/operators/OperatorComparisonTable";

export const metadata = pageMetadata({
  title: "Comparar operadores licenciados",
  description:
    "Compare lado a lado a entidade exploradora, licenças SRIJ, jogos autorizados, domínio oficial e restrições de operadores licenciados em Portugal.",
  path: "/comparar",
});

const MAX = 4;

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ComparePage({ searchParams }: Props) {
  const params = await searchParams;
  const raw = params.o;
  const requested = (Array.isArray(raw) ? raw : raw ? [raw] : []).map((s) => s.trim().toLowerCase());
  const all = getPublishedOperators();
  const selectedSlugs = [...new Set(requested)].filter((s) => all.some((o) => o.slug === s)).slice(0, MAX);
  const selected = all.filter((o) => selectedSlugs.includes(o.slug));

  return (
    <>
      <PageHeader
        title="Comparar operadores licenciados"
        eyebrow="Comparação lado a lado"
        crumbs={[{ name: "Comparar", path: "/comparar" }]}
        lead={
          <p>
            Selecione entre dois e quatro operadores para comparar atributos factuais. Não atribuímos pontuações nem
            comparamos bónus ou ganhos potenciais. Dados não verificados aparecem como «Não confirmado».
          </p>
        }
      />
      <div className="container-page mt-8 space-y-8">
        <form method="get" action="/comparar" className="card p-5">
          <fieldset>
            <legend className="font-display text-lg font-semibold text-text">Operadores a comparar (máximo {MAX})</legend>
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {all.map((o) => (
                <label
                  key={o.slug}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-line bg-bg-2 px-3 text-text has-[:checked]:border-gold/70 has-[:checked]:bg-gold/10"
                >
                  <input
                    type="checkbox"
                    name="o"
                    value={o.slug}
                    defaultChecked={selectedSlugs.includes(o.slug)}
                    className="h-5 w-5 accent-[var(--color-gold)]"
                  />
                  {o.brandName}
                </label>
              ))}
            </div>
          </fieldset>
          <button type="submit" className="btn btn-primary mt-5 w-full sm:w-auto">
            Atualizar comparação
          </button>
          {requested.length > MAX ? (
            <p role="status" className="mt-3 text-sm text-gold-light">
              Foram selecionados mais de {MAX} operadores; apresentamos apenas os primeiros {MAX}.
            </p>
          ) : null}
        </form>

        <CommercialDisclosure />

        <section aria-labelledby="resultado">
          <h2 id="resultado" className="text-2xl font-semibold text-text">
            Resultado da comparação
          </h2>
          {selected.length >= 2 ? (
            <div className="mt-5">
              <OperatorComparisonTable operators={selected} />
              <p className="mt-3 text-sm text-muted">
                Em ecrãs pequenos, deslize a tabela na horizontal para ver todos os operadores.
              </p>
            </div>
          ) : (
            <p className="card mt-5 p-6 text-text-2">
              {selected.length === 1
                ? "Selecione pelo menos mais um operador para ver a comparação."
                : "Ainda não selecionou operadores. Escolha dois a quatro operadores acima e carregue em «Atualizar comparação»."}
            </p>
          )}
        </section>
      </div>
    </>
  );
}
