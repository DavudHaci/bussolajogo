import { Dices, Trophy, Spade } from "lucide-react";
import type { OperatorCategory } from "@/lib/schemas/operator";
import { CATEGORY_LABELS } from "@/lib/operator-labels";

const ICONS = { casino: Dices, sports: Trophy, poker: Spade } as const;
const ORDER: OperatorCategory[] = ["casino", "sports", "poker"];

export function CategoryChips({ categories }: { categories: readonly OperatorCategory[] }) {
  if (categories.length === 0) return <span className="text-sm text-muted">Nenhuma categoria ativa</span>;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Categorias autorizadas">
      {ORDER.filter((c) => categories.includes(c)).map((c) => {
        const Icon = ICONS[c];
        return (
          <li
            key={c}
            className="inline-flex items-center gap-1.5 rounded-full border border-green bg-emerald/70 px-2.5 py-1 text-xs font-semibold text-text"
          >
            <Icon aria-hidden="true" className="h-3.5 w-3.5 text-gold-light" />
            {CATEGORY_LABELS[c]}
          </li>
        );
      })}
    </ul>
  );
}
