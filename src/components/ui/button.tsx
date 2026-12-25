import { Link, type AppLinkProps } from "./link";
import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "accent" | "secondary" | "ghost";
export type ButtonSize = "md" | "sm";

const BASE =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50";

const SIZE: Record<ButtonSize, string> = {
  md: "px-8 py-3.5 text-sm",
  sm: "px-5 py-2.5 text-xs",
};

const VARIANT: Record<ButtonVariant, string> = {
  primary: "btn-luxe hover:scale-[1.03] active:scale-[0.98]",
  accent: "btn-luxe hover:scale-[1.03] active:scale-[0.98]",
  secondary: "btn-ghost-luxe active:scale-[0.98]",
  ghost:
    "border border-edge-strong bg-white/5 text-neutral-300 hover:border-accent-gold/60 hover:text-accent-gold hover:bg-accent-gold/[0.06]",
};

function buttonClass(variant: ButtonVariant, size: ButtonSize, className?: string) {
  return `${BASE} ${SIZE[size]} ${VARIANT[variant]} ${className ?? ""}`;
}

type SharedProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: SharedProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type={type} {...props} className={buttonClass(variant, size, className)} />;
}

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  ...props
}: SharedProps & AppLinkProps) {
  return <Link {...props} className={buttonClass(variant, size, className)} />;
}
