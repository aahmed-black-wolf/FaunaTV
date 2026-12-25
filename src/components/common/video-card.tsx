"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/components/ui/link";
import { Badge } from "@/components/ui/badge";
import { PlayIcon } from "@/components/ui/icon";
import { MediaCardBody } from "./media-card-body";

type VideoCardBase = {
  title: string;
  subtitle?: string;
  image?: string | null;
  duration?: string | null;
  isActive?: boolean;
};

type LinkVideoCard = VideoCardBase & { href: string; onSelect?: never };
type ButtonVideoCard = VideoCardBase & { href?: never; onSelect: () => void };

const FRAME =
  "group block w-[264px] shrink-0 rounded-2xl text-start outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-4 focus-visible:ring-offset-background sm:w-[320px]";

function CardBody({ title, subtitle, image, duration, isActive }: VideoCardBase) {
  const t = useTranslations();
  return (
    <MediaCardBody
      title={title}
      subtitle={subtitle}
      image={image}
      isActive={isActive}
      isVideo
      sizes="(min-width: 640px) 320px, 264px"
      overlay={
        <>
          {isActive ? (
            <span className="absolute top-2.5 end-2.5">
              <Badge tone="solid">{t("videoCard.liveNow")}</Badge>
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="absolute start-2.5 bottom-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white transition-colors duration-300 group-hover:bg-accent-gold group-hover:text-black"
            >
              <PlayIcon className="h-4 w-4 translate-x-px" />
            </span>
          )}
          {duration && (
            <span
              dir="ltr"
              className="absolute end-2.5 bottom-2.5 rounded-md bg-black/80 px-2 py-0.5 text-micro font-semibold text-white tabular-nums"
            >
              {duration}
            </span>
          )}
        </>
      }
    />
  );
}

export function VideoCard(props: LinkVideoCard | ButtonVideoCard) {
  if (props.href) {
    return (
      <Link href={props.href} data-card className={FRAME}>
        <CardBody {...props} />
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={props.onSelect}
      aria-current={props.isActive ? "true" : undefined}
      data-card
      className={FRAME}
    >
      <CardBody {...props} />
    </button>
  );
}
