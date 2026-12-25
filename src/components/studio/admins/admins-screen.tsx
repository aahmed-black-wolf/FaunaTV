"use client";

import { useState } from "react";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { CollectionList, ListHeader } from "@/components/studio/shared/collection-list";
import { EntityRow } from "@/components/studio/shared/entity-row";
import { GlassPanel } from "@/components/studio/shared/panels";
import { useAdminUsers } from "@/hooks/studio/use-admin-users";
import type { AdminUserRow } from "@/lib/db/admin-users";
import { getRole } from "@/lib/studio/permissions";
import { AdminForm } from "./admin-form";

function StatusBadge({ active }: { active: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-nano font-bold ${
        active ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"
      }`}
    >
      {active ? "نشط" : "موقوف"}
    </span>
  );
}

export function AdminsScreen() {
  const { users, list, save, remove } = useAdminUsers();
  const [editing, setEditing] = useState<AdminUserRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminUserRow | null>(null);
  // A new key gives a fresh form, including after an account was created.
  const [formVersion, setFormVersion] = useState(0);

  const open = (row: AdminUserRow | null) => {
    setEditing(row);
    setFormVersion((version) => version + 1);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <GlassPanel>
        <ListHeader title="حسابات الإدارة" createLabel="+ حساب جديد" onCreate={() => open(null)} />
        <CollectionList
          collection={list}
          isEmpty={users.length === 0}
          emptyMessage="لا توجد حسابات إدارية بعد."
        >
          {users.map((row) => (
            <EntityRow
              key={row.id}
              title={row.full_name}
              subtitle={`${row.email} · ${getRole(row.role_id)?.nameAr ?? row.role_id}${row.user_id ? "" : " · بانتظار التسجيل"}`}
              selected={editing?.id === row.id}
              onEdit={() => open(row)}
              onDelete={() => setDeleteTarget(row)}
              badges={<StatusBadge active={row.status === "active"} />}
            />
          ))}
        </CollectionList>
      </GlassPanel>

      <AdminForm
        key={formVersion}
        admin={editing}
        onCancel={() => open(null)}
        onSave={async (values) => {
          const saved = await save.mutateAsync({ id: editing?.id ?? null, values }).then(
            () => true,
            () => false
          );
          if (saved && !editing) open(null);
          return saved;
        }}
      />

      <ConfirmDialog
        open={deleteTarget !== null}
        title="حذف الحساب الإداري"
        message={`سيتم حذف "${deleteTarget?.full_name ?? ""}" نهائيًا. هل أنت متأكد؟`}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            remove.mutate(deleteTarget.id);
            if (editing?.id === deleteTarget.id) open(null);
          }
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
