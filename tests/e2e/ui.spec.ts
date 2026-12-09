import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { KEY_PAGES } from "./helpers";

const WIDTHS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440];

for (const path of KEY_PAGES) {
  test(`acessibilidade (axe, WCAG 2.1 AA): ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"]).analyze();
    const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`);
    expect(summary).toEqual([]);
  });
}

test("sem deslocamento horizontal entre 320 e 1440 px", async ({ page }) => {
  const failures: string[] = [];
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of KEY_PAGES) {
      await page.goto(path);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 0) failures.push(`${width}px ${path}: +${overflow}px`);
    }
  }
  expect(failures).toEqual([]);
});

test("filtros e ordenação da comparação de operadores", async ({ page }) => {
  await page.goto("/");
  const list = page.locator("#operadores ul").first();
  const cards = list.locator(":scope > li");
  const total = await cards.count();
  expect(total).toBe(8);

  await page.getByRole("button", { name: /^Poker online/ }).click();
  await expect(page.getByRole("button", { name: /^Poker online/ })).toHaveAttribute("aria-pressed", "true");
  await expect(cards).toHaveCount(2);
  await expect(list).toContainText("888");
  await expect(list).toContainText("ESCOnline");

  await page.getByRole("button", { name: /^Apostas desportivas/ }).click();
  await expect(cards).toHaveCount(4);
  await expect(list).not.toContainText("Bacanaplay");

  await page.getByRole("button", { name: /^Todos/ }).click();
  await expect(cards).toHaveCount(total);
  const names = await list.locator("h3").allInnerTexts();
  expect(names[0]).toBe("888");

  await page.getByLabel("Ordenar por").selectOption("category");
  await expect(list.locator("h3").first()).toHaveText("ESCOnline");
});

test("seleção para comparação lado a lado", async ({ page }) => {
  await page.goto("/operadores");
  await page.getByRole("checkbox", { name: "Comparar Betclic" }).check();
  await page.getByRole("checkbox", { name: "Comparar Bwin" }).check();
  await page.getByRole("link", { name: "Comparar 2 operadores" }).click();
  await expect(page).toHaveURL(/\/comparar\?o=betclic&o=bwin$/);
  const table = page.getByRole("table");
  await expect(table).toContainText("Betclic");
  await expect(table).toContainText("Bwin");
  await expect(table).toContainText("Não confirmado");
});

test("comparador limita a 4 operadores", async ({ page }) => {
  await page.goto("/operadores");
  for (const name of ["888", "Bacanaplay", "Betclic", "Bwin"]) await page.getByRole("checkbox", { name: `Comparar ${name}` }).check();
  await expect(page.getByRole("checkbox", { name: "Comparar Luckia" })).toBeDisabled();
});

test("menu móvel acessível", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/");
  await page.getByRole("button", { name: /menu/i }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("link", { name: "Operadores" }).first()).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("operadores sem dados verificados mostram «Não confirmado» e nunca classificações", async ({ page }) => {
  await page.goto("/operadores/bacanaplay");
  await expect(page.locator("main")).toContainText("Não confirmado");
  await expect(page.locator("main")).not.toContainText(/\b\d([.,]\d)?\s*\/\s*(5|10)\b/);
  await expect(page.locator("main")).not.toContainText(/bónus|bonus|promoç/i);
});
