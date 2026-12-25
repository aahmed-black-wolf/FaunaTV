"use client";

import dynamic from "next/dynamic";
import { SkeletonImage } from "@/components/common/skeleton-image";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { useAuth } from "@/hooks/auth/use-auth";
import { fetchCanEditArticleImage } from "@/lib/articles/article-image-client";

const ArticleImageEditor = dynamic(
  () => import("./article-image-editor").then((module) => module.ArticleImageEditor),
  { ssr: false }
);

type ArticleImageProps = {
  articleId: string;
  url: string | null;
  alt: string;
  width: number | null;
  height: number | null;
  attribution: string | null;
  sourcePage: string | null;
};

export function ArticleImage({
  articleId,
  url,
  alt,
  width,
  height,
  attribution,
  sourcePage,
}: ArticleImageProps) {
  const t = useTranslations("blog");
  const { user } = useAuth();
  const { data: canEdit = false } = useQuery({
    queryKey: ["article-image", "can-edit", user?.id],
    queryFn: fetchCanEditArticleImage,
    enabled: Boolean(user),
    staleTime: Infinity,
  });

  if (!url && !canEdit) return null;

  return (
    <figure className="mt-10">
      <div className="group relative">
        {url ? (
          <SkeletonImage
            src={url}
            alt={alt}
            width={width ?? 1200}
            height={height ?? 675}
            priority
            placeholderClassName="rounded-2xl"
            className="w-full rounded-2xl border border-edge-hairline object-cover"
          />
        ) : (
          <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-edge-strong bg-white/[0.02] text-sm text-neutral-500">
            لا توجد صورة مميزة
          </div>
        )}
        {canEdit && <ArticleImageEditor articleId={articleId} hasImage={Boolean(url)} />}
      </div>

      {url && attribution && (
        <figcaption className="mt-3 text-micro leading-relaxed text-neutral-500">
          {t("imageCreditPrefix")}{" "}
          {sourcePage ? (
            <a
              href={sourcePage}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="underline decoration-white/20 underline-offset-2 hover:text-neutral-300"
            >
              {attribution}
            </a>
          ) : (
            attribution
          )}
        </figcaption>
      )}
    </figure>
  );
}
