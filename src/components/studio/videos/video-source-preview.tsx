import type { resolveVideoSource } from "@/lib/catalog/video-source";

export function VideoSourcePreview({
  source,
  poster,
}: {
  source: NonNullable<ReturnType<typeof resolveVideoSource>>;
  poster: string | null;
}) {
  const isUnknown = source.provider === "generic";
  return (
    <div
      className={`mt-3 flex items-start gap-4 rounded-2xl border p-3 ${
        isUnknown ? "border-amber-400/30 bg-amber-500/[0.05]" : "border-edge bg-black/40"
      }`}
    >
      <span className="flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-black/60">
        {poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={poster} alt="معاينة الفيديو" className="h-full w-full object-cover" />
        ) : (
          <span className="text-nano text-neutral-600">لا يوجد غلاف</span>
        )}
      </span>
      <div className="min-w-0 text-xs text-neutral-400">
        <p>
          المنصة:{" "}
          <b dir="ltr" className={isUnknown ? "text-amber-300" : "text-accent-gold"}>
            {source.label}
          </b>
        </p>
        <p className="mt-1">
          {source.kind === "file" ? "سيُشغَّل كملف فيديو مباشر." : "سيُعرض داخل مشغّل المنصة."}
          {source.supportsSeek
            ? " الانتقال إلى الفصول مدعوم."
            : " الانتقال إلى الفصول غير مدعوم على هذه المنصة، ولن تظهر قائمة الفصول."}
        </p>
        {isUnknown && (
          <p className="mt-1 text-amber-300/90">
            لم نتعرّف على هذه المنصة. سنعرض الرابط كما هو — احفظ ثم تحقّق من الصفحة، فبعض المواقع
            تمنع العرض داخل إطار.
          </p>
        )}
      </div>
    </div>
  );
}
