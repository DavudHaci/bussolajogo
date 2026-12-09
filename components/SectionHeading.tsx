import type { ReactNode } from "react";

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  action,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-3xl">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2 id={id} className="mt-2 text-2xl font-semibold text-text sm:text-3xl">
          {title}
        </h2>
        {lead ? <div className="mt-3 text-text-2">{lead}</div> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
