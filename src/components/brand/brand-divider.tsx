import { Logo } from "./logo";

export function BrandDivider({ numeral }: { numeral?: string }) {
  return (
    <div aria-hidden="true" className="page-container flex flex-col items-center py-6 md:py-10">
      <div className="flex w-full max-w-3xl items-center gap-5">
        <span className="brand-rule h-px flex-1" />
        <span className="h-1 w-1 rotate-45 bg-accent-gold/70" />
        <Logo size={40} />
        <span className="h-1 w-1 rotate-45 bg-accent-gold/70" />
        <span className="brand-rule brand-rule-end h-px flex-1" />
      </div>
      {numeral && (
        <span dir="ltr" className="mt-3 font-luxe text-[0.65rem] tracking-[0.5em] text-accent-gold/60">
          {numeral}
        </span>
      )}
    </div>
  );
}
