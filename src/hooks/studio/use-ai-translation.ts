"use client";

import { useMutation } from "@tanstack/react-query";
import { translateToEnglish } from "@/lib/studio/translation";
import { showToast } from "@/state/ui/toast-state";

export function useAiTranslation() {
  return useMutation({
    mutationFn: translateToEnglish,
    onError: (error) => showToast("error", error.message),
  });
}
