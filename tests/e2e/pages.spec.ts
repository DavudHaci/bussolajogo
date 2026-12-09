import { expect, test } from "@playwright/test";
import { KEY_PAGES, sitemapPaths } from "./helpers";

test("todas as páginas do sitemap respondem 200 sem redirecionamentos", async ({ request }) => {
  const paths = await sitemapPaths(request);
  expect(paths.length).toBeGreaterThanOrEqual(40);
  for (const p of paths) {
    const res = await request.get(p, { maxRedirects: 0 });
    expect(res.status(), p).toBe(200);
  }
});

test("todas as ligações internas respondem 200", async ({ page, request }) => {
  const paths = await sitemapPaths(request);
  const links = new Set<string>();
  for (const p of paths) {
    await page.goto(p);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") ?? ""));
    for (const h of hrefs) if (h.startsWith("/")) links.add(h.split("#")[0]!);
  }
  for (const href of links) {
    const res = await request.get(href, { maxRedirects: 0 });
    expect(res.status(), href).toBe(200);
  }
});

test("ligações externas abrem em nova janela com rel seguro e nenhuma é comercial", async ({ page }) => {
  for (const p of ["/", "/operadores/betclic", "/licencas-srij"]) {
    await page.goto(p);
    const external = await page.$$eval('a[href^="http"]', (as) =>
      as.map((a) => ({ href: a.getAttribute("href"), target: a.getAttribute("target"), rel: a.getAttribute("rel") ?? "" })),
    );
    expect(external.length).toBeGreaterThan(0);
    for (const l of external) {
      expect(l.href, p).toMatch(/^https:\/\//);
      expect(l.target).toBe("_blank");
      expect(l.rel).toContain("noopener");
      expect(l.rel).not.toContain("sponsored");
    }
  }
});

test("aviso de jogo responsável e restrição 18+ visíveis em todas as páginas-chave", async ({ page }) => {
  for (const p of KEY_PAGES) {
    await page.goto(p);
    const notice = page.getByRole("complementary", { name: "Aviso de jogo responsável" });
    await expect(notice, p).toBeVisible();
    await expect(notice).toContainText("18+");
    await expect(notice).toContainText("1414");
  }
});

test("cabeçalhos de segurança", async ({ request }) => {
  const res = await request.get("/");
  const h = res.headers();
  expect(h["content-security-policy"]).toContain("default-src 'self'");
  expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(h["x-content-type-options"]).toBe("nosniff");
  expect(h["x-frame-options"]).toBe("DENY");
  expect(h["referrer-policy"]).toBeTruthy();
  expect(h["permissions-policy"]).toBeTruthy();
  expect(h["x-powered-by"]).toBeUndefined();
});

test("robots e sitemap", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("Sitemap:");
});

test("dados estruturados limitados a Organization, WebSite, Article e BreadcrumbList", async ({ page, request }) => {
  const allowed = new Set(["Organization", "WebSite", "Article", "BreadcrumbList", "ListItem"]);
  for (const p of await sitemapPaths(request)) {
    await page.goto(p);
    const blobs = await page.$$eval('script[type="application/ld+json"]', (s) => s.map((x) => x.textContent ?? ""));
    for (const b of blobs) {
      expect(b).not.toMatch(/Review|AggregateRating|ratingValue/);
      for (const m of b.matchAll(/"@type":"([^"]+)"/g)) expect(allowed.has(m[1]!), `${p}: ${m[1]}`).toBe(true);
    }
  }
});
