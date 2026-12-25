"use client";

import { useActiveSection } from "@/hooks/common/use-active-section";
import { ChevronIcon } from "@/components/ui/icon";
import type { StoryLink } from "@/lib/legends/story";

/** Beside the text it stays open and follows the reader; on phones it folds into one line. */
export function StoryContents({ links, label }: { links: StoryLink[]; label: string }) {
  const activeId = useActiveSection(links.map((link) => link.id));

  return (
    <>
      <details className="group/contents mt-4 rounded-2xl bg-white/[0.06] lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-4 text-body font-bold text-white [&::-webkit-details-marker]:hidden">
          {label}
          <ChevronIcon
            direction="right"
            className="h-4 w-4 rotate-90 transition-transform duration-200 group-open/contents:-rotate-90"
          />
        </summary>
        <ContentsList links={links} activeId={activeId} className="px-2 pb-2" />
      </details>
      <nav aria-label={label} className="mt-6 hidden max-h-[calc(100svh-12rem)] overflow-y-auto lg:block">
        <ContentsList links={links} activeId={activeId} />
      </nav>
    </>
  );
}

function ContentsList({
  links,
  activeId,
  className = "",
}: {
  links: StoryLink[];
  activeId: string | null;
  className?: string;
}) {
  return (
    <ol className={className}>
      {links.map(({ id, title }) => {
        const isActive = id === activeId;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={isActive ? "location" : undefined}
              className={`block border-s-2 py-2.5 ps-4 text-body leading-snug transition-colors duration-200 hover:text-white ${
                isActive
                  ? "border-accent-gold font-bold text-white"
                  : "border-white/15 text-neutral-400"
              }`}
            >
              <bdi>{title}</bdi>
            </a>
          </li>
        );
      })}
    </ol>
  );
}
