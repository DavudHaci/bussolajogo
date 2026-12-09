import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="eyebrow">Erro 404</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">Página não encontrada</h1>
      <p className="mx-auto mt-4 max-w-xl text-text-2">
        A página que procura não existe ou foi retirada. Pode consultar a lista de operadores licenciados ou os guias.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Página inicial
        </Link>
        <Link href="/operadores" className="btn btn-secondary">
          Operadores licenciados
        </Link>
      </div>
    </div>
  );
}
