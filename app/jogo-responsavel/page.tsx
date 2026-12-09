import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ICAD, LINHA_1414, SRIJ, LEGISLATION } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { ResponsibleGamblingPanel } from "@/components/ResponsibleGamblingPanel";
import { SourceReferences } from "@/components/SourceReferences";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: "Jogo responsável: riscos, limites e apoio",
  description:
    "Idade mínima, riscos financeiros e de dependência, sinais de alerta, limites, pausas, autoexclusão e serviços de apoio gratuitos em Portugal.",
  path: "/jogo-responsavel",
});

export default function ResponsibleGamblingPage() {
  return (
    <>
      <PageHeader
        title="Jogo responsável: riscos, limites e apoio"
        eyebrow="Proteção do jogador"
        crumbs={[{ name: "Jogo responsável", path: "/jogo-responsavel" }]}
        lead={
          <p>
            O jogo a dinheiro envolve riscos reais de perdas financeiras e de dependência. Esta página reúne informação
            prática e os contactos oficiais de apoio disponíveis em Portugal.
          </p>
        }
      />
      <div className="container-page mt-10 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="prose-editorial max-w-3xl">
          <h2 id="idade">Idade mínima: 18 anos</h2>
          <p>
            A prática de jogos e apostas online é proibida a menores de idade (artigo 6.º do RJO). Os operadores
            licenciados só ativam o registo depois de verificarem a identidade e a maioridade do jogador. Este website
            destina-se exclusivamente a maiores de 18 anos e não é dirigido a menores.
          </p>
          <p>
            A lei proíbe também o jogo online a quem esteja voluntária ou judicialmente impedido de jogar, e a maiores
            acompanhados dependentes de representação ou autorização prévia para atos patrimoniais.
          </p>

          <h2 id="riscos">Riscos do jogo</h2>
          <ul>
            <li>
              <strong>Perdas financeiras:</strong> no jogo a dinheiro, a perda é um resultado normal e frequente. Nenhuma
              estratégia elimina a vantagem estrutural dos jogos nem garante ganhos.
            </li>
            <li>
              <strong>Dependência:</strong> o jogo pode tornar-se um comportamento aditivo, com impacto na saúde mental, nas
              relações familiares, no trabalho e nas finanças.
            </li>
            <li>
              <strong>Recuperar perdas:</strong> tentar recuperar o dinheiro perdido jogando mais é um dos sinais de alerta
              mais comuns e tende a aumentar as perdas.
            </li>
            <li>
              <strong>Não é rendimento:</strong> o jogo não é uma forma de ganhar a vida, de resolver dificuldades
              financeiras nem de alcançar sucesso.
            </li>
          </ul>

          <h2 id="sinais">Sinais de alerta</h2>
          <p>Considere procurar apoio se reconhecer algum destes sinais em si ou em alguém próximo:</p>
          <ul>
            <li>Dificuldade em controlar o tempo ou o dinheiro gasto a jogar.</li>
            <li>Tentativas frequentes de recuperar dinheiro perdido.</li>
            <li>Incapacidade de parar ou de reduzir o jogo, mesmo querendo.</li>
            <li>Jogar com dinheiro destinado a despesas essenciais ou pedir dinheiro emprestado para jogar.</li>
            <li>Esconder o jogo da família ou de amigos.</li>
            <li>Irritabilidade, ansiedade ou mau humor quando não joga.</li>
            <li>Negligenciar o trabalho, os estudos, a família ou outras atividades.</li>
          </ul>
          <p>
            O SRIJ disponibiliza um{" "}
            <ExternalLink href={SRIJ.urls.selfAssessment}>questionário de autoavaliação de problemas do jogo</ExternalLink>.
          </p>

          <h2 id="limites">Limites financeiros e de tempo</h2>
          <p>
            Os operadores licenciados são obrigados a disponibilizar limites de depósitos e de apostas — no mínimo
            diários, semanais ou mensais — e pausas de jogo. Os limites aplicam-se apenas ao website onde os define.
          </p>
          <ul>
            <li>Decida antes de começar quanto dinheiro e quanto tempo pode dedicar ao jogo, e respeite essa decisão.</li>
            <li>Use apenas dinheiro de que possa prescindir.</li>
            <li>Defina limites em cada operador onde tem conta.</li>
            <li>Consulte regularmente o histórico de jogo para conhecer os seus hábitos reais.</li>
            <li>Evite jogar quando está cansado, sob efeito de álcool ou para lidar com stress ou tristeza.</li>
          </ul>
          <p>
            Mais detalhes no guia <Link href="/guias/como-funcionam-os-limites-de-deposito">Como funcionam os limites de depósito</Link>.
          </p>

          <h2 id="pausas">A importância das pausas</h2>
          <p>
            Fazer pausas regulares ajuda a manter a noção do tempo e do dinheiro gastos. As pausas de jogo disponibilizadas
            pelos operadores suspendem a atividade por um período à sua escolha e podem ser revogadas a qualquer altura.
            Se precisa de uma interrupção mais firme, a autoexclusão é a ferramenta indicada.
          </p>

          <h2 id="autoexclusao">Autoexclusão</h2>
          <p>
            Pode pedir a autoexclusão no website de um operador (válida apenas para esse website) ou na plataforma do SRIJ
            (válida para todos os websites licenciados em Portugal). A duração mínima é de 3 meses; pode também ser por
            tempo indeterminado. <Link href="/autoexclusao">Saiba como funciona a autoexclusão</Link>.
          </p>

          <h2 id="apoio">Apoio independente e profissional</h2>
          <ul>
            <li>
              <strong>{LINHA_1414.name}:</strong> aconselhamento psicológico {LINHA_1414.characteristics.toLowerCase()},
              assegurado por psicólogos clínicos. Telefone <a href={`tel:${LINHA_1414.phone}`}>{LINHA_1414.phone}</a>,{" "}
              {LINHA_1414.hours.toLowerCase()}. Email: <a href={`mailto:${LINHA_1414.email}`}>{LINHA_1414.email}</a>.
            </li>
            <li>
              <strong>{ICAD.name} ({ICAD.shortName}):</strong> disponibiliza um módulo de inscrição pública para
              pré-inscrição numa equipa de tratamento e avaliação da gravidade da situação. Contactos gerais:{" "}
              <a href={`tel:${ICAD.phone.replace(/\s/g, "")}`}>{ICAD.phone}</a>, <a href={`mailto:${ICAD.email}`}>{ICAD.email}</a>.
            </li>
            <li>
              <strong>Médico de família:</strong> pode também procurar ajuda através dos cuidados de saúde primários.
            </li>
          </ul>
          <p>
            A Linha 1414 destina-se também a familiares, amigos e profissionais que queiram ajudar alguém. Não deve ser
            usada para pedir autoexclusão nem para reclamações sobre operadores.
          </p>
          <p>
            Veja também <Link href="/guias/como-pedir-apoio-em-caso-de-jogo-problematico">Como pedir apoio em caso de jogo problemático</Link>.
          </p>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start" aria-label="Contactos de apoio">
          <div className="rounded-2xl border border-gold/40 bg-emerald p-5">
            <p className="font-display text-lg font-semibold text-text">Precisa de falar com alguém?</p>
            <a href="tel:1414" className="btn btn-primary mt-4 w-full">
              Ligar para a Linha 1414
            </a>
            <p className="mt-3 text-sm text-text-2">
              {LINHA_1414.hours}. {LINHA_1414.characteristics}.
            </p>
          </div>
          <nav aria-label="Nesta página" className="card p-5">
            <p className="font-display text-base font-semibold text-text">Nesta página</p>
            <ol className="mt-3 space-y-1 text-sm">
              {[
                ["idade", "Idade mínima"],
                ["riscos", "Riscos do jogo"],
                ["sinais", "Sinais de alerta"],
                ["limites", "Limites"],
                ["pausas", "Pausas"],
                ["autoexclusao", "Autoexclusão"],
                ["apoio", "Apoio profissional"],
              ].map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="inline-flex min-h-9 items-center text-text-2 no-underline hover:text-gold-light">
                    {label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
      </div>
      <div className="container-page mt-12 space-y-10">
        <ResponsibleGamblingPanel />
        <SourceReferences
          sources={[
            { label: "SRIJ — Serviços de apoio ao jogador", url: SRIJ.urls.playerSupport, accessedOn: "2026-12-09" },
            { label: "SRIJ — Estratégias de controlo do jogo", url: SRIJ.urls.controlStrategies, accessedOn: "2026-12-09" },
            { label: "SRIJ — Autoexclusão e proibição", url: SRIJ.urls.selfExclusion, accessedOn: "2026-12-09" },
            { label: "SRIJ — Proteção legal ao jogador", url: SRIJ.urls.legalProtection, accessedOn: "2026-12-09" },
            { label: "ICAD", url: ICAD.website, accessedOn: ICAD.verifiedOn },
            { label: LEGISLATION.rjo.label, url: LEGISLATION.rjo.url, accessedOn: LEGISLATION.rjo.accessedOn },
          ]}
        />
      </div>
    </>
  );
}
