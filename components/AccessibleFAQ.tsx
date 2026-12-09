"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/data/faq";

/** Acordeão segundo o padrão WAI-ARIA: botões com aria-expanded e painéis associados. */
export function AccessibleFAQ({ items, headingLevel = "h3" }: { items: FaqItem[]; headingLevel?: "h3" | "h4" }) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(null);
  const Heading = headingLevel;

  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-card">
      {items.map((item, i) => {
        const expanded = open === i;
        const buttonId = `${baseId}-q-${i}`;
        const panelId = `${baseId}-a-${i}`;
        return (
          <div key={item.question}>
            <Heading className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : i)}
                className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-semibold text-text transition-colors hover:bg-card-2"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={`h-5 w-5 shrink-0 text-gold transition-transform ${expanded ? "rotate-180" : ""}`}
                />
              </button>
            </Heading>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!expanded} className="px-5 pb-5">
              {item.answer.map((p) => (
                <p key={p} className="text-text-2">
                  {p}
                </p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
