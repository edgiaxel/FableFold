import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize = "default" | "compact" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--accent-solid)] text-[var(--accent-on-solid)] border border-[var(--accent-solid)] hover:bg-[var(--accent-solid-hover)] active:opacity-90",
  secondary:
    "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-strong)] hover:bg-[var(--bg-elevated)] active:opacity-90",
  ghost:
    "bg-transparent text-[var(--text-primary)] border border-transparent hover:bg-[var(--bg-surface)] active:opacity-85",
  danger:
    "bg-transparent text-[var(--status-error)] border border-[var(--status-error)] hover:bg-[var(--bg-surface)] active:opacity-90",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  default: "min-h-[44px] px-4 py-2 text-sm font-medium",
  compact: "min-h-[44px] px-3 py-1.5 text-sm font-medium",
  icon: "min-h-[44px] min-w-[44px] p-2",
};

export function Button({
  variant = "secondary",
  size = "default",
  className,
  type = "button",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md transition-colors disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    />
  );
}
