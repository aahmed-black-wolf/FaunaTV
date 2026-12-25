"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, type HTMLAttributes, type Ref } from "react";
import { ChevronIcon } from "@/components/ui/icon";

type Edges = { back: boolean; forward: boolean };

/**
 * A horizontally scrolling row. The cards fade out on each side that has more to show. From tablets
 * up, an arrow sits at each end, centred on the row's edge and on the height of the cards, and moves
 * the row by most of its width. Phones swipe the row and have no arrows.
 */
export function ScrollRail({
  as: Tag = "div",
  arrows = true,
  className = "",
  children,
  ...rest
}: HTMLAttributes<HTMLElement> & {
  as?: "div" | "ul";
  arrows?: boolean;
}) {
  const scrollerRef = useRef<HTMLElement>(null);
  const [edges, setEdges] = useState<Edges>({ back: false, forward: false });
  const isRtl = useLocale() === "ar";
  const t = useTranslations("shelfRow");

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const updateEdges = () => {
      const travelled = Math.abs(el.scrollLeft);
      const back = travelled > 4;
      const forward = travelled + el.clientWidth < el.scrollWidth - 4;
      setEdges((prev) => (prev.back === back && prev.forward === forward ? prev : { back, forward }));
    };

    // The row's own box does not change when cards are added, so watch the list as well.
    const resize = new ResizeObserver(updateEdges);
    resize.observe(el);
    const list = new MutationObserver(updateEdges);
    list.observe(el, { childList: true });
    el.addEventListener("scroll", updateEdges, { passive: true });
    return () => {
      resize.disconnect();
      list.disconnect();
      el.removeEventListener("scroll", updateEdges);
    };
  }, []);

  const move = (step: "back" | "forward") => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.floor(el.clientWidth * 0.8);
    const forward = isRtl ? -distance : distance;
    el.scrollBy({ left: step === "forward" ? forward : -forward, behavior: "smooth" });
  };

  const overflows = edges.back || edges.forward;

  return (
    <div className="rail relative -mx-(--page-gutter) md:mx-0">
      <Tag
        {...rest}
        data-more-back={edges.back}
        data-more-forward={edges.forward}
        ref={scrollerRef as Ref<HTMLDivElement & HTMLUListElement>}
        className={`rail-scroller flex overflow-x-auto px-(--page-gutter) md:px-0 ${className}`}
      >
        {children}
      </Tag>

      {arrows && overflows && (
        <>
          <RailArrow
            className="-start-6"
            direction={isRtl ? "right" : "left"}
            enabled={edges.back}
            onClick={() => move("back")}
            label={t("prev")}
          />
          <RailArrow
            className="-end-6"
            direction={isRtl ? "left" : "right"}
            enabled={edges.forward}
            onClick={() => move("forward")}
            label={t("next")}
          />
        </>
      )}
    </div>
  );
}

function RailArrow({
  direction,
  className,
  enabled,
  onClick,
  label,
}: {
  direction: "left" | "right";
  className: string;
  enabled: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={enabled ? onClick : undefined}
      aria-label={label}
      aria-disabled={!enabled}
      className={`rail-arrow ${className}`}
    >
      <ChevronIcon direction={direction} className="h-6 w-6" />
    </button>
  );
}
