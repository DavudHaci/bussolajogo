import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import type { Crumb } from "@/lib/structured-data";

type Props = {
  title: string;
  lead?: ReactNode;
  eyebrow?: string;
  crumbs: Crumb[];
  children?: ReactNode;
};

export function PageHeader({ title, lead, eyebrow, crumbs, children }: Props) {
  return (
    <div className="border-b border-line bg-gradient-to-b from-hero/70 to-bg">
      <div className="container-page py-8 sm:py-12">
        <Breadcrumbs items={crumbs} />
        {eyebrow ? <p className="eyebrow mt-6">{eyebrow}</p> : null}
        <h1 className={`${eyebrow ? "mt-2" : "mt-6"} max-w-4xl text-3xl font-semibold text-text sm:text-4xl`}>{title}</h1>
        {lead ? <div className="mt-4 max-w-3xl text-base text-text-2 sm:text-lg">{lead}</div> : null}
        {children}
      </div>
    </div>
  );
}
