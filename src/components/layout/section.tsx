import { cn } from "@/lib/utils";

type SectionGap = "sm" | "md" | "lg" | "xl";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  gap?: SectionGap;
  as?: "section" | "div" | "article";
}

const gapClasses: Record<SectionGap, string> = {
  sm: "section-gap-sm",
  md: "section-gap-md",
  lg: "section-gap-lg",
  xl: "section-gap-xl",
};

export function Section({
  gap = "md",
  as: Component = "section",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <Component className={cn(gapClasses[gap], className)} {...props}>
      {children}
    </Component>
  );
}
