import { expect, test } from "@playwright/test";
import { classifyOutboundUrl } from "@/lib/outbound-links";
import { getLicensedOutboundDomains, getPublishedOperators } from "@/lib/operators";
import { sitemapPaths } from "./helpers";

/**
 * Requisitos de destino da certificação Google «online gambling-promoting
 * content» (afiliados/agregadores), Gambling and games policy, consultada em 2026-12-10.
 */

test("todas as ligações externas são para entidades públicas ou operadores com licença ativa", async ({ page, request }) => {
  const licensed = getLicensedOutboundDomains();
  const violations: string[] = [];
  for (const p of await sitemapPaths(request)) {
    await page.goto(p);
    const hrefs = await page.$$eval('a[href^="http"]', (as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const href of hrefs) {
      if (classifyOutboundUrl(href, licensed) === "nao-autorizado") violations.push(`${p}: ${href}`);
    }
  }
  expect(violations).toEqual([]);
});

test("ligações para operadores usam a ligação de acompanhamento definida", async ({ page }) => {
  for (const op of getPublishedOperators()) {
    await page.goto(`/operadores/${op.slug}`);
    const link = page.locator("main").getByRole("link", { name: new RegExp(op.officialPortugueseDomain.replace(/\./g, "\\.")) });
    await expect(link.first()).toHaveAttribute("href", op.outboundTrackingUrl!);
    await expect(link.first()).not.toHaveAttribute("rel", /sponsored/);
  }
  await page.goto("/comparar?o=888&o=betclic");
  await expect(page.getByRole("table").getByRole("link", { name: /www\.888\.pt/ })).toHaveAttribute(
    "href",
    getPublishedOperators().find((o) => o.slug === "888")!.outboundTrackingUrl!,
  );
});

test("rodapé: declaração de ligações, entidades licenciadas com n.º de licença, responsável pelo tratamento e termos", async ({ page, request }) => {
  const operators = getPublishedOperators();
  for (const p of await sitemapPaths(request)) {
    await page.goto(p);
    const footer = page.getByRole("contentinfo");
    const statement = footer.getByTestId("outbound-links-statement");
    await expect(statement, p).toBeVisible();
    await expect(statement).toContainText("exclusivamente para entidades licenciadas e autorizadas pelo Serviço de Regulação e Inspeção de Jogos");
    for (const op of operators) {
      await expect(statement).toContainText(op.legalEntity);
      for (const l of op.licenceReferences) await expect(statement).toContainText(`n.º ${l.number}`);
    }
    await expect(footer).toContainText("Responsável pelo tratamento de dados");
    await expect(footer.getByRole("link", { name: "Política de privacidade" }).first()).toBeVisible();
    await expect(footer.getByRole("link", { name: "Termos e condições" }).first()).toBeVisible();
  }
});

test("aviso de idade e recursos de apoio visíveis sem deslocar a página", async ({ page }) => {
  for (const width of [320, 1440]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const notice = page.getByRole("complementary", { name: "Aviso de jogo responsável" });
    await expect(notice).toBeInViewport();
    await expect(notice).toContainText("18+");
    await expect(notice.getByRole("link", { name: "Linha 1414" })).toBeInViewport();
  }
});
