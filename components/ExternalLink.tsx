import type { ReactNode } from "react";
import { ExternalLink as ExternalIcon } from "lucide-react";

type Props = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Apenas para ligações comerciais de afiliação efetivamente contratadas. */
  sponsored?: boolean;
  showIcon?: boolean;
};

export function ExternalLink({ href, children, className = "link", sponsored = false, showIcon = true }: Props) {
  if (!/^https:\/\//.test(href) && !/^mailto:|^tel:/.test(href)) {
    throw new Error(`Ligação externa insegura: ${href}`);
  }
  return (
    <a
      href={href}
      target="_blank"
      rel={sponsored ? "sponsored noopener noreferrer" : "noopener noreferrer"}
      className={className}
    >
      {children}
      {showIcon ? <ExternalIcon aria-hidden="true" className="ml-1 inline h-3.5 w-3.5 align-[-0.1em]" /> : null}
      <span className="sr-only"> (abre numa nova janela)</span>
    </a>
  );
}
