import type { LicenceReference } from "@/lib/schemas/operator";
import { LICENCE_STATUS_LABELS } from "@/lib/operator-labels";

export function LicenceStatusBadge({ status }: { status: LicenceReference["status"] }) {
  const active = status === "ativa";
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
        active ? "bg-green/60 text-text" : "border border-gold/60 bg-gold/10 text-gold-light"
      }`}
    >
      {active ? "Ativa" : LICENCE_STATUS_LABELS[status]}
    </span>
  );
}

/** Lista compacta das licenças (usada nos cartões de comparação). */
export function LicenceList({ licences }: { licences: readonly LicenceReference[] }) {
  return (
    <ul className="space-y-1.5">
      {licences.map((l) => (
        <li key={l.number} className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
          <span className="font-mono font-semibold tracking-wide text-text">Licença n.º {l.number}</span>
          <span className="text-text-2">{l.licenceType}</span>
          <LicenceStatusBadge status={l.status} />
        </li>
      ))}
    </ul>
  );
}

/** Descrição completa de cada licença com averbamentos (usada nas fichas). */
export function LicenceInformation({ licences }: { licences: readonly LicenceReference[] }) {
  return (
    <div className="space-y-4">
      {licences.map((l) => (
        <section key={l.number} className="card p-5" aria-labelledby={`licenca-${l.number}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id={`licenca-${l.number}`} className="font-mono text-lg font-semibold tracking-wide text-text">
              Licença n.º {l.number}
            </h3>
            <LicenceStatusBadge status={l.status} />
          </div>
          <p className="mt-2 text-text-2">{l.registerDescription}</p>
          {l.endorsements.length > 0 ? (
            <details className="mt-3 group">
              <summary className="inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-gold-light">
                Averbamentos registados ({l.endorsements.length})
              </summary>
              <ol className="mt-2 space-y-1.5 border-l border-line pl-4 text-sm text-text-2">
                {l.endorsements.map((e) => (
                  <li key={e.number}>
                    <span className="font-semibold text-text">Averbamento n.º {e.number}:</span> {e.description}
                  </li>
                ))}
              </ol>
            </details>
          ) : null}
        </section>
      ))}
    </div>
  );
}
