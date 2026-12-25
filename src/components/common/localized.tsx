import type { ReactNode } from "react";
import { directionOf } from "@/i18n/direction";
import { isFallingBack } from "@/i18n/fallback";
import type { Locale } from "@/i18n/routing";

export function Localized({
  locale,
  en,
  children,
  className,
}: {
  locale: Locale;
  en: string | null | undefined;
  children: ReactNode;
  className?: string;
}) {
  if (!isFallingBack(locale, en)) {
    return className ? <span className={className}>{children}</span> : <>{children}</>;
  }

  return (
    <span lang="ar" dir={directionOf("ar")} className={className}>
      {children}
    </span>
  );
}
