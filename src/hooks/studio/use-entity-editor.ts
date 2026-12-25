"use client";

import { useEffect, useMemo, useState } from "react";
import {
  useForm,
  useWatch,
  type DefaultValues,
  type FieldValues,
  type Path,
  type PathValue,
  type Resolver,
} from "react-hook-form";
import type { TextEntry } from "@/lib/studio/translation";
import type { AdminCollection } from "@/hooks/studio/use-admin-collection";
import { useAiTranslation } from "@/hooks/studio/use-ai-translation";
import { useUnsavedWarning } from "@/hooks/studio/use-unsaved-warning";

type EditorOptions<Row extends { id: string }, Insert, Values extends FieldValues> = {
  collection: AdminCollection<Row, Insert>;
  resolver: Resolver<Values>;
  /** Must keep the same identity between renders unless its content changes. */
  emptyValues: Values;
  localizedFields: readonly string[];
  toValues: (row: Row) => Values;
  toInsert: (values: Values, displayOrder: number) => Insert;
  /** Writes that belong to the same save but live in another table. */
  afterSave?: (id: string, values: Values) => Promise<boolean>;
};

/** The create/edit/delete/translate flow that every content page in the studio shares. */
export function useEntityEditor<Row extends { id: string }, Insert, Values extends FieldValues>({
  collection,
  resolver,
  emptyValues,
  localizedFields,
  toValues,
  toInsert,
  afterSave,
}: EditorOptions<Row, Insert, Values>) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Row | null>(null);
  const translation = useAiTranslation();

  const form = useForm<Values>({ resolver, defaultValues: emptyValues as DefaultValues<Values> });
  const values = useWatch({ control: form.control }) as Values;
  const { isDirty, isSubmitting } = form.formState;
  const { reset } = form;
  useUnsavedWarning(isDirty);

  // The defaults can arrive late (the newest legend loads after the form). Typed fields stay.
  useEffect(() => {
    if (editingId === null) reset(emptyValues, { keepDirtyValues: true });
  }, [emptyValues, editingId, reset]);

  const nextDisplayOrder = useMemo(() => {
    const editing = collection.rows.find((row) => row.id === editingId);
    return editing
      ? ((editing as { display_order?: number }).display_order ?? 0)
      : collection.rows.length;
  }, [collection.rows, editingId]);

  const startCreate = () => {
    setEditingId(null);
    reset(emptyValues);
  };

  const startEdit = (row: Row) => {
    setEditingId(row.id);
    reset(toValues(row));
  };

  const save = form.handleSubmit(async (submitted) => {
    const insert = toInsert(submitted, nextDisplayOrder);
    const id = editingId
      ? (await collection.update(editingId, insert)) && editingId
      : (await collection.create(insert))?.id;
    if (!id) return;

    if (afterSave && !(await afterSave(id, submitted))) {
      // The row exists now, so the next save must update it instead of creating a second one.
      setEditingId(id);
      return;
    }
    if (editingId) reset(submitted);
    else startCreate();
  });

  const setField = (name: string, value: unknown) =>
    form.setValue(name as Path<Values>, value as PathValue<Values, Path<Values>>, {
      shouldDirty: true,
      shouldValidate: form.formState.isSubmitted,
    });

  /** Fills the `_en` fields from the Arabic ones. Resolves to the translated `pairs`. */
  const translate = async (pairs: TextEntry[] = []): Promise<Record<string, string>> => {
    const texts = localizedFields
      .map((key) => ({ key, value: String(form.getValues(key as Path<Values>) ?? "") }))
      .filter((entry) => entry.value.trim());
    if (texts.length === 0 && pairs.length === 0) return {};

    const result = await translation.mutateAsync({ texts, pairs }).catch(() => null);
    if (!result) return {};
    for (const [key, value] of Object.entries(result.texts)) {
      if (localizedFields.includes(key)) setField(`${key}_en`, value);
    }
    return result.pairs;
  };

  return {
    form,
    values,
    setField,
    editingId,
    isDirty,
    isSaving: isSubmitting,
    isTranslating: translation.isPending,
    displayOrder: nextDisplayOrder,
    startCreate,
    startEdit,
    save,
    translate,
    deletion: {
      target: deleteTarget,
      ask: setDeleteTarget,
      cancel: () => setDeleteTarget(null),
      confirm: () => {
        if (!deleteTarget) return;
        void collection.remove(deleteTarget.id);
        if (editingId === deleteTarget.id) startCreate();
        setDeleteTarget(null);
      },
    },
  };
}

export type EntityEditor<Row extends { id: string }, Insert, Values extends FieldValues> = ReturnType<
  typeof useEntityEditor<Row, Insert, Values>
>;
