/**
 * Validação de dados e de prontidão para produção.
 *
 *   npm run validate:data        — dados, conteúdo e código-fonte (deve passar sempre)
 *   npm run validate:production  — inclui identidade do editor, domínio, relações comerciais e datas
 *
 * Termina com código 1 se existir algum erro.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { getAllOperatorRecords } from "@/lib/operators";
import { getAllGuides } from "@/lib/guides";
import { srijRegisterSnapshot } from "@/data/srij-register-snapshot";
import { checkData, checkProduction, checkSourceText, type CheckResult } from "@/lib/production-checks";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE_DIRS = ["app", "components", "data", "config", "lib"];
const EXCLUDED_FILES = new Set(["lib/content-language.ts", "lib/production-checks.ts"]);

function listSourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return listSourceFiles(full);
    return /\.(ts|tsx)$/.test(name) ? [full] : [];
  });
}

const mode = process.argv.includes("--mode=production") ? "production" : "data";
const results: CheckResult[] = [];

try {
  const operators = getAllOperatorRecords();
  results.push(
    ...checkData({
      config: siteConfig,
      operators,
      guides: getAllGuides(),
      register: srijRegisterSnapshot,
      publicDir: path.join(ROOT, "public"),
    }),
  );
  const files = SOURCE_DIRS.flatMap((d) => listSourceFiles(path.join(ROOT, d)))
    .map((full) => ({ file: path.relative(ROOT, full), text: readFileSync(full, "utf8") }))
    .filter((f) => !EXCLUDED_FILES.has(f.file));
  results.push(...checkSourceText(files));
  if (mode === "production") {
    results.push(...checkProduction({ config: siteConfig, operators, now: new Date() }));
  }
} catch (error) {
  results.push({ id: "schema", level: "error", message: error instanceof Error ? error.message : String(error) });
}

const errors = results.filter((r) => r.level === "error");
const warnings = results.filter((r) => r.level === "warning");

console.log(`\nValidação (${mode})\n`);
for (const r of results) console.log(`${r.level === "error" ? "✗" : "!"} [${r.id}] ${r.message}`);
console.log(`\n${errors.length} erro(s), ${warnings.length} aviso(s).`);

if (errors.length > 0) {
  console.log(
    mode === "production"
      ? "\nPublicação bloqueada. Corrija os erros acima com informação real — nunca com dados presumidos.\n"
      : "\nCorrija os erros acima.\n",
  );
  process.exit(1);
}
console.log("\nOK.\n");
