"use client";

import { useRef, useState } from "react";
import { CheckIcon } from "@/components/ui/icon";
import { Field, TextInput } from "@/components/studio/shared/field";
import { LocalizationBadge } from "@/components/studio/shared/localization-badge";
import { LocalizationProgressBar } from "@/components/studio/shared/localization-progress";
import { useWorlds } from "@/hooks/studio/use-collections";
import { WORLD_LOCALIZED_FIELDS } from "@/lib/schemas/studio/world";
import { getLocalizationStatus, localizedPairs } from "@/lib/studio/localization-status";
import type { WorldRow } from "@/types/database";
import { WorldForm } from "./world-form";

const PANEL_CLASS =
  "absolute z-20 mt-1 w-full rounded-xl border border-edge-strong bg-background/95 shadow-2xl";

const worldPairs = (world: WorldRow) => localizedPairs(world, WORLD_LOCALIZED_FIELDS);

type Panel = { kind: "closed" } | { kind: "list" } | { kind: "form"; world: WorldRow | null };

export function WorldMultiSelect({
  value,
  onChange,
}: {
  value: string[];
  onChange: (worldIds: string[]) => void;
}) {
  const worlds = useWorlds();
  const container = useRef<HTMLDivElement>(null);
  const [panel, setPanel] = useState<Panel>({ kind: "closed" });
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const matches = worlds.rows.filter((world) => world.name.toLowerCase().includes(search));
  const hasExactMatch = matches.some((world) => world.name.toLowerCase() === search);
  const selected = worlds.rows.filter((world) => value.includes(world.id));

  const toggle = (worldId: string) =>
    onChange(value.includes(worldId) ? value.filter((id) => id !== worldId) : [...value, worldId]);

  return (
    <div
      ref={container}
      tabIndex={-1}
      onBlur={(event) => {
        // Opening the file picker blurs with no target. That must not close the world form.
        const next = event.relatedTarget as Node | null;
        if (next === null && panel.kind === "form") return;
        if (container.current?.contains(next)) return;
        setPanel({ kind: "closed" });
        setQuery("");
      }}
      className="relative"
    >
      {selected.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-2">
          {selected.map((world) => (
            <span
              key={world.id}
              className="flex items-center gap-1.5 rounded-full border border-accent-gold/30 bg-accent-gold/10 py-1 ps-3 pe-1.5 text-xs font-semibold text-accent-gold"
            >
              {world.name}
              <button
                type="button"
                aria-label={`إزالة ${world.name}`}
                onClick={() => toggle(world.id)}
                className="flex h-4 w-4 items-center justify-center rounded-full text-accent-gold/80 transition-colors duration-200 hover:bg-accent-gold/20 hover:text-accent-gold"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      <Field label="العوالم (اختياري)">
        <TextInput
          value={query}
          onFocus={() => setPanel({ kind: "list" })}
          onChange={(event) => {
            setQuery(event.target.value);
            setPanel({ kind: "list" });
          }}
          // Enter here would submit the legend form around this search box.
          onKeyDown={(event) => event.key === "Enter" && event.preventDefault()}
          placeholder="ابحث عن عالم أو أنشئ عالمًا جديدًا..."
        />
      </Field>

      {panel.kind === "list" && (
        <div className={`${PANEL_CLASS} overflow-hidden`}>
          {worlds.rows.length > 0 && (
            <LocalizationProgressBar pairsPerRow={worlds.rows.map(worldPairs)} className="m-1.5" />
          )}
          <div className="max-h-56 overflow-y-auto p-1.5">
            {matches.map((world) => (
              <WorldOption
                key={world.id}
                world={world}
                checked={value.includes(world.id)}
                onToggle={() => toggle(world.id)}
                onEdit={() => setPanel({ kind: "form", world })}
              />
            ))}
            {matches.length === 0 && !search && (
              <p className="px-3 py-2 text-xs text-neutral-500">لا توجد عوالم بعد.</p>
            )}
          </div>
          {search && !hasExactMatch && (
            <button
              type="button"
              onClick={() => setPanel({ kind: "form", world: null })}
              className="block w-full border-t border-edge px-3 py-2.5 text-start text-sm font-semibold text-accent-gold transition-colors duration-200 hover:bg-accent-gold/10"
            >
              + إنشاء عالم جديد باسم «{query.trim()}»
            </button>
          )}
        </div>
      )}

      {panel.kind === "form" && (
        <div className={`${PANEL_CLASS} p-4`}>
          <WorldForm
            key={panel.world?.id ?? "new"}
            world={panel.world}
            initialName={query.trim()}
            worlds={worlds}
            onCancel={() => setPanel({ kind: "list" })}
            onSaved={(worldId) => {
              if (!panel.world) {
                onChange([...value, worldId]);
                setQuery("");
              }
              setPanel({ kind: "list" });
            }}
          />
        </div>
      )}
    </div>
  );
}

function WorldOption({
  world,
  checked,
  onToggle,
  onEdit,
}: {
  world: WorldRow;
  checked: boolean;
  onToggle: () => void;
  onEdit: () => void;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors duration-200 hover:bg-white/5">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={onToggle}
        className="flex min-w-0 flex-1 items-center gap-2 text-start"
      >
        <span
          aria-hidden="true"
          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
            checked ? "border-accent-gold bg-accent-gold text-background" : "border-white/25"
          }`}
        >
          {checked && <CheckIcon className="h-2.5 w-2.5" />}
        </span>
        <span
          className={`truncate ${checked ? "font-bold text-accent-gold" : "text-neutral-200"}`}
        >
          {world.name}
        </span>
      </button>
      <LocalizationBadge status={getLocalizationStatus(worldPairs(world))} />
      <button
        type="button"
        aria-label={`تعديل «${world.name}»`}
        title={`تعديل «${world.name}»`}
        onClick={onEdit}
        className="shrink-0 rounded px-1.5 py-0.5 text-xs text-neutral-400 transition-colors duration-200 hover:text-accent-gold"
      >
        ✎
      </button>
    </div>
  );
}
