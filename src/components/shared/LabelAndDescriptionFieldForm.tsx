import { Fragment } from "react";

import type { LabelDescription, WithClassNames } from "../type";
import { FieldLabel, FieldDescription } from "@haanharn/ui/field";
import { cn } from "../../../../utils";
import { HugeiconsIcon } from "@hugeicons/react";
import { Asterisk } from "@hugeicons/core-free-icons";

export default function LabelAndDescriptionFieldForm({
  classNames,
  children,
  label,
  description,
  required,
  htmlFor,
}: WithClassNames<"label" | "description"> &
  LabelDescription & { required?: boolean }) {
  return (
    <Fragment>
      {label && (
        <FieldLabel
          className={cn(
            "flex max-w-full items-center gap-x-1.5 truncate break-all",
            classNames?.label
          )}
          htmlFor={htmlFor}
        >
          {label}

          {required && (
            <HugeiconsIcon
              icon={Asterisk}
              className="text-destructive my-auto size-2.5 self-start"
            />
          )}
        </FieldLabel>
      )}
      {children}
      {description && (
        <FieldDescription
          className={cn(
            "line-clamp-3 max-w-full break-all",
            classNames?.description
          )}
        >
          {description}
        </FieldDescription>
      )}
    </Fragment>
  );
}
