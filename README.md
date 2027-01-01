# react-tanstack-form-shadcn

A powerful form factory that combines [TanStack Form](https://tanstack.com/form) with [Shadcn UI](https://ui.shadcn.com/) components. Features built-in lazy loading, validation support, and a type-safe API.

## 🚀 Features

- **Pre-configured Components**: Includes Shadcn UI wrappers for common form fields (Input, Select, CheckBox, Switch, etc.).
- **Lazy Loading**: Field components are lazy-loaded for optimal performance.
- **Type Safety**: Full TypeScript support leveraging TanStack Form's type inference.
- **Validation**: Integrated with standard TanStack Form validation.

## 📦 Installation

```bash
pnpm install react-tanstack-form-shadcn
# Peer dependencies
pnpm install @tanstack/react-form @tanstack/react-query react react-dom
```

## 🛠️ Usage

### 1. Create your Form Factory

Use `createAppForm` to create a form instance with the default component registry.

```tsx
// src/hooks/useAppForm.ts
import { createAppForm } from "react-tanstack-form-shadcn";

// You can override or add components in the config if needed

export const { useAppForm, withFieldGroup, withForm } = createAppForm();
```

### 2. Define and Render a Form

```tsx
import { useAppForm } from "./hooks/useAppForm";
import { z } from "zod"; // Optional: for validation

export default function MyForm() {
  const form = useAppForm({
    defaultValues: {
      email: "",
      marketingOptIn: false,
    },
    onSubmit: async ({ value }) => {
      console.log("Submitted:", value);
    },
  });

  return (
    <div>
      <h2 className="text-lg font-bold">Registration</h2>
      {/* Create the root form with `useAppForm` and submit via a plain <form>.
          There is no `form.Provider` in this API — call `form.handleSubmit()`
          directly. Use `form.AppField` (not `form.Field`) so the registered
          `field.Input`, `field.CheckBox`, … components are available. */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          form.handleSubmit();
        }}
        className="space-y-4"
      >
        {/* Text Input */}
        <form.AppField
          name="email"
          children={(field) => (
            // "Input" maps to the pre-registered Shadcn FieldInput component
            <field.Input
              label="Email Address"
              placeholder="hello@example.com"
            />
          )}
        />

        {/* Checkbox */}
        <form.AppField
          name="marketingOptIn"
          children={(field) => (
            // "CheckBox" maps to the pre-registered Shadcn FieldCheckBox component
            <field.CheckBox label="Receive marketing emails" />
          )}
        />

        {/* Date Picker */}
        <form.AppField
          name="dueDate"
          children={(field) => (
            <field.DatePicker
              label="Due date"
              description="Select a deadline using the calendar picker."
              placeholder="Pick a date"
              clearable
            />
          )}
        />

        {/* Submit Button (using helper component) */}
        <form.Subscribe
          selector={(state) => [state.canSubmit, state.isSubmitting]}
          children={([canSubmit, isSubmitting]) => (
            <button type="submit" disabled={!canSubmit}>
              {isSubmitting ? "..." : "Submit"}
            </button>
          )}
        />
      </form>
    </div>
  );
}
```
# TanStack Form Custom Wrapper System

This project utilizes a highly customized and streamlined form management system (built on top of `@tanstack/react-form`) via the `useAppForm` hook and custom field components.

## 🚨 Common Pitfalls (What NOT to do)

❌ **NEVER DO THIS:** Manually assembling base UI components like `Input`, `Select`, `FieldError`, or `Label` inside `form.AppField`.

```tsx
// ❌ WRONG APPROACH (Do not do this)
<form.AppField name="amount">
  {(field) => (
    <div>
      <Input
        id={field.name}
        type="number"
        value={field.state.value}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
      />
      <FieldError errors={field.state.meta.errors} />
    </div>
  )}
</form.AppField>
```

## ✅ Best Practice (The Correct Way)

Always use the pre-built sub-components exposed by the `field` argument. These components automatically handle `label`, `description`, `value`, `onChange`, and **Error Messages** out of the box!

### 1. Using Input (`field.Input`)

You can pass `label`, `placeholder`, `description`, and any other standard `Input` props directly to it.

```tsx
// ✅ CORRECT APPROACH
<form.AppField name="amount">
  {(field) => (
    <field.Input 
      label="Amount" 
      type="number" 
      placeholder="Enter amount" 
      min="0" 
    />
  )}
</form.AppField>
```

### 2. Using TextArea (`field.TextArea`)

Similar to `field.Input`, but renders a multi-line textarea.

```tsx
<form.AppField name="notes">
  {(field) => (
    <field.TextArea 
      label="Additional Notes" 
      placeholder="Type your notes here..." 
      rows={4}
    />
  )}
</form.AppField>
```

### 3. Using Select (`field.Select`)

`field.Select` takes an `options` prop which is an Array of Objects `{ label: string, value: any }` (or grouped options). This eliminates the need to manually map and render `<SelectItem>` components.

```tsx
<form.AppField name="paidBy">
  {(field) => (
    <field.Select
      label="Paid By"
      placeholder="— Please Select —"
      options={members.map(m => ({
        label: `${m.emoji} ${m.name}`,
        value: m.id
      }))}
    />
  )}
</form.AppField>
```

### 4. Using CheckBox (`field.CheckBox`)

Renders a standard checkbox with a label alongside it. Great for boolean toggles or arrays of selected values.

```tsx
<form.AppField name="agreeToTerms">
  {(field) => (
    <field.CheckBox 
      label="I agree to the terms and conditions" 
      description="You must agree before continuing."
    />
  )}
</form.AppField>
```

### 5. Using Switch (`field.Switch`)

Renders a modern toggle switch. Behaves similarly to CheckBox.

```tsx
<form.AppField name="enableNotifications">
  {(field) => (
    <field.Switch 
      label="Enable Push Notifications" 
      description="Receive updates on your mobile device."
    />
  )}
</form.AppField>
```

### 6. Using Radio Group (`field.RadioGroup`)

Instead of rendering multiple radio buttons manually, `field.RadioGroup` takes an `items` array. You can also provide a `legend` (title for the group).

```tsx
<form.AppField name="paymentMethod">
  {(field) => (
    <field.RadioGroup
      legend="Payment Method"
      description="Choose how you want to pay"
      items={[
        { label: "Credit Card", value: "card", description: "Visa, MasterCard" },
        { label: "PromptPay", value: "promptpay", description: "Scan QR Code" },
        { label: "Cash", value: "cash" }
      ]}
    />
  )}
</form.AppField>
```

### 7. Using Submit Buttons (`form.SubscribeButton` or `form.Subscribe`)

If you need a submit button that binds to the form's state (e.g., disabling when submitting or invalid), use `form.SubscribeButton` (if available) or `form.Subscribe`.

```tsx
<form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
  {([canSubmit, isSubmitting]) => (
    <Button type="submit" disabled={!canSubmit || isSubmitting}>
      {isSubmitting ? "⏳ Loading..." : "Confirm"}
    </Button>
  )}
</form.Subscribe>
```

**Golden Rule:** Always use `field.[ComponentName]` to ensure consistency with the project's Design System and to drastically reduce boilerplate code!

# TanStack Form Custom Wrapper System

This project utilizes a highly customized and streamlined form management system (built on top of `@tanstack/react-form`) via the `useAppForm` hook and custom field components.

## 🚨 Common Pitfalls (What NOT to do)

❌ **NEVER DO THIS:** Manually assembling base UI components like `Input`, `Select`, `FieldError`, or `Label` inside `form.AppField`.

```tsx
// ❌ WRONG APPROACH (Do not do this)
<form.AppField name="amount">
  {(field) => (
    <div>
      <Input
        id={field.name}
        type="number"
        value={field.state.value}
        onChange={(e) => field.handleChange(e.target.value)}
        onBlur={field.handleBlur}
      />
      <FieldError errors={field.state.meta.errors} />
    </div>
  )}
</form.AppField>
```

## ✅ Best Practice (The Correct Way)

Always use the pre-built sub-components exposed by the `field` argument. These components automatically handle `label`, `description`, `value`, `onChange`, and **Error Messages** out of the box!

### 1. Using Input (`field.Input`)

You can pass `label`, `placeholder`, `description`, and any other standard `Input` props directly to it.

```tsx
// ✅ CORRECT APPROACH
<form.AppField name="amount">
  {(field) => (
    <field.Input
      label="Amount"
      type="number"
      placeholder="Enter amount"
      min="0"
    />
  )}
</form.AppField>
```

### 2. Using TextArea (`field.TextArea`)

Similar to `field.Input`, but renders a multi-line textarea.

```tsx
<form.AppField name="notes">
  {(field) => (
    <field.TextArea
      label="Additional Notes"
      placeholder="Type your notes here..."
      rows={4}
    />
  )}
</form.AppField>
```

### 3. Using Select (`field.Select`)

`field.Select` takes an `options` prop which is an Array of Objects `{ label: string, value: any }` (or grouped options). This eliminates the need to manually map and render `<SelectItem>` components.

```tsx
<form.AppField name="paidBy">
  {(field) => (
    <field.Select
      label="Paid By"
      placeholder="— Please Select —"
      options={members.map((m) => ({
        label: `${m.emoji} ${m.name}`,
        value: m.id,
      }))}
    />
  )}
</form.AppField>
```

### 4. Using CheckBox (`field.CheckBox`)

Renders a standard checkbox with a label alongside it. Great for boolean toggles or arrays of selected values.

```tsx
<form.AppField name="agreeToTerms">
  {(field) => (
    <field.CheckBox
      label="I agree to the terms and conditions"
      description="You must agree before continuing."
    />
  )}
</form.AppField>
```

### 5. Using Switch (`field.Switch`)

Renders a modern toggle switch. Behaves similarly to CheckBox.

```tsx
<form.AppField name="enableNotifications">
  {(field) => (
    <field.Switch
      label="Enable Push Notifications"
      description="Receive updates on your mobile device."
    />
  )}
</form.AppField>
```

### 6. Using Radio Group (`field.RadioGroup`)

Instead of rendering multiple radio buttons manually, `field.RadioGroup` takes an `items` array. You can also provide a `legend` (title for the group).

```tsx
<form.AppField name="paymentMethod">
  {(field) => (
    <field.RadioGroup
      legend="Payment Method"
      description="Choose how you want to pay"
      items={[
        {
          label: "Credit Card",
          value: "card",
          description: "Visa, MasterCard",
        },
        { label: "PromptPay", value: "promptpay", description: "Scan QR Code" },
        { label: "Cash", value: "cash" },
      ]}
    />
  )}
</form.AppField>
```

### 7. Using Submit Buttons (`form.SubscribeButton` or `form.Subscribe`)

If you need a submit button that binds to the form's state (e.g., disabling when submitting or invalid), use `form.SubscribeButton` (if available) or `form.Subscribe`.

```tsx
<form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
  {([canSubmit, isSubmitting]) => (
    <Button type="submit" disabled={!canSubmit || isSubmitting}>
      {isSubmitting ? "⏳ Loading..." : "Confirm"}
    </Button>
  )}
</form.Subscribe>
```

## Validation: TanStack Form owns field errors

Prefer a Zod schema on the owning `useAppForm` for form validation. Define errors
at the actual field path, including paths inside arrays, so TanStack Form can attach
them to the matching `AppField` and the registered field component can render them.
Keep required/optional rules and validation timing in the parent form, not in a
reusable `withFieldGroup` that may be used by forms with different requirements.

```tsx
import { z } from "zod";
import { useAppForm } from "#/shared/hooks/useTanstackForm";

const schema = z.object({
  name: z.string().trim().min(1, "Enter a name"),
  members: z.array(z.object({ name: z.string().trim().min(1, "Enter a name") })),
});

const form = useAppForm({
  defaultValues: { name: "", members: [{ name: "" }] },
  validators: { onSubmit: schema },
  onSubmit: async ({ value }) => {
    // Persist only after validation succeeds; trim at the write boundary if needed.
    await save(value);
  },
});

// Use noValidate when TanStack owns validation; native required constraints can
// otherwise prevent handleSubmit from running and hide the field-level errors.
<form noValidate onSubmit={(event) => { event.preventDefault(); void form.handleSubmit(); }}>
  <form.AppField name="name">
    {(field) => <field.Input label="Name" />}
  </form.AppField>
  <form.AppField name="members[0].name">
    {(field) => <field.Input label="Member" />}
  </form.AppField>
</form>;
```

An inline validator is also appropriate for a small field-specific rule. Register
it with the field's `validators` and return a message for an invalid value, or
`undefined` when valid; do not call it manually from `onSubmit`.

```tsx
<form.AppField
  name="name"
  validators={{ onBlur: ({ value }) => value.trim() ? undefined : "Enter a name" }}
>
  {(field) => <field.Input label="Name" />}
</form.AppField>
```

- Choose `onSubmit`, `onBlur`, or `onChange` deliberately for the intended UX;
  use a validation lifecycle that actually runs rather than assuming an
  `onDynamic` validator executes without the corresponding validation logic.
- Do not mirror validation errors, validity, or field values in `useState`, or
  build a custom error banner in `onSubmit` instead of registering field errors.
  Use `form.Subscribe` and field metadata when UI needs validation state.
- Separate field validation from mutation/network errors and recovery state:
  operation failures may need their own status or retry state, while the server
  and persistence service must still validate untrusted inputs independently.
- Use localized messages in product forms. Verify empty, whitespace-only, and
  nested/array field errors, correction after validation, and submit behavior;
  follow the repository's test approval gate before adding or running tests.

## 🧠 Preferred API Patterns in this repo

This repository also exposes `useTypedAppFormContext` and `withFieldGroup` for stronger typing and reusable field groups.

### Use `useAppForm` as the root form

Always use `useAppForm` when creating the main form instance. `useTypedAppFormContext` is meant to be used only within an existing `useAppForm` context, not as a standalone replacement for the root form.

```tsx
import { useAppForm } from "#/shared/hooks/useTanstackForm";

const form = useTypedAppFormContext({
  defaultValues: {
    groupName: "",
    description: "",
  },
  onSubmit: async ({ value }) => {
    console.log(value);
  },
});
```

// Correct usage with useAppForm as the root form:
const form = useAppForm({
defaultValues: {
groupName: "",
description: "",
},
onSubmit: async ({ value }) => {
console.log(value);
},
});

### Provider and `AppForm` usage

Important clarifications:

- `form.Provider` is not part of the underlying TanStack form API used here — do not try to use or reference `form.Provider`.
- `form.AppForm` is a small context provider the factory exposes for cases where a typed form context is required (for example when using `useTypedAppFormContext`). Use it only when you explicitly need to consume the typed context from deep children.

Preferred pattern (recommended):

- Create the root form with `useAppForm` and use a plain HTML `<form>` for submission, calling `form.handleSubmit()` in `onSubmit`. Share the `form` instance via props or `withForm`/`withFieldGroup` when you need to inject it into nested components.

When to use `<form.AppForm>`:

- Use `<form.AppForm>` to provide the form context for descendants that call `useTypedAppFormContext` directly. This is useful when you cannot conveniently pass `form` via props and need a context provider.

Example — using `useTypedAppFormContext` safely:

```tsx
const form = useAppForm({ defaultValues: { groupName: "" }, onSubmit });

return (
  <form.AppForm>
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      {/* child that uses useTypedAppFormContext */}
      <SomeDeepChild />
    </form>
  </form.AppForm>
);

// inside SomeDeepChild
function SomeDeepChild() {
  const form = useTypedAppFormContext();
  // safe to use typed helpers here
  return (
    <form.AppField name="groupName">
      {(f) => <f.Input label="Group" />}
    </form.AppField>
  );
}
```

When possible prefer explicit prop passing or `withForm`/`withFieldGroup` instead of relying on context injection. This keeps data flow explicit and avoids accidental mismatches.

### Use `withFieldGroup` for reusable grouped field blocks

`withFieldGroup` lets you define a reusable field group with its own default values and render logic, then map it into a parent form.

```tsx
import { withFieldGroup } from "#/shared/hooks/useTanstackForm";

export const CreateGroupFields = withFieldGroup({
  defaultValues: {
    groupName: "",
    description: "",
  },
  props: {},
  render({ group }) {
    return (
      <group.AppField name="groupName">
        {(field) => <field.Input label="Group Name" />}
      </group.AppField>
    );
  },
});
```

Use this group inside a parent form like:

```tsx
<CreateGroupFields form={form} fields={["groupName", "description"]} />
```

**Golden Rule:** Always use `field.[ComponentName]` to ensure consistency with the project's Design System and to drastically reduce boilerplate code!

## 🧩 Default Component Registry

The `createAppForm` factory comes with the following components lazy-loaded by default:

- **Input**: `FieldInput` (Text inputs)
- **InputOTP**: `FieldInputOTP` (One-time-password / segmented code inputs)
- **Select**: `FieldSelect`
- **TextArea**: `FieldTextArea`
- **CheckBox**: `FieldCheckBox`
- **Switch**: `FieldSwitch`
- **RadioGroup**: `FieldRadioGroup`
- **DatePicker**: `FieldDatePicker`

## 📄 License

MIT
