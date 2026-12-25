export const PERMISSIONS = [
  "can_upload_legends",
  "can_edit_legends",
  "can_delete_legends",
  "can_manage_worlds",
  "can_manage_localization",
  "can_upload_videos",
  "can_edit_stories",
  "can_edit_timelines",
  "can_view_analytics",
  "can_manage_users",
  "can_manage_permissions",
  "can_access_settings",
  "can_access_security_dashboard",
  "can_access_database_dashboard",
  "can_export_analytics",
  "can_import_data",
  "can_publish_content",
  "can_archive_content",
  "can_manage_payments",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

/** Any one of these opens the content editor. */
export const CONTENT_PERMISSIONS: readonly Permission[] = [
  "can_upload_legends",
  "can_edit_legends",
  "can_delete_legends",
  "can_manage_worlds",
  "can_upload_videos",
  "can_edit_stories",
  "can_edit_timelines",
  "can_manage_localization",
];

export const PERMISSION_LABELS: Record<Permission, { ar: string; en: string }> = {
  can_upload_legends: { ar: "رفع أساطير جديدة", en: "Upload legends" },
  can_edit_legends: { ar: "تعديل الأساطير", en: "Edit legends" },
  can_delete_legends: { ar: "حذف الأساطير", en: "Delete legends" },
  can_manage_worlds: { ar: "إدارة العوالم", en: "Manage worlds" },
  can_manage_localization: { ar: "إدارة الترجمة", en: "Manage localization" },
  can_upload_videos: { ar: "رفع الفيديوهات", en: "Upload videos" },
  can_edit_stories: { ar: "تعديل الفصول الروائية", en: "Edit stories" },
  can_edit_timelines: { ar: "تعديل الخط الزمني", en: "Edit timelines" },
  can_view_analytics: { ar: "عرض التحليلات", en: "View analytics" },
  can_manage_users: { ar: "إدارة المستخدمين", en: "Manage users" },
  can_manage_permissions: { ar: "إدارة الصلاحيات", en: "Manage permissions" },
  can_access_settings: { ar: "الوصول إلى الإعدادات", en: "Access settings" },
  can_access_security_dashboard: { ar: "لوحة الأمان", en: "Security dashboard" },
  can_access_database_dashboard: { ar: "لوحة قاعدة البيانات", en: "Database dashboard" },
  can_export_analytics: { ar: "تصدير التحليلات", en: "Export analytics" },
  can_import_data: { ar: "استيراد البيانات", en: "Import data" },
  can_publish_content: { ar: "نشر المحتوى", en: "Publish content" },
  can_archive_content: { ar: "أرشفة المحتوى", en: "Archive content" },
  can_manage_payments: { ar: "إدارة المدفوعات والاشتراكات", en: "Manage payments & subscriptions" },
};

export const ROLE_IDS = [
  "super_admin",
  "admin",
  "editor",
  "translator",
  "moderator",
  "analyst",
  "content_manager",
  "viewer",
] as const;

export type RoleId = (typeof ROLE_IDS)[number];

export type RoleDefinition = {
  id: RoleId;
  nameAr: string;
  nameEn: string;
  defaults: Permission[];
};

const ALL_PERMISSIONS = [...PERMISSIONS];

export const ROLES: RoleDefinition[] = [
  { id: "super_admin", nameAr: "مشرف عام", nameEn: "Super Admin", defaults: ALL_PERMISSIONS },
  {
    id: "admin",
    nameAr: "مدير",
    nameEn: "Admin",
    defaults: ALL_PERMISSIONS.filter(
      (p) => p !== "can_manage_permissions" && p !== "can_access_security_dashboard"
    ),
  },
  {
    id: "editor",
    nameAr: "محرر",
    nameEn: "Editor",
    defaults: [
      "can_upload_legends",
      "can_edit_legends",
      "can_upload_videos",
      "can_edit_stories",
      "can_edit_timelines",
      "can_publish_content",
      "can_archive_content",
      "can_view_analytics",
    ],
  },
  {
    id: "translator",
    nameAr: "مترجم",
    nameEn: "Translator",
    defaults: ["can_manage_localization", "can_view_analytics"],
  },
  {
    id: "moderator",
    nameAr: "مشرف محتوى",
    nameEn: "Moderator",
    defaults: ["can_edit_legends", "can_edit_stories", "can_edit_timelines", "can_archive_content", "can_view_analytics"],
  },
  {
    id: "analyst",
    nameAr: "محلل",
    nameEn: "Analyst",
    defaults: ["can_view_analytics", "can_export_analytics", "can_access_database_dashboard"],
  },
  {
    id: "content_manager",
    nameAr: "مدير محتوى",
    nameEn: "Content Manager",
    defaults: [
      "can_upload_legends",
      "can_edit_legends",
      "can_manage_worlds",
      "can_upload_videos",
      "can_edit_stories",
      "can_edit_timelines",
      "can_publish_content",
      "can_archive_content",
      "can_view_analytics",
      "can_import_data",
    ],
  },
  { id: "viewer", nameAr: "مشاهد", nameEn: "Viewer", defaults: ["can_view_analytics"] },
];

export function getRole(roleId: string): RoleDefinition | undefined {
  return ROLES.find((r) => r.id === roleId);
}
