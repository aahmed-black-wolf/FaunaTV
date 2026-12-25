import { useTranslations } from "next-intl";
import type { Post } from "@/lib/db/articles";

const LABEL = "text-micro font-bold uppercase tracking-wide text-neutral-500";

export function EventFacts({ post }: { post: Post }) {
  const t = useTranslations("knowledge");
  const hasTimeline = post.event_timeline?.length > 0;
  if (!post.event_location && !hasTimeline) return null;

  return (
    <dl className="mt-6 flex flex-wrap gap-6 rounded-2xl border border-edge-hairline bg-white/[0.02] p-5 text-sm">
      {post.event_location && (
        <div>
          <dt className={LABEL}>{t("eventLocationLabel")}</dt>
          <dd className="mt-1 text-neutral-200">{post.event_location}</dd>
        </div>
      )}
      {hasTimeline && (
        <div className="w-full sm:w-auto">
          <dt className={LABEL}>{t("eventTimelineHeading")}</dt>
          <dd className="mt-2 space-y-1.5">
            {post.event_timeline.map((entry, index) => (
              <div key={index} className="flex gap-2 text-neutral-200">
                <span className="font-semibold text-accent-gold">{entry.period ?? entry.date}</span>
                <span>{entry.label}</span>
              </div>
            ))}
          </dd>
        </div>
      )}
    </dl>
  );
}
