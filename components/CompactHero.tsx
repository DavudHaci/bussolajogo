import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { SRIJ } from "@/config/official-resources";
import { ExternalLink } from "@/components/ExternalLink";
import { formatDate } from "@/lib/format";

export function CompactHero({ operatorCount, verifiedOn }: { operatorCount: number; verifiedOn: string }) {
  return (
    <section
      aria-labelledby="hero-titulo"
      className="relative overflow-hidden border-b border-line bg-gradient-to-br from-hero via-[#0d1d16] to-bg"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rotate-45 rounded-3xl border border-gold/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-16 h-40 w-40 rotate-45 rounded-2xl border border-gold/10"
      />
      <div className="container-page relative py-10 sm:py-14">
        <p className="eyebrow">Guia editorial independente</p>
        <h1 id="hero-titulo" className="mt-3 max-w-3xl text-3xl font-semibold text-text sm:text-4xl lg:text-[2.75rem]">
          Casinos online e plataformas licenciadas em Portugal
        </h1>
        <p className="mt-4 max-w-2xl text-base text-text-2 sm:text-lg">
          Consulte informações sobre operadores autorizados, licenças SRIJ, condições de utilização e mecanismos de
          proteção dos jogadores.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="#operadores" className="btn btn-primary">
            Consultar operadores
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link href="/metodologia" className="btn btn-secondary">
            Como verificamos as licenças
          </Link>
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
          <BadgeCheck aria-hidden="true" className="h-4 w-4 text-gold" />
          {operatorCount} operadores analisados a partir do{" "}
          <ExternalLink href={SRIJ.urls.licensedOperators}>registo oficial do SRIJ</ExternalLink>, consultado em{" "}
          {formatDate(verifiedOn)}.
        </p>
      </div>
    </section>
  );
}
