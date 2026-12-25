import type { ReactNode } from "react";

export function ChartCard({
  title,
  subtitle,
  children,
  className = "",
  action,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl border border-edge p-5 ${className}`}>
      <div className="card-glass absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-heading text-sm font-black text-white">{title}</h3>
            {subtitle && <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>}
          </div>
          {action}
        </div>
        <div className="mt-4">{children}</div>
      </div>
    </div>
  );
}

export function InfoBanner({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-accent-gold/20 bg-accent-gold/5 px-4 py-3 text-xs text-accent-gold/90">
      {message}
    </div>
  );
}
