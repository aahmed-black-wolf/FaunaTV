"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/auth/use-auth";
import type { ActivityKind } from "@/lib/db/activity";

function useRecordActivity(kind: ActivityKind) {
  const { mutate } = useMutation({
    mutationFn: async ({ userId, contentId }: { userId: string; contentId: string }) => {
      const { recordActivity } = await import("@/lib/db/activity");
      await recordActivity(kind, userId, contentId);
    },
  });
  return mutate;
}

function useTrackOnce(kind: ActivityKind, contentId: string | null | undefined) {
  const { user } = useAuth();
  const record = useRecordActivity(kind);
  const recorded = useRef<string | null>(null);
  const userId = user?.id;

  useEffect(() => {
    if (!userId || !contentId || recorded.current === contentId) return;
    recorded.current = contentId;
    record({ userId, contentId });
  }, [userId, contentId, record]);
}

export function useTrackLegendView(legendId: string | null | undefined) {
  useTrackOnce("legendView", legendId);
}

export function useTrackVideoWatch(videoId: string | null | undefined) {
  useTrackOnce("videoWatch", videoId);
}

export function useTrackChapterRead(chapterId: string, nodeRef: RefObject<HTMLElement | null>) {
  const { user } = useAuth();
  const record = useRecordActivity("chapterRead");
  const recorded = useRef(false);
  const userId = user?.id;

  useEffect(() => {
    const node = nodeRef.current;
    if (!node || !userId || recorded.current) return;
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        recorded.current = true;
        observer.disconnect();
        record({ userId, contentId: chapterId });
      },
      { rootMargin: "0px 0px -20% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [userId, chapterId, nodeRef, record]);
}
