import type { ComponentProps, ReactNode } from "react";

const inputClass =
  "w-full rounded-xl border border-edge-strong bg-black/40 px-4 py-2.5 text-sm text-foreground placeholder:text-neutral-500 transition-colors duration-300 focus:border-accent-gold/60 focus:outline-none aria-invalid:border-red-500/60";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <span role="alert" className="mt-1 block text-xs font-semibold text-red-400">
      {message}
    </span>
  );
}

export function Field({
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
      <span className="mb-1.5 block text-xs font-bold text-neutral-300">
        {label}
      </span>
      {children}
      <FieldError message={error} />
    </label>
  );
}

export function FieldEn({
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
      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-neutral-400">
        {label}
        <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-1.5 py-0.5 text-nano font-black text-violet-300">
          EN
        </span>
      </span>
      {children}
      <FieldError message={error} />
    </label>
  );
}

export function TextInput(props: ComponentProps<"input">) {
  return <input {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function TextArea(
  props: ComponentProps<"textarea">
) {
  return (
    <textarea
      {...props}
      className={`${inputClass} min-h-24 leading-relaxed ${props.className ?? ""}`}
    />
  );
}

export function SelectInput(
  props: ComponentProps<"select">
) {
  return (
    <select {...props} className={`${inputClass} ${props.className ?? ""}`}>
      {props.children}
    </select>
  );
}

export function ToggleSwitch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-edge-strong bg-black/40 px-4 py-2.5">
      <span className="text-xs font-bold text-neutral-300">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${
          checked ? "bg-accent-gold" : "bg-white/15"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-background transition-transform duration-300 ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </label>
  );
}
