"use client";

import { useId, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { ScrollRail } from "@/components/common/scroll-rail";

export type LibraryTab = { key: string; label: string; panel: React.ReactNode };

/** Hidden panels are never near the screen, so their rows load only when their tab is opened. */
export function LibraryTabs({ label, tabs }: { label: string; tabs: LibraryTab[] }) {
  const baseId = useId();
  const [activeKey, setActiveKey] = useState(tabs[0].key);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const isRtl = useLocale() === "ar";

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = tabs.length - 1;
    const forwardKey = isRtl ? "ArrowLeft" : "ArrowRight";
    const backKey = isRtl ? "ArrowRight" : "ArrowLeft";
    let next: number;
    if (event.key === forwardKey) next = index === last ? 0 : index + 1;
    else if (event.key === backKey) next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;

    event.preventDefault();
    setActiveKey(tabs[next].key);
    buttons.current[next]?.focus();
  };

  return (
    <>
      <div className="page-container">
        <ScrollRail role="tablist" aria-label={label} arrows={false} className="gap-2">
          {tabs.map((tab, index) => {
            const isActive = tab.key === activeKey;
            return (
              <button
                key={tab.key}
                ref={(node) => {
                  buttons.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${tab.key}`}
                aria-controls={`${baseId}-panel-${tab.key}`}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={(event) => {
                  setActiveKey(tab.key);
                  event.currentTarget.scrollIntoView({ block: "nearest", inline: "center" });
                }}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`min-h-11 shrink-0 rounded-full px-5 text-body font-bold outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-white ${
                  isActive
                    ? "bg-accent-gold text-black"
                    : "bg-white/[0.06] text-neutral-200 hover:bg-white/[0.12]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </ScrollRail>
      </div>

      {tabs.map((tab) => (
        <div
          key={tab.key}
          role="tabpanel"
          id={`${baseId}-panel-${tab.key}`}
          aria-labelledby={`${baseId}-tab-${tab.key}`}
          hidden={tab.key !== activeKey}
          className="page-container pt-5"
        >
          {tab.panel}
        </div>
      ))}
    </>
  );
}
