"use client";

import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import type { LegendRow } from "@/types/database";
import { Field, SelectInput } from "./field";
import { SelectField } from "./form-field";

function LegendOptions({ legends }: { legends: LegendRow[] }) {
  return legends.map((legend) => (
    <option key={legend.id} value={legend.id}>
      {`${legend.name} (${legend.slug})`}
    </option>
  ));
}

export function LegendSelect<Values extends FieldValues>({
  form,
  name,
  legends,
}: {
  form: UseFormReturn<Values>;
  name: Path<Values>;
  legends: LegendRow[];
}) {
  // A native select drops a value that has no option yet, so it remounts once the legends load.
  return (
    <SelectField
      key={legends.length > 0 ? "ready" : "loading"}
      form={form}
      name={name}
      label="الأسطورة المرتبطة"
    >
      <option value="">— بدون ربط —</option>
      <LegendOptions legends={legends} />
    </SelectField>
  );
}

export function LegendFilterSelect({
  legends,
  value,
  onChange,
}: {
  legends: LegendRow[];
  value: string;
  onChange: (legendId: string) => void;
}) {
  return (
    <Field label="فلترة حسب الأسطورة">
      <SelectInput value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">كل الأساطير</option>
        <LegendOptions legends={legends} />
      </SelectInput>
    </Field>
  );
}
