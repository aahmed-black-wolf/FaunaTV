import type { UseMutationResult } from "@tanstack/react-query";
import { formatBytes } from "@/lib/studio/format-bytes";
import type { VideoProbe } from "@/lib/studio/video-probe";

const LARGE_FILE_BYTES = 50 * 1024 * 1024;

export function FileWeightNotice({
  probe,
}: {
  probe: UseMutationResult<VideoProbe, Error, string>;
}) {
  if (probe.isPending) {
    return <p className="mt-2 text-micro text-neutral-500">جارٍ فحص حجم الملف…</p>;
  }
  if (probe.isError) {
    return <p className="mt-2 text-micro text-amber-300/90">{probe.error.message}</p>;
  }
  if (!probe.data) return null;

  const { bytes, contentType, acceptsRanges } = probe.data;
  const isLarge = bytes !== null && bytes > LARGE_FILE_BYTES;
  return (
    <div
      className={`mt-2 rounded-xl border p-2.5 text-micro leading-relaxed ${
        isLarge
          ? "border-amber-400/30 bg-amber-500/[0.06] text-amber-200"
          : "border-edge bg-black/30 text-neutral-400"
      }`}
    >
      <p>
        نوع الملف: <b dir="ltr">{contentType || "غير معروف"}</b>
        {bytes !== null && (
          <>
            {" · "}الحجم: <b dir="ltr">{formatBytes(bytes)}</b>
          </>
        )}
      </p>
      {isLarge && (
        <p className="mt-1">
          هذا الملف كبير. الملفات المباشرة لا تملك جودات متعددة، فالمتصفح يحمّل هذه النسخة وحدها —
          وستتقطّع لدى معظم المشاهدين. استخدم نسخة أصغر (‎480p أو ‎720p) إن توفّرت، أو ارفع الفيلم على
          منصة بث.
        </p>
      )}
      {!acceptsRanges && (
        <p className="mt-1">
          هذا الخادم لا يدعم طلبات النطاق، ولن يستطيع المشاهد التنقّل داخل الفيلم دون إعادة تحميله
          من البداية.
        </p>
      )}
    </div>
  );
}
