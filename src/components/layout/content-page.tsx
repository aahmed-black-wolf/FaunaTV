import { Eyebrow } from "@/components/common/eyebrow";
import { LuxeTitle } from "@/components/common/luxe-title";
import { AdSlot } from "@/components/ads/ad-slot";

export function ContentPage({
  eyebrow,
  title,
  lede,
  children,
  headerExtra,
}: {
  eyebrow: string;
  title: string;
  lede?: string;
  children: React.ReactNode;
  headerExtra?: React.ReactNode;
}) {
  return (
    <main className="relative isolate z-10 flex-1">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] bg-[radial-gradient(ellipse_60%_90%_at_50%_0%,rgb(var(--accent-gold-rgb)/0.16),transparent_70%)]"
      />

      <div className="reading-container relative pb-28 pt-32 md:pt-40">
        <header className="glass-luxe luxe-page-head relative overflow-hidden rounded-[2rem] px-6 py-12 md:px-14 md:py-16">
          <div
            aria-hidden="true"
            className="luxe-orbit pointer-events-none absolute top-0 left-full -z-10 aspect-square w-[520px] rounded-full border border-accent-gold/[0.14] rtl:left-0"
          >
            <span className="absolute top-1/2 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold-bright shadow-[0_0_14px_3px_rgb(var(--accent-gold-rgb)/0.7)]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -end-24 -z-10 h-72 w-72 rounded-full glow-gold"
          />

          <div className="max-w-3xl">
            <Eyebrow label={eyebrow} size="lg" />
            <h1 className="mt-6 font-heading text-[clamp(2.4rem,1.6rem+3vw,4rem)] font-black leading-[1.12] tracking-[-0.015em]">
              <LuxeTitle title={title} />
            </h1>
            {lede && <p className="mt-6 max-w-2xl text-lede leading-body text-neutral-300/80">{lede}</p>}
            {headerExtra}
          </div>
        </header>

        <AdSlot slot="inContent" />

        {children}
      </div>
    </main>
  );
}
