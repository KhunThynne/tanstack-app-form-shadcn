import { useFieldContext } from "../hooks";
import LabelAndDescriptionFieldForm from "./shared/LabelAndDescriptionFieldForm";
import FieldErrorMessage from "./FieldErrorMessage";

import type { LabelDescription, ValidateProps, WithClassNames } from "./type";
import { HugeiconsIcon } from "@hugeicons/react";

import { useMemo, useState } from "react";
import { Input } from "@haanharn/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@haanharn/ui/input-group";
import { Field } from "@haanharn/ui/field";
import { cn } from "@haanharn/ui/cn";
import { useSelector } from "@tanstack/react-store";
import { Eye, EyeClosedFreeIcons, X } from "@hugeicons/core-free-icons";

type FieldInputProps = LabelDescription &
  React.ComponentProps<typeof Input> & {
    validate?: ValidateProps;
    clear?: boolean;
    group?: React.ComponentProps<typeof InputGroup> | true;
  } & WithClassNames<"label" | "description" | "input" | "field" | "validate">;

export default function FieldInput({
  label,
  validate,
  description,
  classNames,
  className,
  children,
  group,
  clear,
  type,
  ...input
}: FieldInputProps) {
  const field = useFieldContext<string>();
  const errors = useSelector(field.store, (state) => state.meta.errors);
  const [showPassword, setShowPassword] = useState(type);
  const showPasswordIcon = useMemo(
    () => (showPassword === "password" ? true : false),
    [showPassword]
  );

  const isInvalid = errors.length > 0;
  const grupeProp = typeof group !== "boolean" ? group : {};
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
        {group || type === "search" || type === "password" || clear ? (
          <InputGroup
            className={cn(`order-2 overflow-hidden`, grupeProp?.className)}
            {...grupeProp}
          >
            <InputGroupInput
              {...input}
              name={field.name}
              id={field.name}
              required={false}
              value={field.state.value}
              className={cn(classNames?.input)}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              type={
                type === "search"
                  ? "text"
                  : type === "password"
                    ? showPassword
                    : type
              }
            />

            {children}
            {(type === "search" || clear) && field.state.value && (
              <InputGroupAddon align={"inline-end"}>
                <InputGroupButton onClick={() => field.setValue("")}>
                  <HugeiconsIcon
                    icon={X}
                    className="size-4 stroke-3 opacity-80"
                  />
                </InputGroupButton>
              </InputGroupAddon>
            )}
            {type === "password" && (
              <InputGroupAddon className="cursor-pointer" align={"inline-end"}>
                <InputGroupButton
                  onClick={() =>
                    setShowPassword(
                      showPassword === "password" ? "text" : "password"
                    )
                  }
                >
                  {showPasswordIcon ? (
                    <HugeiconsIcon
                      icon={EyeClosedFreeIcons}
                      className="size-4"
                    />
                  ) : (
                    <HugeiconsIcon icon={Eye} className="size-4" />
                  )}
                </InputGroupButton>
              </InputGroupAddon>
            )}
          </InputGroup>
        ) : (
          <>
            <Input
              name={field.name}
              id={field.name}
              required={false}
              value={field.state.value}
              className={cn(`order-2`, classNames?.input)}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
              aria-invalid={isInvalid}
              type={type}
              {...input}
            />
            {children}
          </>
        )}
      </LabelAndDescriptionFieldForm>

      <FieldErrorMessage
        {...validate}
        className={cn(`order-4`, classNames?.validate)}
      />
    </Field>
  );
}
