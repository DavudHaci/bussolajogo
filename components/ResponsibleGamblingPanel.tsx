import Link from "next/link";
import { Phone, Mail, ShieldOff, HeartHandshake } from "lucide-react";
import { ICAD, LINHA_1414, SRIJ } from "@/config/official-resources";
import { ExternalLink } from "@/components/ExternalLink";

export function ResponsibleGamblingPanel({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <section
      aria-labelledby="painel-apoio"
      className="overflow-hidden rounded-2xl border border-gold/30 bg-gradient-to-br from-emerald via-[#11291f] to-bg-2"
    >
      <div className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.1fr_1.9fr]">
        <div>
          <p className="eyebrow">Apoio ao jogador</p>
          <Heading id="painel-apoio" className="mt-2 text-2xl font-semibold text-text">
            Se o jogo deixou de ser uma escolha, há apoio disponível
          </Heading>
          <p className="mt-3 text-text-2">
            Tem dificuldade em controlar o tempo ou o dinheiro que gasta? Tenta recuperar perdas? Os serviços abaixo
            são gratuitos e confidenciais.
          </p>
          <Link href="/jogo-responsavel" className="btn btn-secondary mt-5">
            Guia de jogo responsável
          </Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          <li className="rounded-xl border border-line bg-bg/60 p-4">
            <Phone aria-hidden="true" className="h-5 w-5 text-gold" />
            <p className="mt-2 font-semibold text-text">{LINHA_1414.name}</p>
            <p className="mt-1 text-sm text-text-2">
              {LINHA_1414.characteristics}. {LINHA_1414.hours}.
            </p>
            <a href={`tel:${LINHA_1414.phone}`} className="mt-2 inline-flex min-h-11 items-center text-lg font-bold text-gold-light underline">
              Ligar 1414
            </a>
          </li>
          <li className="rounded-xl border border-line bg-bg/60 p-4">
            <Mail aria-hidden="true" className="h-5 w-5 text-gold" />
            <p className="mt-2 font-semibold text-text">Aconselhamento por email</p>
            <p className="mt-1 text-sm text-text-2">Serviço da Linha 1414, assegurado por psicólogos clínicos.</p>
            <a href={`mailto:${LINHA_1414.email}`} className="mt-2 inline-flex min-h-11 items-center break-all font-semibold text-gold-light underline">
              {LINHA_1414.email}
            </a>
          </li>
          <li className="rounded-xl border border-line bg-bg/60 p-4">
            <ShieldOff aria-hidden="true" className="h-5 w-5 text-gold" />
            <p className="mt-2 font-semibold text-text">Autoexclusão central (SRIJ)</p>
            <p className="mt-1 text-sm text-text-2">
              Válida para todos os websites licenciados em Portugal. Mínimo de 3 meses ou por tempo indeterminado.
            </p>
            <p className="mt-2 flex flex-wrap gap-x-3">
              <Link href="/autoexclusao" className="inline-flex min-h-11 items-center font-semibold text-gold-light underline">
                Como funciona
              </Link>
              <ExternalLink href={SRIJ.urls.selfExclusion} className="inline-flex min-h-11 items-center font-semibold text-gold-light underline">
                Página do SRIJ
              </ExternalLink>
            </p>
          </li>
          <li className="rounded-xl border border-line bg-bg/60 p-4">
            <HeartHandshake aria-hidden="true" className="h-5 w-5 text-gold" />
            <p className="mt-2 font-semibold text-text">{ICAD.shortName} — tratamento especializado</p>
            <p className="mt-1 text-sm text-text-2">
              {ICAD.name}. Pré-inscrição em equipas de tratamento do SNS.
            </p>
            <ExternalLink href={ICAD.website} className="mt-2 inline-flex min-h-11 items-center font-semibold text-gold-light underline">
              Website do ICAD
            </ExternalLink>
          </li>
        </ul>
      </div>
      <p className="border-t border-line/70 bg-bg/40 px-5 py-3 text-xs text-muted sm:px-8">
        A Linha 1414 é um serviço de aconselhamento e não processa pedidos de autoexclusão nem reclamações sobre
        operadores. Fonte: SRIJ, «Serviços de apoio ao jogador», consultado em 9 de dezembro de 2026.
      </p>
    </section>
  );
}
