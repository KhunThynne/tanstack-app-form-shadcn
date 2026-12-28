"use client";

import { useSelector } from "@tanstack/react-store";
import { useMemo } from "react";
import { useFieldContext } from "../hooks";
import LabelAndDescriptionFieldForm from "./shared/LabelAndDescriptionFieldForm";
import FieldErrorMessage from "./FieldErrorMessage";

import type { LabelDescription, ValidateProps, WithClassNames } from "./type";
import { Field } from "@haanharn/ui/field";
import { DatePicker } from "@haanharn/ui/date-picker";
import { cn } from "@haanharn/ui/cn";

type FieldDatePickerProps = LabelDescription & {
  required?: boolean;
} & Partial<React.ComponentProps<typeof DatePicker>> & {
    validate?: ValidateProps;
  } & WithClassNames<"label" | "description" | "field" | "validate">;

function parseFieldDate(value: unknown): Date | undefined {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : value;
  }

  if (typeof value === "string" && value) {
    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? undefined : parsed;
  }

  return undefined;
}

export default function FieldDatePicker({
  label,
  description,
  validate,
  classNames,
  className,
  value: _value,
  onChange: _onChange,
  ...datePickerProps
}: FieldDatePickerProps) {
  const field = useFieldContext<Date | string | undefined>();
  const errors = useSelector(field.store, (state) => state.meta.errors);
  const isInvalid = errors.length > 0;
  const selectedDate = useMemo(
    () => parseFieldDate(field.state.value),
    [field.state.value]
  );

  return (
    <Field
      data-invalid={isInvalid}
      className={cn(`flex flex-col gap-1.5`, className, classNames?.field)}
    >
      <LabelAndDescriptionFieldForm
        htmlFor={field.name}
        required={datePickerProps.required}
        label={label}
        description={description}
        classNames={{
          label: cn(`order-1`, classNames?.label),
          description: cn(`order-3`, classNames?.description),
        }}
      >
        <DatePicker
          {...datePickerProps}
          id={field.name}
          date={selectedDate}
          onDateChange={(value) => field.setValue(value as Date)}
        />
      </LabelAndDescriptionFieldForm>

      <FieldErrorMessage
        className={cn(`order-4`, classNames?.validate)}
        {...validate}
      />
    </Field>
  );
}
