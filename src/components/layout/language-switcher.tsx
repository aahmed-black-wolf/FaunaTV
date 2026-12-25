"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import NextLink from "next/link";
import { useLocaleStore } from "@/state/ui/locale-state";
import { localizePathname } from "@/i18n/href";

const OPTIONS: { code: "ar" | "en"; label: string; name: string }[] = [
  { code: "ar", label: "ع", name: "العربية" },
  { code: "en", label: "EN", name: "English" },
];

function Code({ code, label }: { code: "ar" | "en"; label: string }) {
  return code === "ar" ? (
    <span lang="ar" className="font-heading text-[1.05rem] leading-none font-bold">
      {label}
    </span>
  ) : (
    <span lang="en" className="font-luxe text-[0.7rem] leading-none font-bold tracking-[0.08em]">
      {label}
    </span>
  );
}

export function LanguageSwitcher({
  className = "",
  variant = "orb",
}: {
  className?: string;
  variant?: "orb" | "list";
}) {
  const locale = useLocale();
  const setPreferred = useLocaleStore((state) => state.setPreferred);
  const t = useTranslations();
  const pathname = usePathname();
  const router = useRouter();

  const hrefFor = (code: "ar" | "en") => localizePathname(pathname, code);

  const handleSelect = (code: "ar" | "en", event: React.MouseEvent<HTMLAnchorElement>) => {
    setPreferred(code);
    const { search, hash } = window.location;
    if (!search && !hash) return;
    event.preventDefault();
    router.push(`${hrefFor(code)}${search}${hash}`);
  };

  if (variant === "list") {
    return (
      <div role="group" aria-label={t("header.languageAria")} className={`flex gap-2 ${className}`}>
        {OPTIONS.map((option) => {
          const isActive = option.code === locale;
          return isActive ? (
            <span
              key={option.code}
              lang={option.code}
              aria-current="true"
              className="chip-luxe-active rounded-full px-5 py-2 text-sm font-semibold"
            >
              {option.name}
            </span>
          ) : (
            <NextLink
              key={option.code}
              href={hrefFor(option.code)}
              lang={option.code}
              hrefLang={option.code}
              onClick={(event) => handleSelect(option.code, event)}
              className="chip-luxe rounded-full px-5 py-2 text-sm font-semibold"
            >
              {option.name}
            </NextLink>
          );
        })}
      </div>
    );
  }

  return (
    <LanguageMenu
      className={className}
      locale={locale}
      label={t("header.languageAria")}
      hrefFor={hrefFor}
      onSelect={handleSelect}
    />
  );
}

function LanguageMenu({
  className,
  locale,
  label,
  hrefFor,
  onSelect,
}: {
  className: string;
  locale: "ar" | "en";
  label: string;
  hrefFor: (code: "ar" | "en") => string;
  onSelect: (code: "ar" | "en", event: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const current = OPTIONS.find((option) => option.code === locale) ?? OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        className="icon-orb"
      >
        <Code code={current.code} label={current.label} />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          aria-label={label}
          className="glass-luxe glass-luxe-dark lang-menu absolute top-[calc(100%+12px)] end-0 z-50 w-48 rounded-2xl p-1.5"
        >
          {OPTIONS.map((option) => {
            const isActive = option.code === locale;
            const content = (
              <>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
                    isActive ? "border-accent-gold/50 text-accent-gold-bright" : "border-white/10 text-neutral-400"
                  }`}
                >
                  <Code code={option.code} label={option.label} />
                </span>
                <span className="flex-1">{option.name}</span>
                {isActive && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 text-accent-gold-bright" fill="none" aria-hidden="true">
                    <path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </>
            );
            const shared = `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start text-sm font-semibold transition-colors duration-300 ${
              isActive
                ? "bg-accent-gold/[0.12] text-accent-gold-bright"
                : "text-neutral-300 hover:bg-white/[0.06] hover:text-white"
            }`;

            return isActive ? (
              <span
                key={option.code}
                role="menuitemradio"
                aria-checked
                lang={option.code}
                className={shared}
              >
                {content}
              </span>
            ) : (
              <NextLink
                key={option.code}
                role="menuitemradio"
                aria-checked={false}
                href={hrefFor(option.code)}
                lang={option.code}
                hrefLang={option.code}
                onClick={(event) => {
                  setOpen(false);
                  onSelect(option.code, event);
                }}
                className={shared}
              >
                {content}
              </NextLink>
            );
          })}
        </div>
      )}
    </div>
  );
}
