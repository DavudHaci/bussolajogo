import Link from "next/link";
import { footerColumns } from "@/config/navigation";
import { siteConfig, PENDING_LABEL } from "@/config/site";
import { ICAD, LINHA_1414, SRIJ } from "@/config/official-resources";
import { AgeBadge } from "@/components/AgeBadge";
import { BrandSymbol } from "@/components/layout/SiteLogo";
import { CookiePreferencesButton } from "@/components/consent/CookiePreferencesButton";
import { formatDate } from "@/lib/format";
import { LicensedEntitiesNotice } from "@/components/layout/LicensedEntitiesNotice";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-line bg-bg-2">
      <div className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandSymbol className="h-9 w-9" />
              <p className="font-display text-lg font-semibold">{siteConfig.WEBSITE_NAME}</p>
            </div>
            <p className="text-sm leading-relaxed text-text-2">
              Este website é um guia editorial sobre operadores de jogos e apostas online licenciados em Portugal. Não
              exploramos jogos de fortuna ou azar, não aceitamos apostas e não gerimos contas de jogadores. Não somos
              um website oficial nem temos qualquer ligação ao SRIJ ou a outra entidade pública.
            </p>
            <p className="text-sm leading-relaxed text-text-2">
              <strong className="text-text">Transparência comercial:</strong> podemos receber comissões através de
              ligações de afiliação identificadas. Neste momento nenhuma ficha contém ligações comerciais.{" "}
              <Link href="/transparencia-comercial" className="link">
                Saiba mais
              </Link>
              .
            </p>
            <dl className="space-y-1 text-sm text-muted">
              <div>
                <dt className="inline">Editor: </dt>
                <dd className="inline text-text-2">{siteConfig.PUBLISHER_LEGAL_NAME ?? PENDING_LABEL}</dd>
              </div>
              <div>
                <dt className="inline">Contacto: </dt>
                <dd className="inline text-text-2">
                  {siteConfig.CONTACT_EMAIL ? (
                    <a className="link" href={`mailto:${siteConfig.CONTACT_EMAIL}`}>
                      {siteConfig.CONTACT_EMAIL}
                    </a>
                  ) : (
                    PENDING_LABEL
                  )}
                </dd>
              </div>
              <div>
                <dt className="inline">Registo do SRIJ consultado em: </dt>
                <dd className="inline text-text-2">{formatDate(siteConfig.CONTENT_VERIFICATION_DATE)}</dd>
              </div>
            </dl>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <p className="mb-3 text-sm font-semibold text-text">{col.title}</p>
                <ul className="space-y-1">
                  {col.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-9 items-center text-sm text-text-2 no-underline hover:text-gold-light"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <section aria-labelledby="footer-apoio" className="mt-10 grid gap-4 rounded-2xl border border-line bg-card p-5 md:grid-cols-[auto_1fr] md:items-center">
          <AgeBadge className="h-12 min-w-12 text-sm" />
          <div className="space-y-2 text-sm text-text-2">
            <h2 id="footer-apoio" className="font-display text-base font-semibold text-text">
              Jogo responsável e apoio
            </h2>
            <p>
              O jogo é proibido a menores de 18 anos e envolve riscos financeiros e de dependência.{" "}
              <a className="link" href={`tel:${LINHA_1414.phone}`}>
                {LINHA_1414.name}
              </a>{" "}
              ({LINHA_1414.hours.toLowerCase()}, {LINHA_1414.characteristics.toLowerCase()}) ·{" "}
              <a className="link" href={`mailto:${LINHA_1414.email}`}>
                {LINHA_1414.email}
              </a>{" "}
              ·{" "}
              <a className="link" href={SRIJ.urls.selfExclusion} rel="noopener noreferrer" target="_blank">
                Autoexclusão no SRIJ<span className="sr-only"> (abre numa nova janela)</span>
              </a>{" "}
              ·{" "}
              <a className="link" href={ICAD.website} rel="noopener noreferrer" target="_blank">
                ICAD<span className="sr-only"> (abre numa nova janela)</span>
              </a>
            </p>
            <p>
              Fontes oficiais:{" "}
              <a className="link" href={SRIJ.urls.licensedOperators} rel="noopener noreferrer" target="_blank">
                registo de entidades licenciadas do SRIJ<span className="sr-only"> (abre numa nova janela)</span>
              </a>{" "}
              ·{" "}
              <a className="link" href={SRIJ.urls.illegalGambling} rel="noopener noreferrer" target="_blank">
                informação do SRIJ sobre jogo ilegal<span className="sr-only"> (abre numa nova janela)</span>
              </a>
            </p>
          </div>
        </section>

        <LicensedEntitiesNotice />

        <div className="mt-8 space-y-4 border-t border-line pt-6 text-sm text-muted">
          <p>
            <span>Responsável pelo tratamento de dados: </span>
            <span className="text-text-2">{siteConfig.DATA_CONTROLLER ?? PENDING_LABEL}</span>
            {" · "}
            <Link href="/politica-de-privacidade" className="link">
              Política de privacidade
            </Link>
            {" · "}
            <Link href="/termos-e-condicoes" className="link">
              Termos e condições
            </Link>
            {" · "}
            <Link href="/politica-de-cookies" className="link">
              Política de cookies
            </Link>
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {siteConfig.CONTENT_VERIFICATION_DATE.slice(0, 4)} {siteConfig.PUBLISHER_LEGAL_NAME ?? siteConfig.WEBSITE_NAME}.
              Informação editorial; não constitui aconselhamento jurídico ou financeiro.
            </p>
            <CookiePreferencesButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
