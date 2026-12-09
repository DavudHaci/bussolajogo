import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { formatDate } from "@/lib/format";
import type { Crumb } from "@/lib/structured-data";

type Props = {
  title: string;
  lead?: ReactNode;
  crumbs: Crumb[];
  updatedOn: string;
  /** Mostra um aviso quando existem dados do editor por confirmar. */
  hasPendingInformation?: boolean;
  children: ReactNode;
};

export function LegalPageLayout({ title, lead, crumbs, updatedOn, hasPendingInformation = false, children }: Props) {
  return (
    <>
      <PageHeader title={title} lead={lead} crumbs={crumbs} />
      <div className="container-page mt-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm text-muted">
            Última atualização: <time dateTime={updatedOn}>{formatDate(updatedOn)}</time>
          </p>
          {hasPendingInformation ? (
            <div role="note" className="mt-4 flex gap-3 rounded-xl border border-gold/40 bg-gold/[0.07] p-4 text-sm text-text-2">
              <AlertCircle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <p>
                Alguns dados de identificação do editor ainda não foram fornecidos e aparecem como «Informação por
                confirmar». Não apresentamos dados presumidos ou estimados.
              </p>
            </div>
          ) : null}
          <div className="prose-editorial mt-8">{children}</div>
        </div>
      </div>
    </>
  );
}

export function Pending({ value, children }: { value: string | null; children?: ReactNode }) {
  if (value) return <>{children ?? value}</>;
  return (
    <span className="rounded border border-gold/40 bg-gold/10 px-1.5 py-0.5 text-sm text-gold-light">
      Informação por confirmar
    </span>
  );
}
