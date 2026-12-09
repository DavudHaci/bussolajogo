/**
 * Gera os ficheiros da identidade visual a partir do nome configurado em
 * config/site.ts. Executar com `npm run brand:generate` após alterar o nome.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { siteConfig } from "../config/site";
import {
  BRAND_COLORS,
  DARK_BG_PALETTE,
  LIGHT_BG_PALETTE,
  splitWordmark,
  symbolMarkup,
  type SymbolPalette,
} from "../lib/brand";

const root = join(__dirname, "..");
const brandDir = join(root, "public", "brand");
mkdirSync(brandDir, { recursive: true });

const FONT = "Sora, Manrope, 'Helvetica Neue', Helvetica, Arial, sans-serif";

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function logoSvg(palette: SymbolPalette, textColor: string, accentColor: string): string {
  const { lead, accent } = splitWordmark(siteConfig.WEBSITE_NAME);
  const width = 64 + Math.round((lead.length + accent.length + 1) * 15.5);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 48" width="${width}" height="48" role="img" aria-label="${escapeXml(siteConfig.WEBSITE_NAME)}">
<title>${escapeXml(siteConfig.WEBSITE_NAME)}</title>
${symbolMarkup(palette)}
<text x="58" y="32" font-family="${FONT}" font-size="25" font-weight="600" letter-spacing="-0.3" fill="${textColor}">${escapeXml(lead)}${accent ? ` <tspan fill="${accentColor}">${escapeXml(accent)}</tspan>` : ""}</text>
</svg>
`;
}

function iconSvg(size: number, rounded: boolean): string {
  const r = rounded ? Math.round(size * 0.22) : 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="${size}" height="${size}">
<rect width="48" height="48" rx="${(r / size) * 48}" fill="${BRAND_COLORS.hero}"/>
<g transform="translate(4.8 4.8) scale(0.8)">${symbolMarkup(DARK_BG_PALETTE)}</g>
</svg>
`;
}

function ogSvg(): string {
  const { lead, accent } = splitWordmark(siteConfig.WEBSITE_NAME);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<defs>
  <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="${BRAND_COLORS.hero}"/>
    <stop offset="1" stop-color="${BRAND_COLORS.bg}"/>
  </linearGradient>
</defs>
<rect width="1200" height="630" fill="url(#g)"/>
<rect x="40" y="40" width="1120" height="550" rx="28" fill="none" stroke="${BRAND_COLORS.gold}" stroke-opacity="0.35" stroke-width="2"/>
<g transform="translate(96 150) scale(2.6)">${symbolMarkup(DARK_BG_PALETTE)}</g>
<text x="250" y="222" font-family="${FONT}" font-size="64" font-weight="700" fill="${BRAND_COLORS.text}">${escapeXml(lead)}${accent ? ` <tspan fill="${BRAND_COLORS.gold}">${escapeXml(accent)}</tspan>` : ""}</text>
<text x="96" y="340" font-family="${FONT}" font-size="40" font-weight="600" fill="${BRAND_COLORS.text}">Operadores licenciados em Portugal</text>
<text x="96" y="396" font-family="${FONT}" font-size="28" fill="#B2C0B6">Licenças SRIJ, condições de utilização e jogo responsável</text>
<text x="96" y="536" font-family="${FONT}" font-size="24" font-weight="600" fill="${BRAND_COLORS.goldLight}">18+  |  Guia editorial independente  |  Jogue de forma responsável</text>
</svg>
`;
}

/** Ficheiro ICO com imagens PNG embebidas (formato suportado desde o Windows Vista). */
function buildIco(pngs: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries: Buffer[] = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

async function main() {
  const logoDark = logoSvg(DARK_BG_PALETTE, BRAND_COLORS.text, BRAND_COLORS.gold);
  const logoLight = logoSvg(LIGHT_BG_PALETTE, BRAND_COLORS.ink, "#8A6A26");
  writeFileSync(join(brandDir, "logo.svg"), logoDark);
  writeFileSync(join(brandDir, "logo-dark.svg"), logoDark);
  writeFileSync(join(brandDir, "logo-light.svg"), logoLight);

  const favicon = iconSvg(48, true);
  writeFileSync(join(root, "public", "favicon.svg"), favicon);
  writeFileSync(join(brandDir, "favicon.svg"), favicon);

  const icoPngs = await Promise.all(
    [16, 32, 48].map(async (size) => ({
      size,
      data: await sharp(Buffer.from(iconSvg(size, true)), { density: 384 }).resize(size, size).png().toBuffer(),
    })),
  );
  writeFileSync(join(root, "app", "favicon.ico"), buildIco(icoPngs));

  await sharp(Buffer.from(iconSvg(180, false)), { density: 384 })
    .resize(180, 180)
    .png()
    .toFile(join(root, "public", "apple-touch-icon.png"));

  await sharp(Buffer.from(iconSvg(512, true)), { density: 384 })
    .resize(512, 512)
    .png()
    .toFile(join(brandDir, "icon-512.png"));

  await sharp(Buffer.from(ogSvg()), { density: 144 })
    .resize(1200, 630)
    .png({ compressionLevel: 9 })
    .toFile(join(brandDir, "og-image.png"));

  console.log("Identidade visual gerada para:", siteConfig.WEBSITE_NAME);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
