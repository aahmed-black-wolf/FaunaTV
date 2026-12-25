"use client";

import { useTranslations } from "next-intl";
import { CardArtwork } from "./card-artwork";
import { Link } from "@/components/ui/link";
import { Badge } from "@/components/ui/badge";
import { PlayIcon } from "@/components/ui/icon";

type VideoCardBase = {
  title: string;
  subtitle?: string;
  badge?: string;
  image?: string | null;
  duration?: string | null;
  isActive?: boolean;
  size?: "md" | "lg";
};

type LinkVideoCard = VideoCardBase & { href: string; onSelect?: never };
type ButtonVideoCard = VideoCardBase & { href?: never; onSelect: () => void };

const FRAME: Record<"md" | "lg", { box: string; sizes: string }> = {
  md: { box: "w-[280px] sm:w-[320px]", sizes: "(min-width: 640px) 320px, 280px" },
  lg: { box: "w-[312px] sm:w-[376px]", sizes: "(min-width: 640px) 376px, 312px" },
};

const BASE_GRADIENT =
  "bg-[linear-gradient(to_top,var(--background)_0%,rgba(13,13,13,0.88)_18%,rgba(13,13,13,0.5)_40%,rgba(13,13,13,0.16)_62%,transparent_82%)]";
const HOVER_GRADIENT =
  "bg-[linear-gradient(to_top,rgba(13,13,13,0.96)_0%,rgba(13,13,13,0.6)_44%,transparent_84%)]";

function CardBody({ title, subtitle, badge, image, duration, isActive }: VideoCardBase) {
  const t = useTranslations();
  return (
    <article
      style={{ aspectRatio: "16 / 9" }}
      className={`relative overflow-hidden rounded-[20px] bg-[#0c0c0f] shadow-[0_24px_50px_-26px_rgba(0,0,0,0.9)] group-hover:shadow-[0_44px_80px_-30px_rgba(0,0,0,0.95),0_0_50px_-24px_rgb(var(--accent-gold-rgb)/0.4)] ${
        isActive ? "ring-1 ring-accent-gold/70" : ""
      }`}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
        aria-hidden="true"
      />

      <CardArtwork
        src={image}
        alt={title}
        fill
        sizes="(min-width: 640px) 376px, 312px"
        loading="lazy"
        className="object-cover transition-transform duration-700 ease-[var(--ease-cine)] group-hover:scale-[1.045]"
      />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-black/18 via-transparent to-transparent" />
        <div className={`absolute inset-0 ${BASE_GRADIENT}`} />
        <div
          className={`absolute inset-0 ${HOVER_GRADIENT} opacity-0 transition-opacity duration-700 ease-[var(--ease-cine)] group-hover:opacity-100`}
        />
      </div>

      {!isActive && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 ease-[var(--ease-cine)] scale-90 group-hover:scale-100 group-hover:opacity-100">
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f6e3b8] via-[#d9b778] to-[#b48b4f] text-[#120e07] shadow-[0_14px_40px_-10px_rgb(var(--accent-gold-rgb)/0.8)] transition-transform duration-500 ease-[var(--ease-cine)] group-hover:scale-110">
            <PlayIcon className="h-5 w-5 translate-x-[1px]" />
          </span>
        </div>
      )}

      {duration && (
        <span
          dir="ltr"
          className="absolute bottom-3 start-3 rounded-full border border-edge bg-[#0b0b0e]/85 px-2.5 py-1 font-mono text-nano font-semibold text-white/90"
        >
          {duration}
        </span>
      )}

      {isActive && (
        <span className="absolute top-3 end-3">
          <Badge tone="solid">{t("videoCard.liveNow")}</Badge>
        </span>
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
        <div className="transition-transform duration-700 ease-[var(--ease-cine)] group-hover:-translate-y-1">
          {badge && (
            <span className="mb-2.5 inline-flex items-center rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-nano font-bold tracking-[0.14em] text-accent-gold-bright">
              {badge}
            </span>
          )}
          <h3 className="line-clamp-2 font-heading text-h4 leading-heading font-black tracking-[-0.01em] text-white [text-shadow:0_2px_20px_rgba(0,0,0,0.95)]">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-1.5 truncate text-micro leading-[19px] tracking-[0.01em] text-neutral-400/95 italic">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div aria-hidden="true" className="luxe-edge pointer-events-none absolute inset-0 z-10" />
      <div
        aria-hidden="true"
        className="luxe-frame pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />
    </article>
  );
}

export function VideoCard(props: LinkVideoCard | ButtonVideoCard) {
  const size = props.size ?? "lg";
  const frame = FRAME[size];

  if (props.href) {
    return (
      <Link
        href={props.href}
        data-card
        className={`group relative block shrink-0 rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${frame.box}`}
      >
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
      className={`group relative block shrink-0 rounded-[20px] text-start outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/70 focus-visible:ring-offset-4 focus-visible:ring-offset-background ${frame.box}`}
    >
      <CardBody {...props} />
    </button>
  );
}
