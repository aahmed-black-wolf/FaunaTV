import type { ChapterValues } from "@/lib/schemas/studio/chapter";

export function ChapterPreview({ chapter }: { chapter: ChapterValues }) {
  const paragraphs = (chapter.content || "نص الفصل يظهر هنا...").split(/\n{2,}/);
  return (
    <div className="mt-6 rounded-2xl border border-edge bg-background/90 p-6">
      <p className="mb-4 text-xs font-bold text-neutral-500">معاينة بأسلوب الكتاب</p>
      <div className="mx-auto max-w-xl">
        <p className="text-center font-heading text-xs font-bold tracking-normal text-accent-gold">
          الفصل {chapter.chapter_number || "؟"}
        </p>
        <h3 className="mt-2 text-center font-heading text-2xl font-black text-foreground">
          {chapter.title || "عنوان الفصل"}
        </h3>
        <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-l from-transparent via-accent-gold/60 to-transparent" />
        {chapter.image_url && (
          <div className="mt-5 overflow-hidden rounded-2xl border border-edge">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={chapter.image_url} alt="صورة الفصل" className="max-h-56 w-full object-cover" />
          </div>
        )}
        <div className="mt-5 space-y-4 text-sm leading-loose text-neutral-300">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        {chapter.quote && (
          <blockquote className="mt-6 border-s-2 border-accent-gold/50 ps-4 text-base leading-relaxed text-accent-gold italic">
            &laquo;{chapter.quote}&raquo;
          </blockquote>
        )}
      </div>
    </div>
  );
}
