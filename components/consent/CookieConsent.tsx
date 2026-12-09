"use client";

import Link from "next/link";
import { Cookie } from "lucide-react";
import { openCookiePreferences, saveConsent } from "@/lib/consent";
import { useConsent } from "@/components/consent/useConsent";
import { CookiePreferences } from "@/components/consent/CookiePreferences";

/**
 * Banner não modal no fundo do ecrã. Não cobre o aviso de jogo responsável,
 * que está no topo da página. "Rejeitar todos" e "Aceitar todos" têm o mesmo
 * destaque visual.
 */
export function CookieConsent() {
  const consent = useConsent();
  const showBanner = consent === null;

  return (
    <>
      {showBanner ? (
        <section
          aria-label="Consentimento de cookies"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/40 bg-bg-2/98 shadow-[0_-12px_32px_-12px_rgb(0_0_0/0.8)]"
        >
          <div className="container-page flex max-h-[45vh] flex-col gap-4 overflow-y-auto py-4 md:flex-row md:items-center md:justify-between">
            <div className="flex gap-3">
              <Cookie aria-hidden="true" className="mt-0.5 hidden h-5 w-5 shrink-0 text-gold sm:block" />
              <p className="text-sm text-text-2">
                Utilizamos apenas um cookie estritamente necessário para guardar a sua escolha. Não está ativo nenhum
                serviço de medição de audiência ou publicidade, e nenhum será ativado sem o seu consentimento.{" "}
                <Link href="/politica-de-cookies" className="link">
                  Política de cookies
                </Link>
                .
              </p>
            </div>
            <div className="grid shrink-0 grid-cols-1 gap-2 min-[400px]:grid-cols-3">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => saveConsent({ analiticos: false, publicidade: false })}
              >
                Rejeitar todos
              </button>
              <button type="button" className="btn btn-secondary" onClick={openCookiePreferences}>
                Personalizar
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => saveConsent({ analiticos: true, publicidade: true })}
              >
                Aceitar todos
              </button>
            </div>
          </div>
        </section>
      ) : null}
      <CookiePreferences current={consent ?? null} />
    </>
  );
}
