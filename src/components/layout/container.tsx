import { cn } from "@/lib/utils";

type ContainerSize = "default" | "wide" | "narrow" | "full";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

const sizeClasses: Record<ContainerSize, string> = {
  default: "max-w-[var(--container-max)]",
  wide: "max-w-[var(--container-wide)]",
  narrow: "max-w-[var(--container-narrow)]",
  full: "max-w-none",
};

export function Container({
  size = "default",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-[var(--container-padding)]",
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
