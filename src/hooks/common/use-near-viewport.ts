"use client";

import { useEffect, useRef, useState } from "react";

/** True once the element comes within `margin` of the screen, and from then on. */
export function useNearViewport<T extends HTMLElement>(margin = "400px") {
  const ref = useRef<T>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setIsNear(true);
        observer.disconnect();
      },
      { rootMargin: `${margin} 0px` }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [margin]);

  return { ref, isNear };
}
