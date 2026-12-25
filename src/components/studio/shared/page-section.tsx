import type { ReactNode } from "react";

export function PageSection({
  id,
  title,
  subtitle,
  action,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-32 border-b border-white/[0.06] py-10 first:pt-0 last:border-b-0">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-heading text-2xl font-black text-white sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-2 max-w-2xl text-sm text-neutral-400">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
