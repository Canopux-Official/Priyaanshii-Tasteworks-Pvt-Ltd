import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

interface LocationMapProps {
  title?: string;
  className?: string;
  /** Full-width strip (contact page) or embedded beside address details. */
  variant?: "banner" | "inline";
  aspectClass?: string;
}

export function LocationMap({
  title = `Map showing the location of ${siteConfig.name}`,
  className,
  variant = "banner",
  aspectClass = "aspect-[4/3]",
}: LocationMapProps) {
  const mapsQuery = encodeURIComponent(siteConfig.contact.mapsQuery);

  const embed = (
    <iframe
      title={title}
      src={`https://www.google.com/maps?q=${mapsQuery}&output=embed`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      className="h-full w-full border-0 grayscale-[0.2]"
    />
  );

  if (variant === "inline") {
    return (
      <div
        className={cn(
          "relative w-full overflow-hidden border border-border bg-surface",
          aspectClass,
          className,
        )}
      >
        {embed}
      </div>
    );
  }

  return (
    <section aria-label="Our location" className={cn("border-t border-border", className)}>
      <div className="relative h-[42vh] min-h-[340px] w-full overflow-hidden bg-surface">
        {embed}
      </div>
    </section>
  );
}
