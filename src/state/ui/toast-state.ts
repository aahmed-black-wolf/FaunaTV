import { create } from "zustand";

export type ToastKind = "success" | "error";
export type Toast = { id: number; kind: ToastKind; message: string };

const TOAST_DURATION_MS = 4000;
let nextId = 1;

type ToastStore = {
  toasts: Toast[];
  showToast: (kind: ToastKind, message: string) => void;
};

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  showToast: (kind, message) => {
    const id = nextId++;
    set((state) => ({ toasts: [...state.toasts, { id, kind, message }] }));
    setTimeout(
      () => set((state) => ({ toasts: state.toasts.filter((toast) => toast.id !== id) })),
      TOAST_DURATION_MS
    );
  },
}));

export function showToast(kind: ToastKind, message: string): void {
  useToastStore.getState().showToast(kind, message);
}
