import { existsSync } from "node:fs";
import path from "node:path";
import { REQUIRED_PUBLISHER_FIELDS, type SiteConfig } from "@/config/site";
import { OFFICIAL_SOURCES } from "@/config/official-resources";
import type { Operator } from "@/lib/schemas/operator";
import type { Guide } from "@/data/guides";
import type { RegisterEntry } from "@/data/srij-register-snapshot";
import { findForbiddenTerms, FORBIDDEN_SCHEMA_TYPES } from "@/lib/content-language";
import { guideWordCount } from "@/lib/guides";
import { classifyOutboundUrl } from "@/lib/outbound-links";

export type CheckResult = { id: string; level: "error" | "warning"; message: string };

/** Número máximo de dias desde a última verificação no registo do SRIJ. */
export const MAX_VERIFICATION_AGE_DAYS = 35;
/** Abaixo deste valor o guia é considerado conteúdo insuficiente e bloqueia. */
export const MIN_GUIDE_WORDS = 200;
/** Abaixo deste valor é emitido um aviso para aprofundar o guia. */
export const RECOMMENDED_GUIDE_WORDS = 400;
export const MIN_GUIDES = 12;

/** Todos os URLs de um registo de operador que podem ser apresentados como ligação. */
export function operatorUrls(op: Operator): string[] {
  const urls = [op.regulatorySourceUrl, ...op.sources.map((s) => s.url)];
  if (op.authorisedAffiliateUrl) urls.push(op.authorisedAffiliateUrl);
  if (op.outboundTrackingUrl) urls.push(op.outboundTrackingUrl);
  for (const field of [op.responsibleGamblingUrl, op.termsAndConditionsUrl, op.privacyPolicyUrl]) {
    if (field.status === "verificado") urls.push(field.value, field.source.url);
  }
  for (const field of [
    op.customerSupport,
    op.paymentMethods,
    op.accountConditions,
    op.withdrawalConditions,
    op.documentedFeatures,
    op.documentedLimitations,
    op.playerProtectionTools,
  ]) {
    if (field.status === "verificado") urls.push(field.source.url);
  }
  return urls;
}

function daysBetween(isoDate: string, now: Date): number {
  return Math.floor((now.getTime() - new Date(`${isoDate}T00:00:00Z`).getTime()) / 86_400_000);
}

/** Verificações aplicáveis em qualquer ambiente (dados e conteúdo). */
export function checkData(input: {
  config: SiteConfig;
  operators: Operator[];
  guides: Guide[];
  register: RegisterEntry[];
  publicDir: string;
}): CheckResult[] {
  const { config, operators, guides, register, publicDir } = input;
  const out: CheckResult[] = [];
  const err = (id: string, message: string) => out.push({ id, level: "error", message });

  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const op of operators) {
    if (ids.has(op.id)) err("operator-unique-id", `ID duplicado: ${op.id}`);
    if (slugs.has(op.slug)) err("operator-unique-slug", `Slug duplicado: ${op.slug}`);
    ids.add(op.id);
    slugs.add(op.slug);

    const entry = register.find((r) => r.domain === op.officialPortugueseDomain);
    if (!entry) err("operator-in-register", `${op.brandName}: domínio ${op.officialPortugueseDomain} não consta do instantâneo do registo do SRIJ`);
    else if (entry.coveredSlug !== op.slug) err("operator-in-register", `${op.brandName}: instantâneo do registo não aponta para o slug ${op.slug}`);

    if (op.publicationStatus === "publicado" && op.authorisedCategories.length === 0) {
      err("operator-categories", `${op.brandName}: publicado sem nenhuma categoria com licença ativa`);
    }

    if (op.approvedLogoPath && !existsSync(path.join(publicDir, op.approvedLogoPath))) {
      err("operator-logo-file", `${op.brandName}: ficheiro de logótipo inexistente (${op.approvedLogoPath})`);
    }

    const relationship = config.AFFILIATE_RELATIONSHIPS.find((r) => r.operatorId === op.id);
    if (op.authorisedAffiliateUrl && !relationship) {
      err("affiliate-register", `${op.brandName}: ligação comercial sem relação registada em AFFILIATE_RELATIONSHIPS`);
    }
    if (op.commercialRelationshipStatus === "afiliado-ativo" && !relationship) {
      err("affiliate-register", `${op.brandName}: estado «afiliado-ativo» sem relação registada em AFFILIATE_RELATIONSHIPS`);
    }
    if (relationship && op.commercialRelationshipStatus === "sem-relacao-comercial") {
      err("affiliate-register", `${op.brandName}: relação registada mas estado indica «sem relação comercial»`);
    }

    const text = [op.commercialDisclosure, ...op.regulatoryNotes, ...op.editorialSummary.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ");
    for (const issue of findForbiddenTerms(text)) {
      err("language-pt-pt", `${op.brandName}: termo «${issue.term}» (usar «${issue.replacement}»)`);
    }
  }

  const licensedDomains = new Set(
    operators
      .filter((o) => o.publicationStatus === "publicado" && o.licenceReferences.some((l) => l.status === "ativa"))
      .map((o) => o.officialPortugueseDomain),
  );
  for (const op of operators.filter((o) => o.publicationStatus === "publicado")) {
    for (const url of operatorUrls(op)) {
      if (classifyOutboundUrl(url, licensedDomains) === "nao-autorizado") {
        err("outbound-links", `${op.brandName}: ligação para destino não autorizado (${url}) — só entidades públicas ou operadores com licença ativa`);
      }
    }
  }

  for (const rel of config.AFFILIATE_RELATIONSHIPS) {
    if (!ids.has(rel.operatorId)) err("affiliate-register", `Relação comercial com operador desconhecido: ${rel.operatorId}`);
  }

  if (config.PAID_ADVERTISING_ENABLED && config.GOOGLE_GAMBLING_CERTIFICATION_STATUS !== "aprovada") {
    err("google-certification", "PAID_ADVERTISING_ENABLED está ativo sem certificação Google de jogo aprovada");
  }

  if (guides.length < MIN_GUIDES) err("guides-count", `São necessários ${MIN_GUIDES} guias; existem ${guides.length}`);
  const guideSlugs = new Set<string>();
  const knownSources = new Set(OFFICIAL_SOURCES.map((s) => s.id));
  const openings = new Set<string>();
  for (const g of guides) {
    if (guideSlugs.has(g.slug)) err("guide-unique-slug", `Slug de guia duplicado: ${g.slug}`);
    guideSlugs.add(g.slug);
    const words = guideWordCount(g);
    if (words < MIN_GUIDE_WORDS) err("guide-length", `${g.slug}: ${words} palavras (mínimo ${MIN_GUIDE_WORDS})`);
    else if (words < RECOMMENDED_GUIDE_WORDS) {
      out.push({ id: "guide-length", level: "warning", message: `${g.slug}: ${words} palavras (recomendado ${RECOMMENDED_GUIDE_WORDS})` });
    }
    if (g.sourceIds.length === 0) err("guide-sources", `${g.slug}: sem fontes`);
    for (const id of g.sourceIds) if (!knownSources.has(id)) err("guide-sources", `${g.slug}: fonte desconhecida ${id}`);
    const opening = g.sections[0]?.paragraphs[0] ?? "";
    if (openings.has(opening)) err("guide-unique-content", `${g.slug}: parágrafo inicial duplicado`);
    openings.add(opening);
    const text = [g.title, g.description, ...g.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.list ?? [])])].join(" ");
    for (const issue of findForbiddenTerms(text)) {
      err("language-pt-pt", `${g.slug}: termo «${issue.term}» (usar «${issue.replacement}»)`);
    }
  }

  return out;
}

/** Verifica ficheiros de código-fonte (texto) contra termos e marcação proibidos. */
export function checkSourceText(files: { file: string; text: string }[]): CheckResult[] {
  const out: CheckResult[] = [];
  for (const { file, text } of files) {
    for (const issue of findForbiddenTerms(text)) {
      out.push({ id: "language-pt-pt", level: "error", message: `${file}: termo «${issue.term}» (usar «${issue.replacement}»)` });
    }
    for (const type of FORBIDDEN_SCHEMA_TYPES) {
      if (new RegExp(`["']@type["']\\s*:\\s*["']${type}["']`).test(text)) {
        out.push({ id: "structured-data", level: "error", message: `${file}: marcação Schema.org «${type}» não permitida` });
      }
    }
    if (/<(img|script|iframe)[^>]+src=["']https?:\/\//i.test(text)) {
      out.push({ id: "third-party-assets", level: "error", message: `${file}: recurso externo incorporado (img/script/iframe)` });
    }
  }
  return out;
}

/** Verificações que só bloqueiam a publicação em produção. */
export function checkProduction(input: { config: SiteConfig; operators: Operator[]; now: Date }): CheckResult[] {
  const { config, operators, now } = input;
  const out: CheckResult[] = [];
  const err = (id: string, message: string) => out.push({ id, level: "error", message });

  for (const field of REQUIRED_PUBLISHER_FIELDS) {
    if (!config[field]) err("publisher-identity", `Campo obrigatório por preencher em config/site.ts: ${field}`);
  }
  if (config.WEBSITE_NAME_IS_PROVISIONAL) err("website-name", "O nome do website ainda é provisório (WEBSITE_NAME_IS_PROVISIONAL)");

  let url: URL | null = null;
  try {
    url = new URL(config.WEBSITE_DOMAIN);
  } catch {
    err("website-domain", `WEBSITE_DOMAIN inválido: ${config.WEBSITE_DOMAIN}`);
  }
  if (url) {
    if (url.protocol !== "https:") err("website-domain", "WEBSITE_DOMAIN tem de usar https (definir NEXT_PUBLIC_SITE_URL)");
    if (["localhost", "127.0.0.1"].includes(url.hostname)) err("website-domain", "WEBSITE_DOMAIN aponta para localhost");
  }

  for (const op of operators.filter((o) => o.publicationStatus === "publicado")) {
    if (op.commercialRelationshipStatus === "nao-confirmado") {
      err("commercial-status", `${op.brandName}: relação comercial por confirmar pelo titular`);
    }
    if (op.commercialRelationshipStatus === "sem-relacao-comercial" && !config.AFFILIATE_RELATIONSHIPS_CONFIRMED_BY_OWNER) {
      err("commercial-status", `${op.brandName}: «sem relação comercial» sem confirmação do titular (AFFILIATE_RELATIONSHIPS_CONFIRMED_BY_OWNER)`);
    }
    const age = daysBetween(op.licenceVerificationDate, now);
    if (age > MAX_VERIFICATION_AGE_DAYS) {
      err("verification-age", `${op.brandName}: licença verificada há ${age} dias (máximo ${MAX_VERIFICATION_AGE_DAYS})`);
    }
  }

  const contentAge = daysBetween(config.CONTENT_VERIFICATION_DATE, now);
  if (contentAge > MAX_VERIFICATION_AGE_DAYS) {
    err("verification-age", `CONTENT_VERIFICATION_DATE tem ${contentAge} dias (máximo ${MAX_VERIFICATION_AGE_DAYS})`);
  }
  if (contentAge < 0) err("verification-age", "CONTENT_VERIFICATION_DATE está no futuro");

  return out;
}
