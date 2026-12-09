import { pageMetadata } from "@/lib/seo";
import { cookieInventory, CONSENT_CATEGORIES } from "@/data/cookies";
import { LegalPageLayout } from "@/components/legal/LegalPageLayout";
import { CookiePreferencesButton } from "@/components/consent/CookiePreferencesButton";

export const metadata = pageMetadata({
  title: "Política de cookies",
  description: "Inventário completo dos cookies utilizados neste website, finalidades, duração e como gerir o seu consentimento.",
  path: "/politica-de-cookies",
});

export default function CookiesPage() {
  return (
    <LegalPageLayout
      title="Política de cookies"
      crumbs={[{ name: "Política de cookies", path: "/politica-de-cookies" }]}
      updatedOn="2026-12-09"
    >
      <p>
        Os cookies são pequenos ficheiros guardados no seu dispositivo. Este website utiliza apenas um cookie estritamente
        necessário e não carrega scripts, tipos de letra, imagens ou serviços de terceiros. Os tipos de letra são servidos
        a partir do nosso próprio domínio.
      </p>

      <h2>Inventário de cookies</h2>
      <div className="table-wrap" role="region" aria-label="Inventário de cookies" tabIndex={0}>
        <table className="data-table min-w-[40rem]">
          <caption className="sr-only">Cookies utilizados neste website</caption>
          <thead>
            <tr>
              <th scope="col">Nome</th>
              <th scope="col">Fornecedor</th>
              <th scope="col">Finalidade</th>
              <th scope="col">Duração</th>
              <th scope="col">Consentimento</th>
            </tr>
          </thead>
          <tbody>
            {cookieInventory.map((c) => (
              <tr key={c.name}>
                <th scope="row">
                  <code>{c.name}</code>
                </th>
                <td>{c.provider}</td>
                <td>{c.purpose}</td>
                <td>{c.duration}</td>
                <td>{c.requiresConsent ? "Necessário" : "Isento (estritamente necessário)"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Categorias de consentimento</h2>
      <ul>
        {Object.values(CONSENT_CATEGORIES).map((cat) => (
          <li key={cat.label}>
            <strong>{cat.label}:</strong> {cat.description}{" "}
            {cat.activeServices.length === 0 ? "Serviços ativos: nenhum." : `Serviços ativos: ${cat.activeServices.join(", ")}.`}
          </li>
        ))}
      </ul>
      <p>
        As categorias opcionais estão desativadas por defeito. Rejeitar é tão simples como aceitar, e a rejeição não limita
        o acesso ao conteúdo. Mesmo que aceite todas as categorias, nenhum serviço adicional é ativado enquanto não existir
        nenhum serviço configurado nessa categoria; se isso mudar, voltaremos a pedir o seu consentimento.
      </p>

      <h2>Gerir ou retirar o consentimento</h2>
      <p>Pode alterar a sua escolha a qualquer momento, aqui ou através da ligação permanente no rodapé.</p>
      <CookiePreferencesButton />
      <p>Pode também apagar os cookies nas definições do seu navegador.</p>
    </LegalPageLayout>
  );
}
