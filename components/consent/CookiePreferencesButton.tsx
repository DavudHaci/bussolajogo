"use client";

import { Settings2 } from "lucide-react";
import { openCookiePreferences } from "@/lib/consent";

export function CookiePreferencesButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openCookiePreferences}
      className={`inline-flex min-h-11 items-center gap-2 self-start rounded-lg text-sm font-semibold text-gold-light underline underline-offset-4 ${className}`}
    >
      <Settings2 aria-hidden="true" className="h-4 w-4" />
      Gerir preferências de cookies
    </button>
  );
}
