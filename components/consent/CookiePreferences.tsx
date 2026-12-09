"use client";

import { useEffect, useId, useRef, useState } from "react";
import { X } from "lucide-react";
import { CONSENT_CATEGORIES, type ConsentCategory } from "@/data/cookies";
import { OPEN_PREFERENCES_EVENT, saveConsent, type ConsentState } from "@/lib/consent";

type Choices = { analiticos: boolean; publicidade: boolean };

export function CookiePreferences({ current }: { current: ConsentState | null }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [choices, setChoices] = useState<Choices>({ analiticos: false, publicidade: false });

  useEffect(() => {
    const open = () => {
      setChoices({ analiticos: current?.analiticos ?? false, publicidade: current?.publicidade ?? false });
      dialogRef.current?.showModal();
    };
    window.addEventListener(OPEN_PREFERENCES_EVENT, open);
    return () => window.removeEventListener(OPEN_PREFERENCES_EVENT, open);
  }, [current]);

  const commit = (next: Choices) => {
    saveConsent(next);
    dialogRef.current?.close();
  };

  const optional: Exclude<ConsentCategory, "necessarios">[] = ["analiticos", "publicidade"];

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="m-auto w-[min(40rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] rounded-2xl border border-line bg-bg-2 p-0 text-text backdrop:bg-black/70"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line p-5">
        <div>
          <h2 id={titleId} className="font-display text-xl font-semibold">
            Preferências de cookies
          </h2>
          <p className="mt-1 text-sm text-text-2">
            Escolha que categorias autoriza. As categorias opcionais estão desativadas por defeito e pode alterar a
            sua escolha a qualquer momento.
          </p>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line hover:border-gold"
        >
          <X aria-hidden="true" className="h-5 w-5" />
          <span className="sr-only">Fechar sem guardar</span>
        </button>
      </div>
      <form
        className="space-y-4 p-5"
        onSubmit={(e) => {
          e.preventDefault();
          commit(choices);
        }}
      >
        <fieldset className="rounded-xl border border-line bg-card p-4">
          <legend className="sr-only">{CONSENT_CATEGORIES.necessarios.label}</legend>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-semibold">{CONSENT_CATEGORIES.necessarios.label}</p>
              <p className="mt-1 text-sm text-text-2">{CONSENT_CATEGORIES.necessarios.description}</p>
            </div>
            <span className="shrink-0 rounded-full bg-emerald px-3 py-1 text-xs font-semibold text-text">Sempre ativos</span>
          </div>
        </fieldset>
        {optional.map((key) => {
          const cat = CONSENT_CATEGORIES[key];
          const inputId = `consent-${key}`;
          return (
            <div key={key} className="rounded-xl border border-line bg-card p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <label htmlFor={inputId} className="font-semibold">
                    {cat.label}
                  </label>
                  <p id={`${inputId}-desc`} className="mt-1 text-sm text-text-2">
                    {cat.description}
                  </p>
                </div>
                <input
                  id={inputId}
                  type="checkbox"
                  role="switch"
                  aria-describedby={`${inputId}-desc`}
                  checked={choices[key]}
                  onChange={(e) => setChoices((c) => ({ ...c, [key]: e.target.checked }))}
                  className="mt-1 h-6 w-6 shrink-0 cursor-pointer accent-[var(--color-gold)]"
                />
              </div>
            </div>
          );
        })}
        <div className="grid gap-2 pt-2 sm:grid-cols-3">
          <button type="button" className="btn btn-secondary" onClick={() => commit({ analiticos: false, publicidade: false })}>
            Rejeitar todos
          </button>
          <button type="submit" className="btn btn-secondary">
            Guardar escolhas
          </button>
          <button type="button" className="btn btn-secondary" onClick={() => commit({ analiticos: true, publicidade: true })}>
            Aceitar todos
          </button>
        </div>
      </form>
    </dialog>
  );
}
