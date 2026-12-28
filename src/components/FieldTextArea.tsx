import { Field } from "@haanharn/ui/field";
import { useSelector } from "@tanstack/react-store";
import { useFieldContext } from "../hooks";
import LabelAndDescriptionFieldForm from "./shared/LabelAndDescriptionFieldForm";
import FieldErrorI18nMessage from "./FieldErrorMessage";

import { Textarea } from "@haanharn/ui/textarea";
import type { LabelDescription, ValidateProps, WithClassNames } from "./type";
import { cn } from "@haanharn/ui/cn";

type FieldTextAreaProps = LabelDescription & {
  validate?: ValidateProps;
} & React.ComponentProps<typeof Textarea> &
  WithClassNames<"label" | "description" | "textarea" | "field" | "validate">;

export default function FieldTextArea({
  label,
  description,
  classNames,
  validate,
  className,
  ...textarea
}: FieldTextAreaProps) {
  const field = useFieldContext<string>();
  const errors = useSelector(field.store, (state) => state.meta.errors);
  const isInvalid = errors?.length > 0;
  return (
    <Field
      data-invalid={isInvalid}
      className={cn(`flex flex-col gap-1.5`, classNames?.field)}
    >
      <LabelAndDescriptionFieldForm
        required={textarea.required}
        label={label}
        description={description}
        classNames={{
          label: cn(`order-1`, classNames?.label),
          description: cn(`order-3`, classNames?.description),
        }}
        htmlFor={field.name}
      >
        <Textarea
          {...textarea}
          id={field.name}
          value={field.state.value}
          className={cn(`order-2`, className, classNames?.textarea)}
          onChange={(e) => field.handleChange(e.target.value)}
          onBlur={field.handleBlur}
        />
      </LabelAndDescriptionFieldForm>
      <FieldErrorI18nMessage
        className={cn(`order-4`, classNames?.validate)}
        {...validate}
      />
    </Field>
  );
}
