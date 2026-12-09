"use client";

import { useId } from "react";
import type { OperatorCategory } from "@/lib/schemas/operator";
import { CATEGORY_LABELS } from "@/lib/operator-labels";
import { SORT_OPTIONS, type SortKey } from "@/lib/operator-sorting";

export type CategoryFilter = OperatorCategory | "all";

const FILTERS: { value: CategoryFilter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "casino", label: CATEGORY_LABELS.casino },
  { value: "sports", label: CATEGORY_LABELS.sports },
  { value: "poker", label: CATEGORY_LABELS.poker },
];

type Props = {
  category: CategoryFilter;
  onCategoryChange: (c: CategoryFilter) => void;
  sort: SortKey;
  onSortChange: (s: SortKey) => void;
  counts: Record<CategoryFilter, number>;
};

export function OperatorFilters({ category, onCategoryChange, sort, onSortChange, counts }: Props) {
  const sortId = useId();
  const sortDescId = useId();
  return (
    <div className="card flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-end lg:justify-between">
      <div role="group" aria-label="Filtrar por categoria autorizada" className="min-w-0">
        <p className="mb-2 text-sm font-semibold text-text" aria-hidden="true">
          Categoria autorizada
        </p>
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = category === f.value;
            return (
              <button
                key={f.value}
                type="button"
                aria-pressed={active}
                onClick={() => onCategoryChange(f.value)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                  active
                    ? "border-gold bg-gold text-[#0b120f]"
                    : "border-line bg-bg-2 text-text-2 hover:border-gold/60 hover:text-text"
                }`}
              >
                {f.label}
                <span
                  className={`rounded-full px-1.5 text-xs ${active ? "bg-[#0b120f]/15" : "bg-card-2 text-muted"}`}
                  aria-label={`${counts[f.value]} operadores`}
                >
                  {counts[f.value]}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="w-full lg:w-72">
        <label htmlFor={sortId} className="mb-2 block text-sm font-semibold text-text">
          Ordenar por
        </label>
        <select
          id={sortId}
          value={sort}
          aria-describedby={sortDescId}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
          className="min-h-11 w-full rounded-lg border border-line bg-bg-2 px-3 text-sm text-text"
        >
          {(Object.keys(SORT_OPTIONS) as SortKey[]).map((key) => (
            <option key={key} value={key}>
              {SORT_OPTIONS[key].label}
            </option>
          ))}
        </select>
        <p id={sortDescId} className="mt-1.5 text-xs text-muted">
          {SORT_OPTIONS[sort].description}
        </p>
      </div>
    </div>
  );
}
