import type { ComponentProps } from "react";

export function GoldButton({
  children,
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full bg-accent-gold px-5 py-2.5 text-sm font-bold text-background shadow-[0_0_20px_rgb(var(--accent-gold-rgb)/0.3)] transition-all duration-300 hover:bg-accent-gold-bright disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border border-edge-strong bg-white/5 px-4 py-2 text-sm font-semibold text-neutral-300 transition-colors duration-300 hover:border-accent-gold/50 hover:text-accent-gold disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function DangerButton({
  children,
  ...props
}: ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition-colors duration-300 hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-50 ${props.className ?? ""}`}
    >
      {children}
    </button>
  );
}

export function AiGenerateButton({
  loading,
  ...props
}: ComponentProps<"button"> & { loading: boolean }) {
  return (
    <button
      type="button"
      {...props}
      disabled={loading || props.disabled}
      className={`rounded-full border border-violet-400/40 bg-violet-500/10 px-5 py-2.5 text-sm font-bold text-violet-200 shadow-[0_0_20px_rgba(167,139,250,0.2)] transition-all duration-300 hover:bg-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60 ${props.className ?? ""}`}
    >
      {loading ? "جارٍ توليد الترجمة الإنجليزية..." : "✨ توليد بالذكاء الاصطناعي"}
    </button>
  );
}
