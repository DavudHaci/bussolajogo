import Link from "next/link";
import { primaryNav, secondaryNav } from "@/config/navigation";
import { AgeBadge } from "@/components/AgeBadge";
import { SiteLogo } from "@/components/layout/SiteLogo";
import { MobileNavigation } from "@/components/layout/MobileNavigation";

export function Header() {
  return (
    <header className="border-b border-line bg-bg/95 backdrop-blur supports-[backdrop-filter]:bg-bg/85">
      <div className="container-page flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <SiteLogo />
        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center rounded-lg px-3 text-[0.9375rem] font-medium text-text-2 no-underline transition-colors hover:bg-card hover:text-text"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <AgeBadge />
          <MobileNavigation primary={primaryNav} secondary={secondaryNav} />
        </div>
      </div>
    </header>
  );
}
