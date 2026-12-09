"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, X, LifeBuoy } from "lucide-react";
import type { NavItem } from "@/config/navigation";

type Props = { primary: NavItem[]; secondary: NavItem[] };

export function MobileNavigation({ primary, secondary }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-text transition-colors hover:border-gold lg:hidden"
        aria-haspopup="dialog"
        aria-controls="menu-movel"
      >
        <Menu aria-hidden="true" className="h-5 w-5" />
        <span className="sr-only">Abrir menu</span>
      </button>
      <dialog
        id="menu-movel"
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-dvh w-[min(22rem,100vw)] max-w-full border-l border-line bg-bg-2 p-0 text-text backdrop:bg-black/70"
        onClick={(e) => {
          if (e.target === dialogRef.current) close();
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center justify-between border-b border-line px-4">
            <span className="font-display text-base font-semibold">Menu</span>
            <button
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line hover:border-gold"
            >
              <X aria-hidden="true" className="h-5 w-5" />
              <span className="sr-only">Fechar menu</span>
            </button>
          </div>
          <nav aria-label="Navegação móvel" className="flex-1 overflow-y-auto px-2 py-4">
            <ul className="space-y-1">
              {primary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-text no-underline hover:bg-card"
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 px-3 text-xs font-semibold uppercase tracking-widest text-muted">Mais</p>
            <ul className="mt-2 space-y-1">
              {secondary.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] text-text-2 no-underline hover:bg-card hover:text-text"
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-line p-4">
            <a
              href="tel:1414"
              className="flex min-h-12 items-center gap-3 rounded-lg bg-emerald px-3 text-sm font-semibold text-text no-underline"
            >
              <LifeBuoy aria-hidden="true" className="h-5 w-5 text-gold" />
              Apoio ao jogador: Linha 1414
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
