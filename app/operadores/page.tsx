import Link from "next/link";
import { getPublishedOperators } from "@/lib/operators";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { SRIJ } from "@/config/official-resources";
import { formatDate } from "@/lib/format";
import { PageHeader } from "@/components/PageHeader";
import { CommercialDisclosure } from "@/components/CommercialDisclosure";
import { OperatorExplorer } from "@/components/operators/OperatorExplorer";
import { ExternalLink } from "@/components/ExternalLink";

export const metadata = pageMetadata({
  title: "Operadores licenciados pelo SRIJ",
  description:
    "Lista factual de operadores de jogos e apostas online licenciados em Portugal, com licenças SRIJ, categorias autorizadas e data de verificação.",
  path: "/operadores",
});

export default function OperatorsPage() {
  const operators = getPublishedOperators();
  return (
    <>
      <PageHeader
        title="Operadores licenciados pelo SRIJ"
        eyebrow="Operadores"
        crumbs={[{ name: "Operadores", path: "/operadores" }]}
        lead={
          <p>
            {operators.length} operadores analisados com base no{" "}
            <ExternalLink href={SRIJ.urls.licensedOperators}>registo oficial do SRIJ</ExternalLink>, consultado em{" "}
            {formatDate(siteConfig.CONTENT_VERIFICATION_DATE)}. O registo inclui outras entidades licenciadas que ainda
            não analisámos; pode consultá-las na página{" "}
            <Link href="/licencas-srij#registo" className="link">
              Licenças SRIJ
            </Link>
            .
          </p>
        }
      />
      <div className="container-page mt-8 space-y-6">
        <CommercialDisclosure />
        <h2 className="sr-only">Lista de operadores</h2>
        <OperatorExplorer operators={operators} />
      </div>
    </>
  );
}
