"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Columns3 } from "lucide-react";
import type { Operator, OperatorCategory } from "@/lib/schemas/operator";
import { filterOperators, sortOperators, type SortKey } from "@/lib/operator-sorting";
import { OperatorComparisonCard } from "@/components/operators/OperatorComparisonCard";
import { OperatorFilters, type CategoryFilter } from "@/components/operators/OperatorFilters";

const MAX_COMPARE = 4;

type Props = {
  operators: Operator[];
  initialCategory?: CategoryFilter;
  showFilters?: boolean;
  headingLevel?: "h2" | "h3";
};

export function OperatorExplorer({ operators, initialCategory = "all", showFilters = true, headingLevel = "h3" }: Props) {
  const [category, setCategory] = useState<CategoryFilter>(initialCategory);
  const [sort, setSort] = useState<SortKey>("name");
  const [selected, setSelected] = useState<string[]>([]);

  const visible = useMemo(() => sortOperators(filterOperators(operators, category), sort), [operators, category, sort]);

  const counts = useMemo(() => {
    const c = (cat: OperatorCategory) => operators.filter((o) => o.authorisedCategories.includes(cat)).length;
    return { all: operators.length, casino: c("casino"), sports: c("sports"), poker: c("poker") };
  }, [operators]);

  const toggle = (slug: string) =>
    setSelected((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : s.length >= MAX_COMPARE ? s : [...s, slug]));

  const compareHref = `/comparar?${selected.map((s) => `o=${encodeURIComponent(s)}`).join("&")}`;
  const selectedNames = operators.filter((o) => selected.includes(o.slug)).map((o) => o.brandName);

  return (
    <div className="space-y-4">
      {showFilters ? (
        <OperatorFilters
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
          counts={counts}
        />
      ) : null}

      <div className="flex flex-col gap-3 rounded-xl border border-dashed border-line px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite" className="text-text-2">
          {visible.length === 1 ? "1 operador apresentado" : `${visible.length} operadores apresentados`}
          {selected.length > 0
            ? ` · Selecionados para comparar: ${selectedNames.join(", ")}`
            : " · Selecione até 4 operadores para os comparar lado a lado."}
        </p>
        {selected.length >= 2 ? (
          <Link href={compareHref} className="btn btn-secondary shrink-0">
            <Columns3 aria-hidden="true" className="h-4 w-4" />
            Comparar {selected.length} operadores
          </Link>
        ) : (
          <Link href="/comparar" className="link shrink-0">
            Abrir comparador
          </Link>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="card p-6 text-text-2">Nenhum operador analisado tem licença ativa verificada para esta categoria.</p>
      ) : (
        <ul className="space-y-3.5">
          {visible.map((op) => {
            const checked = selected.includes(op.slug);
            const disabled = !checked && selected.length >= MAX_COMPARE;
            return (
              <li key={op.slug}>
                <OperatorComparisonCard
                  operator={op}
                  headingLevel={headingLevel}
                  compareControl={
                    <label
                      className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-lg border px-3 text-sm ${
                        checked ? "border-gold/70 bg-gold/10 text-text" : "border-line text-text-2"
                      } ${disabled ? "cursor-not-allowed opacity-60" : "hover:border-gold/50"}`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        disabled={disabled}
                        onChange={() => toggle(op.slug)}
                        className="h-5 w-5 accent-[var(--color-gold)]"
                      />
                      <span>
                        Comparar<span className="sr-only"> {op.brandName}</span>
                      </span>
                    </label>
                  }
                />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
