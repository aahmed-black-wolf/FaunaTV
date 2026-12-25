"use client";

import { useTranslations } from "next-intl";
import { Children, useCallback, useEffect, useRef, useState } from "react";
import { ChevronIcon } from "@/components/ui/icon";

const INITIAL_CARDS = 8;

const MOUNT_MARGIN = "600px 0px";

export function ShelfRow({
  children,
  gapClassName = "gap-5 md:gap-6",
  initialCount = INITIAL_CARDS,
}: {
  children: React.ReactNode;
  gapClassName?: string;
  initialCount?: number;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  const [tailMounted, setTailMounted] = useState(false);

  const all = Children.toArray(children);
  const needsTail = all.length > initialCount;
  const visible = !needsTail || tailMounted ? all : all.slice(0, initialCount);
  const [canGoLeft, setCanGoLeft] = useState(false);
  const [canGoRight, setCanGoRight] = useState(true);
  const t = useTranslations();

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanGoLeft(el.scrollLeft > 4);
    setCanGoRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    if (!needsTail || tailMounted) return;
    const node = rowRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = requestAnimationFrame(() => setTailMounted(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setTailMounted(true);
        observer.disconnect();
      },
      { rootMargin: MOUNT_MARGIN }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [needsTail, tailMounted]);

  useEffect(() => {
    if (!needsTail || tailMounted) return;

    let idle = 0;
    let timer = 0;
    const fill = () => setTailMounted(true);

    const schedule = () => {
      const ric = (window as Window & { requestIdleCallback?: typeof requestIdleCallback })
        .requestIdleCallback;
      if (ric) idle = ric(fill, { timeout: 4000 });
      else timer = window.setTimeout(fill, 2500);
    };

    if (document.readyState === "complete") {
      timer = window.setTimeout(schedule, 1200);
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      window.removeEventListener("load", schedule);
      if (timer) clearTimeout(timer);
      const cic = (window as Window & { cancelIdleCallback?: typeof cancelIdleCallback })
        .cancelIdleCallback;
      if (idle && cic) cic(idle);
    };
  }, [needsTail, tailMounted]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });

    const observer = new ResizeObserver(checkScroll);
    observer.observe(el);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      observer.disconnect();
    };
  }, [checkScroll]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (el.scrollWidth <= el.clientWidth + 4) return;
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const atStart = el.scrollLeft <= 0 && event.deltaY < 0;
      const atEnd =
        el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 && event.deltaY > 0;
      if (atStart || atEnd) return;
      el.scrollLeft += event.deltaY;
      event.preventDefault();
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const scroll = useCallback((direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    const distance = Math.max(step, Math.floor(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  }, []);

  return (
    <div ref={rowRef} className="group/row relative">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-background/80 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-background/80 to-transparent"
        aria-hidden="true"
      />

      <Arrow
        side="left"
        visible={canGoLeft}
        onClick={() => scroll("left")}
        label={t("shelfRow.prev")}
      />
      <Arrow
        side="right"
        visible={canGoRight}
        onClick={() => scroll("right")}
        label={t("shelfRow.next")}
      />

      <div className="-my-10">
        <div
          ref={scrollRef}
          dir="ltr"
          className="scrollbar-none overflow-x-auto py-10"
        >
          <div className={`flex ${gapClassName}`}>{visible}</div>
        </div>
      </div>
    </div>
  );
}

function Arrow({
  side,
  visible,
  onClick,
  label,
}: {
  side: "left" | "right";
  visible: boolean;
  onClick: () => void;
  label: string;
}) {
  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={`glass-luxe glass-luxe-dark absolute top-1/2 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-accent-gold-bright opacity-0 transition-all duration-500 ease-[var(--ease-cine)] hover:scale-110 hover:text-white focus-visible:opacity-100 group-hover/row:opacity-100 ${
        side === "left" ? "left-1" : "right-1"
      }`}
    >
      <ChevronIcon direction={side} className="h-5 w-5" />
    </button>
  );
}
