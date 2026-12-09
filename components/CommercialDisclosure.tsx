import Link from "next/link";
import { Handshake } from "lucide-react";

export function CommercialDisclosure({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Transparência comercial"
      className={`flex gap-3 rounded-xl border border-gold/35 bg-gold/[0.06] p-4 text-sm text-text-2 ${className}`}
    >
      <Handshake aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
      <p>
        <strong className="text-text">Transparência comercial:</strong> podemos receber uma comissão através de
        determinadas ligações de afiliação, sempre identificadas como tal. Neste momento não existe nenhuma relação
        comercial confirmada com os operadores apresentados e nenhuma ficha contém ligações comerciais. A ordem
        predefinida é alfabética e não depende de relações comerciais.{" "}
        <Link href="/metodologia" className="link">
          Consulte a nossa metodologia
        </Link>
        .
      </p>
    </aside>
  );
}
