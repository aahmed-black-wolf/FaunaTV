"use client";

import { Button, LinkButton } from "@/components/ui/button";

export function EmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: { label: string; href?: string; onClick?: () => void };
}) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col items-center px-6 py-28 text-center">
      <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-edge bg-white/[0.03]">
        <span className="h-5 w-5 rounded-full bg-accent-gold/30" />
      </div>
      <p className="text-lg font-semibold text-white">{title}</p>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-neutral-400">{message}</p>
      {action &&
        (action.href ? (
          <LinkButton href={action.href} variant="ghost" size="sm" className="mt-8">
            {action.label}
          </LinkButton>
        ) : (
          <Button variant="ghost" size="sm" className="mt-8" onClick={action.onClick}>
            {action.label}
          </Button>
        ))}
    </div>
  );
}
