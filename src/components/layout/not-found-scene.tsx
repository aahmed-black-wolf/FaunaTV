import { Logo } from "@/components/brand/logo";

const PAWS = 6;

function PawPrint() {
  return (
    <svg viewBox="0 0 48 48" className="h-5 w-5 text-accent-gold md:h-6 md:w-6" aria-hidden="true">
      <ellipse cx="24" cy="30" rx="11" ry="9" fill="currentColor" />
      <ellipse cx="10" cy="16" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="21" cy="9" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="33" cy="9" rx="4.5" ry="5.5" fill="currentColor" />
      <ellipse cx="41" cy="17" rx="4" ry="5" fill="currentColor" />
    </svg>
  );
}

export function NotFoundScene({ code = "404" }: { code?: string }) {
  const isNotFound = code === "404";

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-xl select-none">
      <div className="luxe-orbit pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(90vw,520px)] rounded-full border border-accent-gold/[0.14]">
        <span className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gold-bright shadow-[0_0_14px_3px_rgb(var(--accent-gold-rgb)/0.7)]" />
      </div>
      <div className="luxe-orbit pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(70vw,380px)] rounded-full border border-dashed border-white/[0.08]" />

      {[
        { top: "6%", left: "10%" },
        { top: "18%", left: "86%" },
        { top: "62%", left: "4%" },
        { top: "74%", left: "92%" },
        { top: "36%", left: "50%" },
      ].map((pos, i) => (
        <span
          key={i}
          className="absolute opacity-60 h-1.5 w-1.5 rounded-full bg-accent-gold-bright shadow-[0_0_8px_2px_rgb(var(--accent-gold-rgb)/0.7)]"
          style={pos}
        />
      ))}

      <div className="relative overflow-hidden py-6">
        <div
          dir="ltr"
          className="wordmark-luxe wordmark-monument relative mx-auto flex items-center justify-center gap-[0.12em] text-[clamp(5rem,3rem+10vw,9.5rem)]"
        >
          {isNotFound ? (
            <>
              <span className="wm-chrome">4</span>
              <Logo size={128} bezel className="mx-[0.05em] scale-[0.8] md:scale-100" />
              <span className="wm-chrome">4</span>
            </>
          ) : (
            <span className="wm-chrome">{code}</span>
          )}
        </div>
      </div>

      <div dir="ltr" className="mt-1 flex items-center justify-center gap-3">
        <span className="brand-rule w-12 origin-right" />
        <span className="flex items-center gap-2 font-wordmark text-[0.6rem] tracking-[0.35em] text-white/45">
          <span className="h-1.5 w-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.9)]" />
          {isNotFound ? "SIGNAL LOST · TRAIL ENDS HERE" : "UNEXPECTED INTERRUPTION"}
        </span>
        <span className="brand-rule brand-rule-end w-12 origin-left" />
      </div>

      <div dir="ltr" className="relative mt-6 flex h-10 items-end justify-center gap-4">
        {Array.from({ length: PAWS }).map((_, i) => (
          <span
            key={i}
            className="inline-flex opacity-50"
            style={{ transform: `translateY(${i % 2 === 0 ? 0 : -8}px) rotate(90deg)` }}
          >
            <PawPrint />
          </span>
        ))}
      </div>
    </div>
  );
}
