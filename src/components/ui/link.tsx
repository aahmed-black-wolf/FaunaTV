"use client";

import NextLink, { type LinkProps } from "next/link";
import type { AnchorHTMLAttributes, ReactNode, Ref } from "react";
import { useLocale } from "next-intl";
import { localizeHref } from "@/i18n/href";

export type AppLinkProps = Omit<LinkProps, "href"> &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    children?: ReactNode;
    ref?: Ref<HTMLAnchorElement>;
  };

export function Link({ href, prefetch = false, ...props }: AppLinkProps) {
  const locale = useLocale();
  return <NextLink href={localizeHref(href, locale)} prefetch={prefetch} {...props} />;
}
