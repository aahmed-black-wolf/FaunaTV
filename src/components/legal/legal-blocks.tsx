import type { Locale } from "@/i18n/routing";
import type { LegalBlock } from "@/lib/legal/types";
import { LEGAL_EMAILS } from "@/lib/legal/entity";
import { AlertIcon, ShieldIcon } from "@/components/ui/icon";
import { RichText } from "./rich-text";

function Paragraph({ text, locale }: { text: string; locale: Locale }) {
  return (
    <p className="text-body leading-[1.95] text-neutral-300/90 md:text-base">
      <RichText text={text} locale={locale} />
    </p>
  );
}

function List({
  items,
  ordered,
  locale,
}: {
  items: string[];
  ordered?: boolean;
  locale: Locale;
}) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <ListTag
      className={`space-y-3 ps-5 text-body leading-[1.9] text-neutral-300/90 md:text-base ${
        ordered ? "list-decimal" : "list-disc"
      } marker:text-accent-gold/60`}
    >
      {items.map((item, i) => (
        <li key={i} className="ps-1.5">
          <RichText text={item} locale={locale} />
        </li>
      ))}
    </ListTag>
  );
}

function Definitions({
  items,
  locale,
}: {
  items: { term: string; text: string }[];
  locale: Locale;
}) {
  return (
    <dl className="divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-edge bg-white/[0.02]">
      {items.map((item, i) => (
        <div key={i} className="grid gap-1.5 px-5 py-4 sm:grid-cols-[minmax(0,180px)_1fr] sm:gap-6 md:px-6">
          <dt className="font-heading text-body font-bold text-accent-gold">{item.term}</dt>
          <dd className="text-body leading-[1.85] text-neutral-300/90">
            <RichText text={item.text} locale={locale} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Note({
  tone = "info",
  title,
  text,
  locale,
}: {
  tone?: "info" | "warning";
  title?: string;
  text: string;
  locale: Locale;
}) {
  const warning = tone === "warning";
  const Icon = warning ? AlertIcon : ShieldIcon;

  return (
    <aside
      className={`flex gap-4 rounded-2xl border p-5 md:p-6 ${
        warning
          ? "border-amber-400/25 bg-amber-400/[0.05]"
          : "border-accent-gold/20 bg-accent-gold/[0.04]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`mt-0.5 shrink-0 ${warning ? "text-amber-300" : "text-accent-gold"}`}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        {title && (
          <p className={`font-heading text-body font-bold ${warning ? "text-amber-200" : "text-accent-gold"}`}>
            {title}
          </p>
        )}
        <p className={`text-body leading-[1.9] text-neutral-300/90 ${title ? "mt-1.5" : ""}`}>
          <RichText text={text} locale={locale} />
        </p>
      </div>
    </aside>
  );
}

function Contact({
  email,
  label,
  note,
  locale,
}: {
  email: keyof typeof LEGAL_EMAILS;
  label: string;
  note?: string;
  locale: Locale;
}) {
  const address = LEGAL_EMAILS[email];
  return (
    <a
      href={`mailto:${address}`}
      className="group flex flex-col gap-1 rounded-2xl border border-edge bg-white/[0.02] px-5 py-4 transition-all duration-300 hover:border-accent-gold/40 hover:bg-accent-gold/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold/60 md:px-6"
    >
      <span className="text-caption font-medium text-neutral-400">{label}</span>
      <span
        dir="ltr"
        className="font-heading text-body font-bold text-accent-gold transition-colors duration-300 group-hover:text-accent-gold-bright"
      >
        {address}
      </span>
      {note && (
        <span className="mt-1 text-caption leading-relaxed text-neutral-500">
          <RichText text={note} locale={locale} />
        </span>
      )}
    </a>
  );
}

export function LegalBlocks({
  blocks,
  locale,
}: {
  blocks: LegalBlock[];
  locale: Locale;
}) {
  const groups: (LegalBlock | LegalBlock[])[] = [];
  for (const block of blocks) {
    const last = groups[groups.length - 1];
    if (block.kind === "contact" && Array.isArray(last)) {
      last.push(block);
    } else if (block.kind === "contact") {
      groups.push([block]);
    } else {
      groups.push(block);
    }
  }

  return (
    <div className="space-y-5">
      {groups.map((group, i) => {
        if (Array.isArray(group)) {
          return (
            <div key={i} className="grid gap-3 sm:grid-cols-2">
              {group.map((block, j) =>
                block.kind === "contact" ? (
                  <Contact
                    key={j}
                    email={block.email}
                    label={block.label}
                    note={block.note}
                    locale={locale}
                  />
                ) : null
              )}
            </div>
          );
        }

        switch (group.kind) {
          case "p":
            return <Paragraph key={i} text={group.text} locale={locale} />;
          case "list":
            return <List key={i} items={group.items} ordered={group.ordered} locale={locale} />;
          case "definitions":
            return <Definitions key={i} items={group.items} locale={locale} />;
          case "note":
            return (
              <Note key={i} tone={group.tone} title={group.title} text={group.text} locale={locale} />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
