import Link from "next/link";
import { siteConfig } from "@/config/site";
import { DARK_BG_PALETTE, splitWordmark, symbolMarkup } from "@/lib/brand";

export function BrandSymbol({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
      className={className}
      dangerouslySetInnerHTML={{ __html: symbolMarkup(DARK_BG_PALETTE) }}
    />
  );
}

export function SiteLogo() {
  const { lead, accent } = splitWordmark(siteConfig.WEBSITE_NAME);
  return (
    <Link
      href="/"
      className="group inline-flex min-h-11 items-center gap-2.5 rounded-lg no-underline"
      aria-label={`${siteConfig.WEBSITE_NAME} — página inicial`}
    >
      <BrandSymbol className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
      <span className="font-display text-lg font-semibold tracking-tight text-text sm:text-xl">
        {lead}
        {accent ? <span className="text-gold"> {accent}</span> : null}
      </span>
    </Link>
  );
}
