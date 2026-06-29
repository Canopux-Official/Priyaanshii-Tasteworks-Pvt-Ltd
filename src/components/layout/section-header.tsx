import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className="text-caption text-text-muted">{eyebrow}</span>
      )}
      <h2 className="font-display text-h2 max-w-[var(--text-max-width-narrow)]">
        {title}
      </h2>
      {description && (
        <p className="text-body-lg text-text-secondary prose-width">
          {description}
        </p>
      )}
    </header>
  );
}
