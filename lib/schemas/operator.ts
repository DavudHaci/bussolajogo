import { z } from "zod";

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Data no formato AAAA-MM-DD");
const httpsUrl = z.url({ protocol: /^https$/ });

export const operatorCategorySchema = z.enum(["casino", "sports", "poker"]);
export type OperatorCategory = z.infer<typeof operatorCategorySchema>;

export const sourceTypeSchema = z.enum(["regulador", "legislacao", "operador", "editorial"]);

export const sourceReferenceSchema = z.object({
  label: z.string().min(3),
  url: httpsUrl,
  type: sourceTypeSchema,
  accessedOn: isoDate,
});
export type SourceReference = z.infer<typeof sourceReferenceSchema>;

/**
 * Valor que só pode ser apresentado quando verificado numa fonte concreta.
 * Valores não verificados são sempre apresentados como "Não confirmado".
 */
export function verifiable<T extends z.ZodType>(value: T) {
  return z.discriminatedUnion("status", [
    z.object({ status: z.literal("nao-confirmado"), pendingAction: z.string().min(5) }),
    z.object({
      status: z.literal("verificado"),
      value,
      source: sourceReferenceSchema,
    }),
  ]);
}

export const endorsementSchema = z.object({
  number: z.number().int().positive(),
  description: z.string().min(3),
});

export const licenceStatusSchema = z.enum([
  "ativa",
  "suspensa-a-pedido-da-entidade",
  "suspensa",
  "revogada",
  "caducada",
]);
export type LicenceStatus = z.infer<typeof licenceStatusSchema>;

export const licenceReferenceSchema = z.object({
  number: z.string().regex(/^\d{3}$/, "Número de licença com três dígitos, como no registo do SRIJ"),
  licenceType: z.enum(["Apostas desportivas à cota", "Jogos de fortuna ou azar", "Bingo"]),
  /** Texto do registo do SRIJ que descreve a licença original. */
  registerDescription: z.string().min(5),
  /** Categorias editoriais abrangidas pelos jogos autorizados ao abrigo desta licença. */
  categories: z.array(operatorCategorySchema).min(1),
  status: licenceStatusSchema,
  endorsements: z.array(endorsementSchema),
});
export type LicenceReference = z.infer<typeof licenceReferenceSchema>;

export const customerSupportSchema = z.object({
  channels: z.array(z.string()).min(1),
  languages: z.array(z.string()).min(1),
  hours: z.string().min(2),
});

export const logoPermissionStatusSchema = z.enum([
  "nao-solicitada",
  "solicitada",
  "autorizada-por-escrito",
  "kit-de-afiliado-autorizado",
  "recusada",
]);

export const commercialRelationshipStatusSchema = z.enum([
  "nao-confirmado",
  "sem-relacao-comercial",
  "afiliado-ativo",
  "afiliado-suspenso",
]);
export type CommercialRelationshipStatus = z.infer<typeof commercialRelationshipStatusSchema>;

export const publicationStatusSchema = z.enum([
  "rascunho",
  "revisao-manual",
  "publicado",
  "retirado",
]);

export const editorialSectionSchema = z.object({
  heading: z.string().min(3),
  paragraphs: z.array(z.string().min(20)).min(1),
});

export const operatorSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    brandName: z.string().min(1),
    legalEntity: z.string().min(3),
    officialPortugueseDomain: z.string().regex(/^www\.[a-z0-9-]+(\.[a-z0-9-]+)*\.pt$/),
    approvedLogoPath: z.string().startsWith("/images/operators/").nullable(),
    logoSource: z.string().nullable(),
    logoPermissionStatus: logoPermissionStatusSchema,
    licenceReferences: z.array(licenceReferenceSchema).min(1),
    /** Lista "Pode explorar os seguintes tipos de jogos e apostas" do registo do SRIJ. */
    authorisedGames: z.array(z.string().min(3)),
    authorisedCategories: z.array(operatorCategorySchema),
    regulatorySourceUrl: httpsUrl,
    licenceVerificationDate: isoDate,
    licenceStatus: z.enum(["ativa", "ativa-com-restricoes", "suspensa", "revisao-manual"]),
    licenceExpiryDateIfVerified: isoDate.nullable(),
    regulatoryNotes: z.array(z.string().min(10)),
    customerSupport: verifiable(customerSupportSchema),
    paymentMethods: verifiable(z.array(z.string()).min(1)),
    accountConditions: verifiable(z.array(z.string()).min(1)),
    withdrawalConditions: verifiable(z.array(z.string()).min(1)),
    documentedFeatures: verifiable(z.array(z.string()).min(1)),
    documentedLimitations: verifiable(z.array(z.string()).min(1)),
    playerProtectionTools: verifiable(z.array(z.string()).min(1)),
    responsibleGamblingUrl: verifiable(httpsUrl),
    termsAndConditionsUrl: verifiable(httpsUrl),
    privacyPolicyUrl: verifiable(httpsUrl),
    commercialRelationshipStatus: commercialRelationshipStatusSchema,
    commercialDisclosure: z.string().min(20),
    authorisedAffiliateUrl: httpsUrl.nullable(),
    /** Ligação com parâmetros UTM fornecida pelo editor; não é uma ligação de afiliação. */
    outboundTrackingUrl: httpsUrl.nullable(),
    editorialSummary: z.array(editorialSectionSchema).min(2),
    sources: z.array(sourceReferenceSchema).min(1),
    editorialReviewDate: isoDate,
    publicationStatus: publicationStatusSchema,
  })
  .superRefine((op, ctx) => {
    const activeCategories = new Set(
      op.licenceReferences.filter((l) => l.status === "ativa").flatMap((l) => l.categories),
    );
    for (const category of op.authorisedCategories) {
      if (!activeCategories.has(category)) {
        ctx.addIssue({
          code: "custom",
          path: ["authorisedCategories"],
          message: `Categoria "${category}" sem licença ativa correspondente`,
        });
      }
    }
    for (const category of activeCategories) {
      if (!op.authorisedCategories.includes(category)) {
        ctx.addIssue({
          code: "custom",
          path: ["authorisedCategories"],
          message: `Licença ativa para "${category}" não refletida nas categorias autorizadas`,
        });
      }
    }
    if (op.authorisedAffiliateUrl && op.commercialRelationshipStatus !== "afiliado-ativo") {
      ctx.addIssue({
        code: "custom",
        path: ["authorisedAffiliateUrl"],
        message: "Ligação comercial só é permitida com relação de afiliação ativa e documentada",
      });
    }
    if (op.authorisedAffiliateUrl) {
      const host = new URL(op.authorisedAffiliateUrl).hostname;
      const domain = op.officialPortugueseDomain.replace(/^www\./, "");
      if (!host.endsWith(domain)) {
        ctx.addIssue({
          code: "custom",
          path: ["authorisedAffiliateUrl"],
          message: "O destino da ligação comercial deve ser o domínio .pt licenciado do operador (validar redirecionamentos manualmente)",
        });
      }
    }
    if (op.outboundTrackingUrl && new URL(op.outboundTrackingUrl).hostname !== op.officialPortugueseDomain) {
      ctx.addIssue({
        code: "custom",
        path: ["outboundTrackingUrl"],
        message: "A ligação de acompanhamento tem de apontar diretamente para o domínio licenciado do operador",
      });
    }
    if (op.approvedLogoPath && !["autorizada-por-escrito", "kit-de-afiliado-autorizado"].includes(op.logoPermissionStatus)) {
      ctx.addIssue({
        code: "custom",
        path: ["approvedLogoPath"],
        message: "Logótipo só pode ser usado com autorização documentada",
      });
    }
    if (!op.sources.some((s) => s.type === "regulador")) {
      ctx.addIssue({ code: "custom", path: ["sources"], message: "É obrigatória pelo menos uma fonte do regulador" });
    }
  });

export type Operator = z.infer<typeof operatorSchema>;
export type Verifiable<T> =
  | { status: "nao-confirmado"; pendingAction: string }
  | { status: "verificado"; value: T; source: SourceReference };
