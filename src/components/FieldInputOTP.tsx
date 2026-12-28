import { useSelector } from "@tanstack/react-store";
import { useFieldContext } from "../hooks";
import LabelAndDescriptionFieldForm from "./shared/LabelAndDescriptionFieldForm";
import FieldErrorMessage from "./FieldErrorMessage";

import type { LabelDescription, ValidateProps, WithClassNames } from "./type";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@haanharn/ui/input-otp";
import { Field } from "@haanharn/ui/field";
import { cn } from "@haanharn/ui/cn";

type FieldInputOTPProps = LabelDescription &
  Omit<
    React.ComponentProps<typeof InputOTP>,
    "value" | "onChange" | "onBlur" | "render" | "children"
  > & {
    validate?: ValidateProps;
    children?: React.ReactNode;
  } & WithClassNames<
    | "label"
    | "description"
    | "container"
    | "group"
    | "slot"
    | "field"
    | "validate"
    | "input"
  >;

export default function FieldInputOTP({
  label,
  validate,
  description,
  classNames,
  className,
  containerClassName,
  children,
  maxLength = 6,
  ...input
}: FieldInputOTPProps) {
  const field = useFieldContext<string>();
  const errors = useSelector(field.store, (state) => state.meta.errors);
  const isInvalid = errors.length > 0;

  return (
    <Field
      data-invalid={isInvalid}
      className={cn(`flex flex-col gap-1.5`, className, classNames?.field)}
    >
      <LabelAndDescriptionFieldForm
        label={label}
        required={input.required}
        description={description}
        htmlFor={field.name}
        classNames={{
          label: cn(`order-1`, classNames?.label),
          description: cn(`order-3`, classNames?.description),
        }}
      >
        <InputOTP
          {...input}
          id={field.name}
          name={field.name}
          maxLength={maxLength}
          required={false}
          className={cn(`order-2`, classNames?.input)}
          value={field.state.value ?? ""}
          onChange={(value) => field.handleChange(value)}
          onBlur={field.handleBlur}
          aria-invalid={isInvalid}
          containerClassName={cn(`order-2`, containerClassName)}
        >
          {
            <InputOTPGroup className={cn(classNames?.group)}>
              {Array.from({ length: maxLength }).map((_, index) => (
                <InputOTPSlot
                  key={index}
                  index={index}
                  aria-invalid={isInvalid}
                  className={cn(classNames?.slot)}
                />
              ))}
            </InputOTPGroup>
          }
          {children}
        </InputOTP>
      </LabelAndDescriptionFieldForm>

      <FieldErrorMessage
        {...validate}
        className={cn(`order-4`, classNames?.validate)}
      />
    </Field>
  );
}
