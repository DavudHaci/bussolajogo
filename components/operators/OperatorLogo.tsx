import Image from "next/image";
import type { Operator } from "@/lib/schemas/operator";

type Props = {
  operator: Pick<Operator, "brandName" | "approvedLogoPath">;
  size?: "card" | "hero";
};

/**
 * Apresenta o logótipo oficial apenas quando existe um ficheiro autorizado.
 * Sem autorização documentada, apresenta o nome da marca em texto simples,
 * sem imitar o grafismo da marca.
 */
export function OperatorLogo({ operator, size = "card" }: Props) {
  const box =
    size === "hero"
      ? "h-[96px] w-[180px] sm:h-[110px] sm:w-[200px]"
      : "h-[72px] w-[140px] sm:h-[88px] sm:w-[160px] lg:h-[100px] lg:w-[180px]";

  if (operator.approvedLogoPath) {
    return (
      <div className={`${box} relative flex shrink-0 items-center justify-center rounded-xl bg-neutral-logo p-3`}>
        <Image
          src={operator.approvedLogoPath}
          alt={`Logótipo ${operator.brandName}`}
          width={180}
          height={100}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }

  const long = operator.brandName.length > 9;
  return (
    <div
      className={`${box} flex shrink-0 items-center justify-center rounded-xl border border-line bg-gradient-to-br from-card-2 to-bg-2 px-3 text-center`}
    >
      <span
        className={`font-display font-bold leading-tight tracking-tight text-text ${
          long ? "text-lg sm:text-xl" : "text-2xl sm:text-[1.7rem]"
        }`}
      >
        {operator.brandName}
      </span>
    </div>
  );
}
