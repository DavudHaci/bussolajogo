import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { SRIJ, LINHA_1414, LEGISLATION } from "@/config/official-resources";
import { PageHeader } from "@/components/PageHeader";
import { SourceReferences } from "@/components/SourceReferences";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: "Autoexclusão do jogo online em Portugal",
  description:
    "Diferença entre autoexclusão num operador e autoexclusão central no SRIJ, duração mínima, efeitos nas contas e no saldo, e como pedir.",
  path: "/autoexclusao",
});

export default function SelfExclusionPage() {
  return (
    <>
      <PageHeader
        title="Autoexclusão do jogo online"
        eyebrow="Proteção do jogador"
        crumbs={[{ name: "Autoexclusão", path: "/autoexclusao" }]}
        lead={
          <p>
            A autoexclusão permite-lhe deixar de jogar durante um período que escolhe. Em Portugal pode pedi-la num
            operador específico ou, de forma central, para todos os operadores licenciados.
          </p>
        }
      >
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ExternalLink href={SRIJ.urls.selfExclusion} className="btn btn-primary">
            Autoexclusão no website do SRIJ
          </ExternalLink>
          <a href={`mailto:${SRIJ.selfExclusionEmail}`} className="btn btn-secondary">
            Dúvidas: {SRIJ.selfExclusionEmail}
          </a>
        </div>
      </PageHeader>
      <div className="container-page mt-10 space-y-12">
        <section aria-labelledby="comparacao">
          <h2 id="comparacao" className="text-2xl font-semibold text-text">
            Duas vias, efeitos diferentes
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="card p-6">
              <p className="eyebrow">No operador</p>
              <h3 className="mt-2 text-xl font-semibold text-text">Autoexclusão num website</h3>
              <ul className="mt-4 space-y-2 text-text-2">
                <li>Pedida na área de jogo responsável do operador.</li>
                <li>Válida apenas para esse website.</li>
                <li>Continua a poder jogar noutros operadores licenciados.</li>
                <li>Indicada se o problema se limita a um operador — o que raramente é o caso.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-gold/50 bg-emerald/60 p-6">
              <p className="eyebrow">Central</p>
              <h3 className="mt-2 text-xl font-semibold text-text">Autoexclusão através do SRIJ</h3>
              <ul className="mt-4 space-y-2 text-text-2">
                <li>Pedida na plataforma de autoexclusão do SRIJ.</li>
                <li>Válida para todos os websites de jogos e apostas online licenciados em Portugal.</li>
                <li>Impede também a abertura de novas contas em qualquer operador licenciado.</li>
                <li>A via mais abrangente para quem quer deixar de jogar online.</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="prose-editorial max-w-3xl">
          <h2>Duração</h2>
          <ul>
            <li><strong>Período determinado:</strong> mínimo de 3 meses.</li>
            <li><strong>Período indeterminado:</strong> se não indicar um prazo, a autoexclusão mantém-se por tempo indeterminado.</li>
          </ul>
          <p>
            A autoexclusão começa após a formalização do pedido e termina automaticamente no fim do prazo indicado. Pode
            comunicar o seu termo ou antecipação — respeitado o mínimo de 3 meses —, mas essa comunicação só produz efeitos
            um mês depois. Este intervalo existe para proteger o jogador de decisões impulsivas.
          </p>

          <h2>O que acontece às contas e ao saldo</h2>
          <ul>
            <li>Durante a autoexclusão não pode jogar.</li>
            <li>Com prazo determinado, as contas são suspensas e pode levantar os fundos da conta de jogador.</li>
            <li>Por tempo indeterminado, as contas são canceladas e o saldo é transferido para a conta de pagamento de que é titular.</li>
            <li>Se ainda não tiver conta, não poderá abrir nenhuma nos operadores abrangidos.</li>
          </ul>

          <h2>A Linha 1414 não processa autoexclusões</h2>
          <p>
            A {LINHA_1414.name} é um serviço de aconselhamento psicológico gratuito e confidencial. Não deve ser usada para
            pedir a autoexclusão: para isso utilize a plataforma do SRIJ ou o website do operador. A linha pode, no entanto,
            ajudar a lidar com a decisão e com o que vem depois — ligue <a href="tel:1414">1414</a> ({LINHA_1414.hours.toLowerCase()}).
          </p>

          <h2>Casinos físicos: proibição de acesso</h2>
          <p>
            A autoexclusão online não abrange as salas de jogo dos casinos físicos. Para estas existe um mecanismo distinto,
            a proibição de acesso a salas de jogo de casinos, que pode ser pedida presencialmente nos gabinetes do SRIJ nos
            casinos ou na sede, por correio ou por correio eletrónico, nos termos descritos na página oficial do SRIJ.
            Durante a vigência da proibição não é considerado qualquer pedido de revogação.
          </p>

          <h2>Outras medidas úteis</h2>
          <ul>
            <li>Defina limites de depósito baixos nos operadores onde ainda tem conta, enquanto o pedido é processado.</li>
            <li>Desative comunicações comerciais e notificações dos operadores.</li>
            <li>Considere ferramentas de bloqueio de websites de jogo no seu dispositivo.</li>
            <li>Fale com alguém de confiança e procure apoio profissional — veja <Link href="/jogo-responsavel">Jogo responsável</Link>.</li>
          </ul>
        </div>

        <SourceReferences
          sources={[
            { label: "SRIJ — Autoexclusão e proibição", url: SRIJ.urls.selfExclusion, accessedOn: "2026-12-09" },
            { label: "SRIJ — Serviços de apoio ao jogador", url: SRIJ.urls.playerSupport, accessedOn: "2026-12-09" },
            { label: `${LEGISLATION.rjo.label}, artigo 39.º`, url: LEGISLATION.rjo.url, accessedOn: LEGISLATION.rjo.accessedOn },
          ]}
        />
      </div>
    </>
  );
}
