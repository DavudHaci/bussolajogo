import type { ReactNode } from "react";
import type { Verifiable } from "@/lib/schemas/operator";

export function NotConfirmed({ detail }: { detail?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted">
      <span className="rounded border border-line px-1.5 py-0.5 text-xs font-semibold uppercase tracking-wide">
        Não confirmado
      </span>
      {detail ? <span className="sr-only">{detail}</span> : null}
    </span>
  );
}

export function VerifiedValue<T>({
  value,
  render,
}: {
  value: Verifiable<T>;
  render: (v: T) => ReactNode;
}) {
  if (value.status === "nao-confirmado") return <NotConfirmed />;
  return <>{render(value.value)}</>;
}
