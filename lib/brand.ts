/**
 * Identidade visual original do website: um losango com uma agulha inclinada,
 * evocando orientação. Não reproduz símbolos oficiais, regulatórios ou de marcas.
 */
export const BRAND_COLORS = {
  bg: "#090F0D",
  hero: "#10241B",
  emerald: "#163A2C",
  green: "#24523D",
  gold: "#D4AF65",
  goldLight: "#E7CB91",
  text: "#F4F3EC",
  ink: "#0B120F",
} as const;

export type SymbolPalette = {
  frame: string;
  north: string;
  south: string;
  hub: string;
};

export const DARK_BG_PALETTE: SymbolPalette = {
  frame: BRAND_COLORS.gold,
  north: BRAND_COLORS.goldLight,
  south: "#3E8A66",
  hub: BRAND_COLORS.bg,
};

export const LIGHT_BG_PALETTE: SymbolPalette = {
  frame: "#9A7A34",
  north: "#B8913F",
  south: BRAND_COLORS.emerald,
  hub: "#FFFFFF",
};

/** Conteúdo interno do símbolo, numa grelha de 48 × 48. */
export function symbolMarkup(p: SymbolPalette): string {
  return [
    `<path d="M24 3.5 44.5 24 24 44.5 3.5 24Z" fill="none" stroke="${p.frame}" stroke-width="2.6" stroke-linejoin="round"/>`,
    `<g transform="rotate(32 24 24)">`,
    `<path d="M24 9.5 29 24H19Z" fill="${p.north}"/>`,
    `<path d="M24 38.5 19 24H29Z" fill="${p.south}"/>`,
    `</g>`,
    `<circle cx="24" cy="24" r="2.4" fill="${p.hub}"/>`,
  ].join("");
}

export function splitWordmark(name: string): { lead: string; accent: string } {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return { lead: name, accent: "" };
  const accent = parts.pop() ?? "";
  return { lead: parts.join(" "), accent };
}
