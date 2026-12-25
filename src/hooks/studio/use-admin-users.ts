"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { deleteAdminUser, fetchAdminUsers, saveAdminUser, type AdminUserInput } from "@/lib/db/admin-users";
import { studioKeys } from "@/lib/studio/query-keys";
import { showToast } from "@/state/ui/toast-state";

function savedMessage(isNew: boolean, linked: boolean): string {
  if (!isNew) return "تم تحديث الحساب.";
  return linked
    ? "تم إنشاء الحساب الإداري وربطه — يمكنه الدخول الآن بصلاحياته."
    : "تم إنشاء الحساب الإداري — لا يوجد تسجيل بهذا البريد بعد، وسيُربط تلقائيًا فور تسجيله.";
}

export function useAdminUsers() {
  const queryClient = useQueryClient();
  const queryKey = studioKeys.adminUsers;
  const query = useQuery({ queryKey, queryFn: fetchAdminUsers });
  const refresh = () => queryClient.invalidateQueries({ queryKey });

  const save = useMutation({
    mutationFn: ({ id, values }: { id: string | null; values: AdminUserInput }) =>
      saveAdminUser(id, values),
    onSuccess: (linked, { id }) => showToast("success", savedMessage(id === null, linked)),
    onError: (error) => showToast("error", `تعذر الحفظ: ${error.message}`),
    onSettled: refresh,
  });

  const remove = useMutation({
    mutationFn: deleteAdminUser,
    onSuccess: () => showToast("success", "تم حذف الحساب."),
    onError: (error) => showToast("error", `تعذر الحذف: ${error.message}`),
    onSettled: refresh,
  });

  return {
    users: query.data ?? [],
    list: {
      loading: query.isPending,
      loadError: query.error?.message ?? null,
      load: () => void query.refetch(),
    },
    save,
    remove,
  };
}
