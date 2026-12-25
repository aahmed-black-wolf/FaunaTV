"use client";

import { useMutation } from "@tanstack/react-query";
import type { UseFormReturn } from "react-hook-form";
import { TextField } from "@/components/studio/shared/form-field";
import { ImageUploadField } from "@/components/studio/shared/image-upload-field";
import { resolveVideoSource, videoThumbnail } from "@/lib/catalog/video-source";
import type { VideoValues } from "@/lib/schemas/studio/video";
import { probeVideoFile } from "@/lib/studio/video-probe";
import { FileWeightNotice } from "./file-weight-notice";
import { VideoSourcePreview } from "./video-source-preview";

export function VideoSourceFields({
  form,
  values,
}: {
  form: UseFormReturn<VideoValues>;
  values: VideoValues;
}) {
  const source = resolveVideoSource(values.source_url);
  const sourceEn = resolveVideoSource(values.source_url_en);
  const probe = useMutation({ mutationFn: probeVideoFile });
  // A result belongs to the URL it was asked for, not to what was typed since.
  const probeIsCurrent = probe.variables === values.source_url.trim();

  return (
    <>
      <div className="rounded-2xl border border-edge bg-black/20 p-4">
        <p className="mb-1 text-xs font-bold text-neutral-300">الفيديو العربي</p>
        <p className="mb-3 text-micro leading-relaxed text-neutral-500">
          أي منصة أو أي رابط: يوتيوب، فيميو، ديلي موشن، فيسبوك، إنستغرام، تيك توك، أرشيف الإنترنت،
          Bunny، Cloudflare — أو رابط مباشر لملف <span dir="ltr">(.mp4 / .webm / .m3u8)</span>.
          نتعرّف على المنصة تلقائيًا، وأي منصة غير معروفة تُعرض كما هي.
        </p>
        <TextField
          form={form}
          name="source_url"
          label="رابط الفيديو"
          dir="ltr"
          onBlur={() => {
            if (source?.kind === "file") probe.mutate(values.source_url.trim());
          }}
          placeholder="https://... أو https://cdn.example.com/film.mp4"
        />
        {source && (
          <VideoSourcePreview
            source={source}
            poster={videoThumbnail(values.source_url, values.poster_url)}
          />
        )}
        {source?.kind === "file" && probeIsCurrent && <FileWeightNotice probe={probe} />}

        <div className="mt-3">
          <ImageUploadField form={form} name="poster_url" label="صورة الغلاف (اختياري)" />
          <p className="mt-1 text-micro text-neutral-500">
            {source?.thumbnail
              ? "تُستخرج الصورة تلقائيًا من المنصة — املأ هذا الحقل فقط إن أردت غلافًا مختلفًا."
              : "هذه المنصة لا توفّر صورة غلاف. بدون غلاف ستُستخدم صورة الأسطورة."}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
        <p className="mb-3 text-xs font-bold text-neutral-300">
          English Video{" "}
          <span className="font-normal text-neutral-500">— optional, provided manually</span>
        </p>
        <TextField
          form={form}
          name="source_url_en"
          label="Video URL (any platform or direct file)"
          english
          placeholder="https://..."
        />
        {sourceEn && (
          <>
            <VideoSourcePreview
              source={sourceEn}
              poster={videoThumbnail(values.source_url_en, values.poster_url_en)}
            />
            <div className="mt-3">
              <ImageUploadField form={form} name="poster_url_en" label="Cover image (optional)" />
            </div>
          </>
        )}
      </div>
    </>
  );
}
