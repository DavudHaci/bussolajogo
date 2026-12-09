export function AgeBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex h-9 min-w-9 items-center justify-center rounded-full border-2 border-bordeaux bg-bordeaux/25 px-1.5 text-xs font-extrabold text-text ${className}`}
      role="img"
      aria-label="Proibido a menores de 18 anos"
      title="Proibido a menores de 18 anos"
    >
      18+
    </span>
  );
}
