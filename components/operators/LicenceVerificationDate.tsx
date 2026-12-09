import { CalendarCheck } from "lucide-react";
import { formatDate } from "@/lib/format";

export function LicenceVerificationDate({ date, compact = false }: { date: string; compact?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-1.5 text-muted ${compact ? "text-xs" : "text-sm"}`}>
      <CalendarCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-gold" />
      <span>
        Verificado no registo do SRIJ em <time dateTime={date}>{formatDate(date)}</time>
      </span>
    </p>
  );
}
