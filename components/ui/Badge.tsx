import type { HTMLAttributes } from "react";

type Variant = "default" | "primary" | "success" | "warning" | "danger";
type Size = "sm" | "md";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
  size?: Size;
}

const variantClasses: Record<Variant, string> = {
  default:  "bg-surface-raised text-foreground-subtle border-border",
  primary:  "bg-primary/10      text-primary           border-primary/20",
  success:  "bg-success/10      text-success           border-success/20",
  warning:  "bg-warning/10      text-warning           border-warning/20",
  danger:   "bg-danger/10       text-danger            border-danger/20",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-1 py-0.5 text-xs",
  md: "px-2 py-0.5 text-sm",
};

export function Badge({
  variant = "default",
  size = "md",
  className = "",
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={[
        "inline-flex items-center rounded-full border font-medium",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(" ")}
      {...rest}
    >
      {children}
    </span>
  );
}
