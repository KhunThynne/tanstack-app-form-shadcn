import { createFormHook as rootCreateFormHook } from "@tanstack/react-form";
import { lazy } from "react";
import { fieldContext, formContext } from "./form-context";

// Light field wrappers are imported eagerly. They wrap shadcn primitives that
// are already in the bundle and appear in almost every form. Since the app
// renders forms during SSR with no local <Suspense> boundary, lazy-loading
// these only causes a hydration flash (the field is missing from the server
// HTML, then pops in client-side) plus one micro-chunk per field — with
// effectively no code-split win.
import FieldInput from "../components/FieldInput";
import FieldInputOTP from "../components/FieldInputOTP";
import FieldTextArea from "../components/FieldTextArea";
import FieldSelect from "../components/FieldSelect";
import FieldCheckBox from "../components/FieldCheckBox";
import FieldSwitch from "../components/FieldSwitch";
import FieldRadioGroup from "../components/FieldRadioGroup";
import SubscribeButton from "../components/ButtonSubscribe";
import FieldErrorMessage from "../components/FieldErrorMessage";

// DatePicker stays lazy on purpose: it pulls a genuinely heavy dependency chain
// (react-day-picker + date-fns via the calendar) that most forms never use, so
// deferring it is a real win. If you need date fields in SSR'd markup, wrap the
// form in a local <Suspense> or lazy-load the calendar inside the wrapper.
const FieldDatePicker = lazy(() => import("../components/FieldDatePicker"));

type BaseCreateFormOptions = Parameters<typeof rootCreateFormHook>[0];

const defaultFields = {
  Input: FieldInput,
  InputOTP: FieldInputOTP,
  Select: FieldSelect,
  TextArea: FieldTextArea,
  CheckBox: FieldCheckBox,
  Switch: FieldSwitch,
  RadioGroup: FieldRadioGroup,
  DatePicker: FieldDatePicker,
  ErrorMessage: FieldErrorMessage,
};

export const createAppForm = <
  TFieldComponents extends Record<string, any> = object,
  TFormComponents extends Record<string, any> = object,
>(
  config?: Omit<
    Partial<BaseCreateFormOptions>,
    "fieldComponents" | "formComponents"
  > & {
    fieldComponents?: TFieldComponents;
    formComponents?: TFormComponents;
  }
) => {
  return rootCreateFormHook({
    ...config,
    fieldContext,
    formContext,
    fieldComponents: {
      ...defaultFields,
      ...config?.fieldComponents,
    } as typeof defaultFields & TFieldComponents,
    formComponents: {
      SubscribeButton,
      ErrorMessage: FieldErrorMessage,
      ...config?.formComponents,
    } as {
      SubscribeButton: typeof SubscribeButton;
      ErrorMessage: typeof FieldErrorMessage;
    } & TFormComponents,
  });
};
