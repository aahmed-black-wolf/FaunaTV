import { z } from "zod";
import type { AdminUserInput, AdminUserRow } from "@/lib/db/admin-users";
import {
  getRole,
  PERMISSIONS,
  ROLE_IDS,
  type Permission,
  type RoleId,
} from "@/lib/studio/permissions";
import { resolvePermissions } from "@/lib/studio/resolve-permissions";
import { requiredText } from "./common";

export const adminUserSchema = z.object({
  fullName: requiredText,
  email: z.string().trim().pipe(z.email("اكتب بريدًا إلكترونيًا صحيحًا.")),
  roleId: z.enum(ROLE_IDS),
  customize: z.boolean(),
  permissions: z.array(z.enum(PERMISSIONS)),
  active: z.boolean(),
});

export type AdminUserValues = z.infer<typeof adminUserSchema>;

export const defaultPermissions = (roleId: RoleId): Permission[] => getRole(roleId)?.defaults ?? [];

export const EMPTY_ADMIN_USER: AdminUserValues = {
  fullName: "",
  email: "",
  roleId: "viewer",
  customize: false,
  permissions: defaultPermissions("viewer"),
  active: true,
};

export const adminUserToValues = (row: AdminUserRow): AdminUserValues => ({
  fullName: row.full_name,
  email: row.email,
  roleId: row.role_id as RoleId,
  customize: row.custom_permissions !== null,
  permissions: resolvePermissions(row),
  active: row.status === "active",
});

export const valuesToAdminUser = (values: AdminUserValues): AdminUserInput => ({
  full_name: values.fullName.trim(),
  email: values.email.trim().toLowerCase(),
  role_id: values.roleId,
  custom_permissions: values.customize ? values.permissions : null,
  status: values.active ? "active" : "suspended",
});
