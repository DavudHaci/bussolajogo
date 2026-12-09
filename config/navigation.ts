export type NavItem = { href: string; label: string };

export const primaryNav: NavItem[] = [
  { href: "/operadores", label: "Operadores" },
  { href: "/casinos-online", label: "Casinos online" },
  { href: "/apostas-desportivas", label: "Apostas desportivas" },
  { href: "/licencas-srij", label: "Licenças SRIJ" },
  { href: "/jogo-responsavel", label: "Jogo responsável" },
];

export const secondaryNav: NavItem[] = [
  { href: "/poker-online", label: "Poker online" },
  { href: "/comparar", label: "Comparar operadores" },
  { href: "/metodos-de-pagamento", label: "Métodos de pagamento" },
  { href: "/autoexclusao", label: "Autoexclusão" },
  { href: "/guias", label: "Guias" },
];

export const footerColumns: { title: string; items: NavItem[] }[] = [
  {
    title: "Operadores",
    items: [
      { href: "/operadores", label: "Todos os operadores" },
      { href: "/casinos-online", label: "Casinos online" },
      { href: "/apostas-desportivas", label: "Apostas desportivas" },
      { href: "/poker-online", label: "Poker online" },
      { href: "/comparar", label: "Comparar operadores" },
    ],
  },
  {
    title: "Informação",
    items: [
      { href: "/licencas-srij", label: "Licenças SRIJ" },
      { href: "/metodos-de-pagamento", label: "Métodos de pagamento" },
      { href: "/guias", label: "Guias" },
      { href: "/metodologia", label: "Metodologia" },
      { href: "/politica-editorial", label: "Política editorial" },
    ],
  },
  {
    title: "Proteção",
    items: [
      { href: "/jogo-responsavel", label: "Jogo responsável" },
      { href: "/autoexclusao", label: "Autoexclusão" },
      { href: "/guias/como-pedir-apoio-em-caso-de-jogo-problematico", label: "Pedir apoio" },
    ],
  },
  {
    title: "Sobre e legal",
    items: [
      { href: "/sobre-nos", label: "Sobre nós" },
      { href: "/transparencia-comercial", label: "Transparência comercial" },
      { href: "/contactos", label: "Contactos" },
      { href: "/informacoes-legais", label: "Informações legais" },
      { href: "/politica-de-privacidade", label: "Política de privacidade" },
      { href: "/politica-de-cookies", label: "Política de cookies" },
      { href: "/termos-e-condicoes", label: "Termos e condições" },
    ],
  },
];
