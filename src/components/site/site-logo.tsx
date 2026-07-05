import Image from "next/image";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const sizes = {
  nav: "h-11 w-auto sm:h-12",
  footer: "h-[4.5rem] w-auto",
  lg: "h-24 w-auto",
} as const;

interface SiteLogoProps {
  size?: keyof typeof sizes;
  className?: string;
  priority?: boolean;
}

export function SiteLogo({
  size = "nav",
  className,
  priority = false,
}: SiteLogoProps) {
  const { logo } = siteConfig;

  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      className={cn("object-contain", sizes[size], className)}
    />
  );
}
