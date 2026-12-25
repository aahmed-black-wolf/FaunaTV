"use client";

import type { ComponentProps, ReactNode } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { Field, FieldEn, SelectInput, TextArea, TextInput } from "./field";

type Bound<Values extends FieldValues> = {
  form: UseFormReturn<Values>;
  name: Path<Values>;
  label: string;
  /** Marks the English counterpart of an Arabic field: English badge, left-to-right. */
  english?: boolean;
  /** Extra content under the input. */
  note?: ReactNode;
};

type InputProps<Values extends FieldValues, Tag extends "input" | "textarea" | "select"> =
  Bound<Values> & Omit<ComponentProps<Tag>, "form" | "name" | "ref">;

function useBound<Values extends FieldValues>(form: UseFormReturn<Values>, name: Path<Values>) {
  const error = form.getFieldState(name, form.formState).error?.message;
  return { error, invalid: Boolean(error) };
}

export function TextField<Values extends FieldValues>({
  form,
  name,
  label,
  english,
  note,
  onBlur,
  ...props
}: InputProps<Values, "input">) {
  const { error, invalid } = useBound(form, name);
  const Wrapper = english ? FieldEn : Field;
  return (
    <Wrapper label={label} error={error}>
      <TextInput
        dir={english ? "ltr" : undefined}
        aria-invalid={invalid}
        {...props}
        {...form.register(name, { onBlur })}
      />
      {note}
    </Wrapper>
  );
}

export function TextAreaField<Values extends FieldValues>({
  form,
  name,
  label,
  english,
  note,
  ...props
}: InputProps<Values, "textarea">) {
  const { error, invalid } = useBound(form, name);
  const Wrapper = english ? FieldEn : Field;
  return (
    <Wrapper label={label} error={error}>
      <TextArea
        dir={english ? "ltr" : undefined}
        aria-invalid={invalid}
        {...props}
        {...form.register(name)}
      />
      {note}
    </Wrapper>
  );
}

export function SelectField<Values extends FieldValues>({
  form,
  name,
  label,
  english,
  note,
  onChange,
  ...props
}: InputProps<Values, "select">) {
  const { error, invalid } = useBound(form, name);
  const Wrapper = english ? FieldEn : Field;
  return (
    <Wrapper label={label} error={error}>
      <SelectInput aria-invalid={invalid} {...props} {...form.register(name, { onChange })} />
      {note}
    </Wrapper>
  );
}
