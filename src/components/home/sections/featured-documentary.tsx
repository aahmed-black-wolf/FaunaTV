"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Image from "next/image";
import { needsUnoptimized } from "@/lib/images/image-source";
import { Link } from "@/components/ui/link";
import { useReducedMotion } from "@/hooks/common/use-reduced-motion";
import { useReveal } from "@/hooks/common/use-reveal";
import { Badge } from "@/components/ui/badge";
import { ArrowIcon } from "@/components/ui/icon";
import type { ShelfCardData } from "@/lib/catalog/card-projection";

const ROTATE_MS = 7000;

export function FeaturedDocumentary({ items }: { items: ShelfCardData[] }) {
  const revealRef = useReveal<HTMLDivElement>();
  const prefersReducedMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const t = useTranslations();

  useEffect(() => {
    if (items.length <= 1 || prefersReducedMotion || isPaused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, ROTATE_MS);
    return () => clearInterval(timer);
  }, [items.length, prefersReducedMotion, isPaused]);

  if (items.length === 0) return null;
  const item = items[index % items.length];

  return (
    <section className="relative py-6 md:py-8">
      <div className="page-container">
        <div
          ref={revealRef}
          className="reveal border-luxe border-luxe-over relative overflow-hidden rounded-[40px] shadow-[0_50px_110px_-36px_rgba(0,0,0,1),0_0_80px_-40px_rgb(var(--accent-gold-rgb)/0.5)]"
        >
          <div className="relative h-[62vh] min-h-[480px] w-full md:h-[78vh]">
            <div key={item.id} className="animate-fade-up absolute inset-0">
              <Image
                src={item.backdrop}
                unoptimized={needsUnoptimized(item.backdrop)}
                alt=""
                fill
                sizes="100vw"
                className="object-cover"
              />
              <div className="hero-grade absolute inset-0" aria-hidden="true" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/10 to-transparent rtl:bg-gradient-to-l" aria-hidden="true" />

              {items.length > 1 && !prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  aria-label={isPaused ? "Resume slideshow" : "Pause slideshow"}
                  className="glass-luxe glass-luxe-dark absolute top-6 end-6 z-10 flex h-11 w-11 items-center justify-center rounded-full text-accent-gold-bright transition-all duration-300 hover:scale-110 focus-visible:ring-2 focus-visible:ring-accent-gold/50"
                >
                  {isPaused ? (
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                    </svg>
                  )}
                </button>
              )}

              <div className="absolute inset-0 flex items-end">
                <div className="w-full max-w-3xl p-8 md:p-16">
                  <div className="mb-5 flex items-center gap-3">
                    <Badge>{item.badge || item.kicker}</Badge>
                    <span className="text-micro font-bold tracking-[0.24em] text-white/60">
                      {t("home.featured.badge")}
                    </span>
                  </div>

                  <h2 className="text-silk font-heading text-5xl leading-[1.1] font-black md:text-7xl">
                    {item.title}
                  </h2>

                  {item.subtitle && (
                    <p className="mt-4 max-w-xl text-sm leading-[2] font-semibold text-accent-gold-bright italic md:text-lg">
                      {item.subtitle}
                    </p>
                  )}

                  <Link
                    href={item.href}
                    className="btn-luxe mt-10 inline-flex items-center justify-center gap-2.5 rounded-full px-9 py-4 text-sm font-extrabold transition-transform duration-500 ease-[var(--ease-cine)] hover:scale-[1.03] active:scale-[0.985]"
                  >
                    <ArrowIcon direction="left" className="h-3.5 w-3.5" />
                    {t("home.featured.cta")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
