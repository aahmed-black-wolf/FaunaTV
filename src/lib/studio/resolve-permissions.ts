import { getRole, type Permission } from "./permissions";

export type AdminUserPermissions = {
  role_id: string;
  custom_permissions: Permission[] | null;
};

/** A custom list replaces the role defaults, even when it is empty. */
export function resolvePermissions(admin: AdminUserPermissions): Permission[] {
  return admin.custom_permissions ?? getRole(admin.role_id)?.defaults ?? [];
}
