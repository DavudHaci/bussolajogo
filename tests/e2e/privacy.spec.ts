import { expect, test } from "@playwright/test";
import { KEY_PAGES } from "./helpers";

const COOKIE = "consentimento_cookies";

test("nenhum pedido a terceiros em nenhuma página-chave", async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const foreign: string[] = [];
  page.on("request", (req) => {
    const url = req.url();
    if (!url.startsWith("data:") && new URL(url).origin !== origin) foreign.push(url);
  });
  for (const p of KEY_PAGES) await page.goto(p, { waitUntil: "networkidle" });
  expect(foreign).toEqual([]);
});

test("sem cookies antes do consentimento; banner visível com três opções equivalentes", async ({ page, context }) => {
  await page.goto("/");
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => document.cookie)).toBe("");
  expect(await page.evaluate(() => localStorage.length)).toBe(0);

  const banner = page.getByRole("region", { name: "Consentimento de cookies" });
  await expect(banner).toBeVisible();
  const buttons = ["Rejeitar todos", "Personalizar", "Aceitar todos"].map((n) => banner.getByRole("button", { name: n }));
  for (const b of buttons) await expect(b).toBeVisible();
  const classes = await Promise.all(buttons.map((b) => b.getAttribute("class")));
  expect(new Set(classes).size).toBe(1);
});

test("rejeitar todos guarda apenas o cookie necessário e oculta o banner", async ({ page, context }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Rejeitar todos" }).click();
  await expect(page.getByRole("region", { name: "Consentimento de cookies" })).toBeHidden();
  const cookies = await context.cookies();
  expect(cookies.map((c) => c.name)).toEqual([COOKIE]);
  const value = JSON.parse(decodeURIComponent(cookies[0]!.value));
  expect(value).toMatchObject({ analiticos: false, publicidade: false, necessarios: true });
  expect(cookies[0]!.sameSite).toBe("Lax");
  await page.reload();
  await expect(page.getByRole("region", { name: "Consentimento de cookies" })).toBeHidden();
});

test("aceitar todos não carrega serviços de terceiros", async ({ page, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  const foreign: string[] = [];
  page.on("request", (r) => {
    if (!r.url().startsWith("data:") && new URL(r.url()).origin !== origin) foreign.push(r.url());
  });
  await page.goto("/");
  await page.getByRole("button", { name: "Aceitar todos" }).click();
  await page.goto("/operadores", { waitUntil: "networkidle" });
  expect(foreign).toEqual([]);
});

test("personalizar: categorias opcionais desligadas por defeito; consentimento revogável no rodapé", async ({ page, context }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Personalizar" }).click();
  const dialog = page.getByRole("dialog", { name: "Preferências de cookies" });
  await expect(dialog).toBeVisible();
  const switches = dialog.getByRole("switch");
  await expect(switches).toHaveCount(2);
  for (const s of await switches.all()) await expect(s).not.toBeChecked();

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  expect(await context.cookies()).toEqual([]);
  await page.getByRole("region", { name: "Consentimento de cookies" }).getByRole("button", { name: "Aceitar todos" }).click();

  await page.getByRole("contentinfo").getByRole("button", { name: "Gerir preferências de cookies" }).click();
  await expect(dialog).toBeVisible();
  for (const s of await switches.all()) await expect(s).toBeChecked();
  for (const s of await switches.all()) await s.uncheck();
  await dialog.getByRole("button", { name: "Guardar escolhas" }).click();
  await expect(dialog).toBeHidden();
  const value = JSON.parse(decodeURIComponent((await context.cookies())[0]!.value));
  expect(value).toMatchObject({ analiticos: false, publicidade: false });
});

test("sem cloaking: conteúdo idêntico para Googlebot, utilizador normal e visitas com gclid", async ({ browser, baseURL }) => {
  // 24 contextos de navegador; em execução paralela completa excede o limite predefinido de 30 s.
  test.setTimeout(120_000);
  const agents = [
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36",
    "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
    "AdsBot-Google (+http://www.google.com/adsbot.html)",
  ];
  for (const path of ["/", "/operadores", "/operadores/888", "/casinos-online"]) {
    const texts: string[] = [];
    for (const ua of agents) {
      for (const suffix of ["", path.includes("?") ? "&gclid=teste" : "?gclid=teste"]) {
        const ctx = await browser.newContext({ userAgent: ua, baseURL });
        const page = await ctx.newPage();
        const res = await page.goto(path + suffix);
        expect(res?.status()).toBe(200);
        expect(new URL(page.url()).pathname).toBe(path);
        texts.push(await page.locator("main").innerText());
        await ctx.close();
      }
    }
    expect(new Set(texts).size, path).toBe(1);
  }
});
