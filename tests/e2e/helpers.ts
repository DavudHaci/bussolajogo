import type { APIRequestContext } from "@playwright/test";

/** Lê os caminhos publicados a partir do sitemap gerado. */
export async function sitemapPaths(request: APIRequestContext): Promise<string[]> {
  const res = await request.get("/sitemap.xml");
  const xml = await res.text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
}

export const KEY_PAGES = [
  "/",
  "/operadores",
  "/operadores/esc-online",
  "/casinos-online",
  "/apostas-desportivas",
  "/poker-online",
  "/comparar?o=888&o=betclic&o=bwin&o=esc-online",
  "/licencas-srij",
  "/metodos-de-pagamento",
  "/jogo-responsavel",
  "/autoexclusao",
  "/guias",
  "/guias/como-verificar-uma-licenca-srij",
  "/metodologia",
  "/transparencia-comercial",
  "/informacoes-legais",
  "/politica-de-privacidade",
  "/politica-de-cookies",
  "/contactos",
];
