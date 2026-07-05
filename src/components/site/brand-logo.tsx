import Image from "next/image";
import { brandLogos, type BrandLogoId } from "@/lib/brands";
import { cn } from "@/lib/utils";

const sizes = {
  sm: "h-12 w-auto max-w-[140px]",
  md: "h-16 w-auto max-w-[200px]",
  lg: "h-24 w-auto max-w-[280px]",
  hero: "h-28 w-auto max-w-[min(90vw,320px)] sm:h-32 sm:max-w-[360px]",
} as const;

interface BrandLogoProps {
  brand: BrandLogoId;
  size?: keyof typeof sizes;
  className?: string;
  /** When true, adds a subtle backdrop so logos read on photography. */
  onDark?: boolean;
}

export function BrandLogo({
  brand,
  size = "md",
  className,
  onDark = false,
}: BrandLogoProps) {
  const logo = brandLogos[brand];

  return (
    <div
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        onDark && "rounded-[var(--radius-md)] bg-black/35 px-4 py-3 backdrop-blur-sm",
        className,
      )}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className={cn("object-contain", sizes[size])}
        priority={size === "hero"}
      />
    </div>
  );
}
