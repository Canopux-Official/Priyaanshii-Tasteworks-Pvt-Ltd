import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import { SiteLogo } from "./site-logo";

const HERO_FG = "#faf7f2";
const HERO_TEXT_SHADOW =
  "0 1px 2px rgba(0,0,0,0.95), 0 2px 8px rgba(0,0,0,0.75), 0 4px 16px rgba(0,0,0,0.45)";

interface SiteLogoLockupProps {
  variant?: "nav" | "footer";
  /** When false, caption uses high-contrast treatment for hero-overlap navbar. */
  onLight?: boolean;
  priority?: boolean;
  className?: string;
}

export function SiteLogoLockup({
  variant = "nav",
  onLight = true,
  priority = false,
  className,
}: SiteLogoLockupProps) {
  const isNav = variant === "nav";

  return (
    <div
      className={cn(
        "flex items-center",
        isNav ? "gap-2.5 sm:gap-3" : "gap-3 sm:gap-3.5",
        className,
      )}
    >
      <SiteLogo
        size={isNav ? "nav" : "footer"}
        priority={priority}
        className={isNav ? "h-10 w-auto shrink-0 sm:h-11" : "h-14 w-auto shrink-0 sm:h-16"}
      />

      <span
        className={cn(
          "font-display font-bold uppercase leading-tight tracking-[0.08em]",
          isNav
            ? "hidden min-[420px]:inline text-[0.62rem] sm:text-[0.72rem]"
            : "text-[0.7rem] sm:text-[0.82rem]",
          onLight && "text-foreground",
        )}
        style={
          onLight
            ? undefined
            : {
                color: HERO_FG,
                textShadow: HERO_TEXT_SHADOW,
              }
        }
      >
        {siteConfig.logoCaption}
      </span>
    </div>
  );
}
