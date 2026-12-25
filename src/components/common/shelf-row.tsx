"use client";

import { Children, useState } from "react";
import { ScrollRail } from "./scroll-rail";

/** Enough cards to fill the widest page and leave something to scroll to. */
const INITIAL_CARDS = 8;

/** A row of cards. The ones past the edge are added when the visitor first touches the row. */
export function ShelfRow({ children }: { children: React.ReactNode }) {
  const [showAll, setShowAll] = useState(false);
  const cards = Children.toArray(children);
  const reveal = showAll ? undefined : () => setShowAll(true);

  return (
    <div onPointerEnter={reveal} onFocusCapture={reveal} onScrollCapture={reveal}>
      <ScrollRail className="gap-4 md:gap-5">
        {showAll ? cards : cards.slice(0, INITIAL_CARDS)}
      </ScrollRail>
    </div>
  );
}
