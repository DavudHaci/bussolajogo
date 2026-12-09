import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { LINHA_1414 } from "@/config/official-resources";

/**
 * Aviso de risco apresentado no topo de todas as páginas, fora do alcance
 * do banner de cookies (que surge no fundo do ecrã).
 */
export function ResponsibleGamblingNotice() {
  return (
    <aside aria-label="Aviso de jogo responsável" className="border-b border-bordeaux/60 bg-[#2a0f17]">
      <div className="container-page flex flex-wrap items-center gap-x-3 gap-y-1 py-2.5 text-sm text-text">
        <ShieldAlert aria-hidden="true" className="h-4 w-4 shrink-0 text-gold-light" />
        <p className="min-w-0 flex-1">
          <strong className="font-bold">18+</strong>
          <span aria-hidden="true"> | </span>
          <span className="sr-only">. </span>O jogo envolve riscos financeiros e de dependência. Jogue de forma
          responsável. Apoio gratuito e confidencial:{" "}
          <a href={`tel:${LINHA_1414.phone}`} className="font-semibold text-gold-light underline">
            Linha 1414
          </a>
          .
        </p>
        <Link href="/jogo-responsavel" className="inline-flex min-h-8 items-center font-semibold text-gold-light underline">
          Jogo responsável
        </Link>
      </div>
    </aside>
  );
}
