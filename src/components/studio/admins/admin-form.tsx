"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
import { EditorPanel } from "@/components/studio/shared/editor-panel";
import { ToggleSwitch } from "@/components/studio/shared/field";
import { SelectField, TextField } from "@/components/studio/shared/form-field";
import { useUnsavedWarning } from "@/hooks/studio/use-unsaved-warning";
import type { AdminUserInput, AdminUserRow } from "@/lib/db/admin-users";
import {
  adminUserSchema,
  adminUserToValues,
  defaultPermissions,
  EMPTY_ADMIN_USER,
  valuesToAdminUser,
  type AdminUserValues,
} from "@/lib/schemas/studio/admin-user";
import { PERMISSION_LABELS, PERMISSIONS, ROLES, type RoleId } from "@/lib/studio/permissions";

export function AdminForm({
  admin,
  onCancel,
  onSave,
}: {
  admin: AdminUserRow | null;
  onCancel: () => void;
  onSave: (values: AdminUserInput) => Promise<boolean>;
}) {
  const form = useForm<AdminUserValues>({
    resolver: zodResolver(adminUserSchema),
    defaultValues: admin ? adminUserToValues(admin) : EMPTY_ADMIN_USER,
  });
  const values = useWatch({ control: form.control }) as AdminUserValues;
  const { isDirty, isSubmitting } = form.formState;
  useUnsavedWarning(isDirty);

  const applyRoleDefaults = (roleId: RoleId) =>
    form.setValue("permissions", defaultPermissions(roleId), { shouldDirty: true });

  const editor = {
    editingId: admin?.id ?? null,
    isDirty,
    isSaving: isSubmitting,
    startCreate: onCancel,
    save: form.handleSubmit(async (submitted) => {
      if (await onSave(valuesToAdminUser(submitted))) form.reset(submitted);
    }),
  };

  return (
    <EditorPanel
      title={admin ? "تعديل الحساب" : "إنشاء حساب إداري جديد"}
      submitLabel="إنشاء الحساب"
      editor={editor}
    >
      <div className="grid gap-2 sm:grid-cols-2">
        <TextField form={form} name="fullName" label="الاسم الكامل" />
        <TextField form={form} name="email" label="البريد الإلكتروني" type="email" dir="ltr" />
      </div>
      <SelectField
        form={form}
        name="roleId"
        label="الدور"
        onChange={(event) => {
          if (!values.customize) applyRoleDefaults(event.target.value as RoleId);
        }}
      >
        {ROLES.map((role) => (
          <option key={role.id} value={role.id}>
            {`${role.nameAr} (${role.nameEn})`}
          </option>
        ))}
      </SelectField>
      <ToggleSwitch
        label="نشط"
        checked={values.active}
        onChange={(active) => form.setValue("active", active, { shouldDirty: true })}
      />
      <ToggleSwitch
        label="تخصيص الصلاحيات يدويًا (بدلًا من افتراضيات الدور)"
        checked={values.customize}
        onChange={(customize) => {
          form.setValue("customize", customize, { shouldDirty: true });
          if (!customize) applyRoleDefaults(values.roleId);
        }}
      />
      <div
        className={`grid gap-2 rounded-2xl border border-edge bg-black/20 p-4 sm:grid-cols-2 ${
          values.customize ? "" : "opacity-50"
        }`}
      >
        {PERMISSIONS.map((permission) => (
          <label key={permission} className="flex items-center gap-2 text-xs text-neutral-300">
            <input
              type="checkbox"
              disabled={!values.customize}
              checked={values.permissions.includes(permission)}
              onChange={(event) =>
                form.setValue(
                  "permissions",
                  event.target.checked
                    ? [...values.permissions, permission]
                    : values.permissions.filter((held) => held !== permission),
                  { shouldDirty: true }
                )
              }
              className="h-4 w-4 rounded border-edge-strong bg-black/50 accent-accent-gold"
            />
            {PERMISSION_LABELS[permission].ar}
          </label>
        ))}
      </div>
    </EditorPanel>
  );
}
