"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container-page py-24 text-center">
      <p className="eyebrow">Erro</p>
      <h1 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">Não foi possível apresentar esta página</h1>
      <p className="mx-auto mt-4 max-w-xl text-text-2">Ocorreu um erro inesperado. Tente novamente.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className="btn btn-primary">
          Tentar novamente
        </button>
        <Link href="/" className="btn btn-secondary">
          Página inicial
        </Link>
      </div>
    </div>
  );
}
