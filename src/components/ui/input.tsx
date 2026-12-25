import type { InputHTMLAttributes, ReactNode } from "react";

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-xl border border-edge-strong bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-neutral-500 transition-colors duration-300 focus:border-accent-gold/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background aria-invalid:border-red-500/60 ${className}`}
    />
  );
}

export function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-neutral-300">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1.5 block text-xs font-semibold text-red-300">
          {error}
        </span>
      )}
    </label>
  );
}
