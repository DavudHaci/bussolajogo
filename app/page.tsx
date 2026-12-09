import Link from "next/link";
import { ArrowRight, Dices, Trophy, Spade, Scale, FileSearch, ListChecks, RefreshCw, Landmark, Globe2, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SRIJ } from "@/config/official-resources";
import { getPublishedOperators, getOperatorsByCategory } from "@/lib/operators";
import { getAllGuides } from "@/lib/guides";
import { pageMetadata } from "@/lib/seo";
import { homeFaq } from "@/data/faq";
import { CompactHero } from "@/components/CompactHero";
import { CommercialDisclosure } from "@/components/CommercialDisclosure";
import { OperatorExplorer } from "@/components/operators/OperatorExplorer";
import { SectionHeading } from "@/components/SectionHeading";
import { ResponsibleGamblingPanel } from "@/components/ResponsibleGamblingPanel";
import { AccessibleFAQ } from "@/components/AccessibleFAQ";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: `Casinos Online Licenciados em Portugal | ${siteConfig.WEBSITE_NAME}`,
  absoluteTitle: true,
  description:
    "Consulte operadores licenciados em Portugal, licenças SRIJ, condições de utilização e informações sobre jogo responsável.",
  path: "/",
});

const featuredGuideSlugs = [
  "como-verificar-uma-licenca-srij",
  "operador-autorizado-ou-operador-ilegal",
  "como-interpretar-os-termos-e-condicoes",
  "como-interpretar-condicoes-de-pagamento-e-levantamento",
  "como-apresentar-uma-reclamacao",
  "o-que-e-a-autoexclusao",
];

export default function HomePage() {
  const operators = getPublishedOperators();
  const guides = getAllGuides().filter((g) => featuredGuideSlugs.includes(g.slug));
  const categories = [
    {
      href: "/casinos-online",
      icon: Dices,
      title: "Casinos online",
      count: getOperatorsByCategory("casino").length,
      text: "Jogos de fortuna ou azar autorizados por tipo: jogos de máquinas, roleta, blackjack/21, banca francesa e saque ou crash, conforme cada licença.",
    },
    {
      href: "/apostas-desportivas",
      icon: Trophy,
      title: "Apostas desportivas",
      count: getOperatorsByCategory("sports").length,
      text: "Apostas desportivas à cota, limitadas às modalidades e competições aprovadas pela Comissão de Jogos. Licenças suspensas não são contabilizadas.",
    },
    {
      href: "/poker-online",
      icon: Spade,
      title: "Poker online",
      count: getOperatorsByCategory("poker").length,
      text: "Póquer em modo de torneio e variantes não bancadas, incluindo liquidez partilhada quando autorizada no registo.",
    },
  ];

  return (
    <>
      <CompactHero operatorCount={operators.length} verifiedOn={siteConfig.CONTENT_VERIFICATION_DATE} />

      <section id="operadores" aria-labelledby="titulo-operadores" className="container-page scroll-mt-4 pt-10">
        <CommercialDisclosure className="mb-8" />
        <SectionHeading
          id="titulo-operadores"
          eyebrow="Comparação factual"
          title="Operadores licenciados em Portugal"
          lead={
            <p>
              Cada operador só aparece numa categoria quando o registo do SRIJ confirma uma licença ativa para essa
              categoria. Informação que ainda não verificámos é indicada como «Não confirmado». Não atribuímos
              pontuações nem apresentamos ofertas promocionais.
            </p>
          }
        />
        <OperatorExplorer operators={operators} />
      </section>

      <section aria-labelledby="titulo-srij" className="container-page mt-20">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading id="titulo-srij" eyebrow="Regulação" title="O que é o SRIJ e porque a licença importa" />
            <div className="space-y-4 text-text-2">
              <p>
                O Serviço de Regulação e Inspeção de Jogos (SRIJ), integrado no Turismo de Portugal, I.P., é a entidade
                responsável pelo controlo, inspeção e regulação do jogo online em Portugal. Só as entidades por ele
                licenciadas podem explorar jogos e apostas online no país.
              </p>
              <p>
                Cada licença é emitida para uma categoria — apostas desportivas à cota ou jogos de fortuna ou azar — e,
                dentro desta, para tipos de jogo concretos. A licença está associada a um domínio específico,
                normalmente terminado em .pt. Uma licença noutro país não autoriza a exploração de jogo online em
                Portugal.
              </p>
              <p>
                Jogar num website licenciado garante o acesso às proteções do Regime Jurídico dos Jogos e Apostas
                Online: verificação de identidade, conta de jogador com regras próprias, limites de depósito e de
                apostas, autoexclusão e supervisão por um regulador nacional.
              </p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/licencas-srij" className="btn btn-secondary">
                Como funcionam as licenças
              </Link>
              <ExternalLink href={SRIJ.urls.licensedOperators} className="btn btn-secondary">
                Registo oficial do SRIJ
              </ExternalLink>
            </div>
          </div>
          <ul className="grid gap-3 self-start" aria-label="Pontos essenciais da verificação de licenças">
            {[
              { icon: Landmark, title: "Regulador nacional", text: "Apenas o registo do SRIJ determina se um website está autorizado em Portugal." },
              { icon: Globe2, title: "Domínio exato", text: "A licença está associada a um domínio concreto. Confirme o endereço carácter a carácter." },
              { icon: Scale, title: "Âmbito da licença", text: "Uma licença de apostas desportivas não autoriza jogos de casino, e vice-versa." },
              { icon: ShieldCheck, title: "Proteção do jogador", text: "Fora do universo licenciado não há garantia de proteção do seu dinheiro nem dos seus dados." },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="card flex gap-4 p-4">
                <Icon aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold text-text">{title}</p>
                  <p className="mt-1 text-sm text-text-2">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="titulo-categorias" className="container-page mt-20">
        <SectionHeading
          id="titulo-categorias"
          eyebrow="Categorias autorizadas"
          title="Casino, apostas desportivas e poker"
          lead={<p>Contagens baseadas apenas em licenças ativas verificadas no registo do SRIJ.</p>}
        />
        <ul className="grid gap-4 md:grid-cols-3">
          {categories.map(({ href, icon: Icon, title, count, text }) => (
            <li key={href}>
              <Link
                href={href}
                className="card group flex h-full flex-col p-6 no-underline transition-colors hover:border-gold/60"
              >
                <Icon aria-hidden="true" className="h-7 w-7 text-gold" />
                <h3 className="mt-4 text-xl font-semibold text-text">{title}</h3>
                <p className="mt-1 text-sm font-semibold text-gold-light">
                  {count} {count === 1 ? "operador analisado" : "operadores analisados"}
                </p>
                <p className="mt-3 flex-1 text-sm text-text-2">{text}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text group-hover:text-gold-light">
                  Ver categoria <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="titulo-metodologia" className="container-page mt-20">
        <div className="card overflow-hidden">
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <p className="eyebrow">Metodologia</p>
              <h2 id="titulo-metodologia" className="mt-2 text-2xl font-semibold text-text sm:text-3xl">
                Como reunimos e apresentamos a informação
              </h2>
              <p className="mt-3 text-text-2">
                Distinguimos sempre informação oficial do regulador, informação do operador, interpretação editorial e
                informação não verificada. Relações comerciais nunca alteram a ordem predefinida nem as categorias.
              </p>
              <Link href="/metodologia" className="btn btn-secondary mt-5">
                Ler a metodologia completa
              </Link>
            </div>
            <ol className="grid gap-4 sm:grid-cols-2">
              {[
                { icon: FileSearch, title: "1. Registo oficial", text: "Consultamos o registo de entidades licenciadas do SRIJ e transcrevemos licenças, averbamentos e jogos autorizados." },
                { icon: ListChecks, title: "2. Âmbito por categoria", text: "Um operador só entra numa categoria com licença ativa para ela. Suspensões retiram a categoria." },
                { icon: Scale, title: "3. Sem pontuações", text: "Não classificamos operadores por bónus, ganhos potenciais ou depósitos. A ordem predefinida é alfabética." },
                { icon: RefreshCw, title: "4. Datas reais", text: "Cada ficha indica a data em que a verificação foi efetivamente feita, nunca a data do dia." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-xl border border-line bg-bg-2 p-4">
                  <Icon aria-hidden="true" className="h-5 w-5 text-gold" />
                  <p className="mt-2 font-semibold text-text">{title}</p>
                  <p className="mt-1 text-sm text-text-2">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="titulo-guias" className="container-page mt-20">
        <SectionHeading
          id="titulo-guias"
          eyebrow="Guias editoriais"
          title="Informação para decisões informadas"
          action={
            <Link href="/guias" className="link inline-flex min-h-11 items-center">
              Ver todos os guias
            </Link>
          }
        />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guias/${g.slug}`} className="card flex h-full flex-col p-5 no-underline transition-colors hover:border-gold/60">
                <p className="text-xs font-semibold uppercase tracking-wide text-gold">{g.topic}</p>
                <h3 className="mt-2 text-lg font-semibold text-text">{g.title}</h3>
                <p className="mt-2 flex-1 text-sm text-text-2">{g.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="container-page mt-20">
        <ResponsibleGamblingPanel />
      </div>

      <section aria-labelledby="titulo-faq" className="container-page mt-20">
        <SectionHeading id="titulo-faq" eyebrow="Perguntas frequentes" title="Perguntas frequentes" />
        <div className="max-w-4xl">
          <AccessibleFAQ items={homeFaq} />
        </div>
      </section>
    </>
  );
}
