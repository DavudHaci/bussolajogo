const STYLES = {
  regulador: { label: "Fonte: registo do regulador", cls: "border-green bg-emerald/60 text-text" },
  lei: { label: "Fonte: legislação e SRIJ", cls: "border-green bg-emerald/40 text-text" },
  operador: { label: "Fonte: operador", cls: "border-line bg-card-2 text-text-2" },
  editorial: { label: "Interpretação editorial", cls: "border-gold/50 bg-gold/10 text-gold-light" },
  pendente: { label: "Por verificar", cls: "border-line bg-bg-2 text-muted" },
} as const;

export type SourceKind = keyof typeof STYLES;

export function SourceTypeBadge({ kind }: { kind: SourceKind }) {
  const s = STYLES[kind];
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${s.cls}`}>
      {s.label}
    </span>
  );
}
