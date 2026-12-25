import type { Permission } from "./permissions";

export type StudioSection = {
  href: string;
  label: string;
  /** Holding any one of these opens the section. */
  requires: readonly Permission[];
};

export const STUDIO_HOME = "/studio";
export const STUDIO_ACCESS_DENIED = "/studio/access-denied";

/** The order here is the order in the navigation. */
export const STUDIO_SECTIONS = {
  overview: { href: STUDIO_HOME, label: "مركز القيادة", requires: ["can_view_analytics"] },
  legends: {
    href: "/studio/legends",
    label: "إدارة الأساطير",
    requires: [
      "can_upload_legends",
      "can_edit_legends",
      "can_delete_legends",
      "can_manage_worlds",
      "can_manage_localization",
    ],
  },
  videos: {
    href: "/studio/videos",
    label: "مكتبة الفيديوهات",
    requires: ["can_upload_videos", "can_manage_localization"],
  },
  chapters: {
    href: "/studio/chapters",
    label: "الفصول الروائية",
    requires: ["can_edit_stories", "can_manage_localization"],
  },
  timeline: {
    href: "/studio/timeline",
    label: "الخط الزمني",
    requires: ["can_edit_timelines", "can_manage_localization"],
  },
  analytics: {
    href: "/studio/analytics",
    label: "ذكاء المحتوى",
    requires: ["can_view_analytics"],
  },
  security: {
    href: "/studio/security",
    label: "النظام والأمان",
    requires: ["can_access_security_dashboard"],
  },
  database: {
    href: "/studio/database",
    label: "قاعدة البيانات",
    requires: ["can_access_database_dashboard"],
  },
  admins: {
    href: "/studio/admins",
    label: "صلاحيات الإدارة",
    requires: ["can_manage_permissions"],
  },
} as const satisfies Record<string, StudioSection>;

export type StudioSectionId = keyof typeof STUDIO_SECTIONS;

export function canOpen(section: StudioSection, held: readonly Permission[]): boolean {
  return section.requires.some((permission) => held.includes(permission));
}

export function openSections(held: readonly Permission[]): StudioSection[] {
  return Object.values(STUDIO_SECTIONS).filter((section) => canOpen(section, held));
}
