"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { removeArticleImage, uploadArticleImage } from "@/lib/articles/article-image-client";
import { ALLOWED_IMAGE_TYPES } from "@/lib/storage";

/** Owner-only controls over an article's featured image. The API checks the owner again. */
export function ArticleImageEditor({ articleId, hasImage }: { articleId: string; hasImage: boolean }) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const onSettled = () => setMenuOpen(false);
  const onSuccess = () => router.refresh();

  const upload = useMutation({
    mutationFn: (file: File) => uploadArticleImage(articleId, file),
    onSuccess,
    onSettled,
  });
  const remove = useMutation({
    mutationFn: () => removeArticleImage(articleId),
    onSuccess,
    onSettled,
  });

  const busy = upload.isPending || remove.isPending;
  const error = upload.error ?? remove.error;
  const done = upload.isSuccess ? "تم حفظ الصورة." : remove.isSuccess ? "تم حذف الصورة." : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        disabled={busy}
        className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity hover:bg-accent-gold focus-visible:opacity-100 group-hover:opacity-100 disabled:opacity-40"
        aria-label="تعديل الصورة"
        aria-expanded={menuOpen}
      >
        <span aria-hidden="true">✎</span>
      </button>

      {menuOpen && (
        <div className="absolute right-3 top-14 z-20 w-44 overflow-hidden rounded-xl border border-edge bg-neutral-900/95 shadow-xl">
          <button
            type="button"
            onClick={() => fileInput.current?.click()}
            disabled={busy}
            className="block w-full px-4 text-start py-2.5 text-sm text-neutral-200 hover:bg-white/5 disabled:opacity-40"
          >
            {hasImage ? "تبديل الصورة" : "إضافة صورة"}
          </button>
          {hasImage && (
            <button
              type="button"
              onClick={() => {
                upload.reset();
                remove.mutate();
              }}
              disabled={busy}
              className="block w-full px-4 text-start py-2.5 text-sm text-red-400 hover:bg-red-500/10 disabled:opacity-40"
            >
              حذف الصورة
            </button>
          )}
        </div>
      )}

      {busy && (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/50">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-accent-gold border-t-transparent" />
        </div>
      )}

      {!busy && (error || done) && (
        <p
          role="status"
          className={`absolute inset-x-3 bottom-3 z-20 rounded-lg px-3 py-2 text-xs font-semibold ${
            error ? "bg-red-950/80 text-red-300" : "bg-emerald-950/80 text-emerald-300"
          }`}
        >
          {error ? error.message : done}
        </p>
      )}

      <input
        ref={fileInput}
        type="file"
        accept={ALLOWED_IMAGE_TYPES.join(",")}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (!file) return;
          remove.reset();
          upload.mutate(file);
        }}
      />
    </>
  );
}
