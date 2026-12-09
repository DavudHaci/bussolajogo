import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";
import { getPublishedOperators } from "@/lib/operators";
import { getAllGuides } from "@/lib/guides";

const STATIC_PATHS = [
  "/",
  "/operadores",
  "/casinos-online",
  "/apostas-desportivas",
  "/poker-online",
  "/comparar",
  "/licencas-srij",
  "/metodos-de-pagamento",
  "/jogo-responsavel",
  "/autoexclusao",
  "/guias",
  "/metodologia",
  "/politica-editorial",
  "/transparencia-comercial",
  "/sobre-nos",
  "/contactos",
  "/informacoes-legais",
  "/politica-de-privacidade",
  "/politica-de-cookies",
  "/termos-e-condicoes",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  // Datas reais de revisão do conteúdo; nunca a data de compilação.
  const contentDate = siteConfig.CONTENT_VERIFICATION_DATE;
  return [
    ...STATIC_PATHS.map((path) => ({ url: absoluteUrl(path), lastModified: contentDate })),
    ...getPublishedOperators().map((op) => ({
      url: absoluteUrl(`/operadores/${op.slug}`),
      lastModified: op.editorialReviewDate,
    })),
    ...getAllGuides().map((g) => ({ url: absoluteUrl(`/guias/${g.slug}`), lastModified: g.updatedOn })),
  ];
}