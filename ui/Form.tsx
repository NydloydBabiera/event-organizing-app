import React from "react";

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "textarea"
  | "select"
  | "dateSchedule"
  | "date-range";

export type FormField = {
  name: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  options?: { label: string; value: string }[];
};

interface ReusableFormProps {
  fields: FormField[];
  values: Record<string, any>;
  onChange: (name: string, value: any) => void;
  onSubmit?: (e: React.SubmitEvent) => void;
  submitText?: string;
  loading?: boolean;
  footer?: React.ReactNode;
  isDisabled?: boolean;
}
function toDateTimeLocal(value: string) {
  const date = new Date(value);

  const offset = date.getTimezoneOffset();
  const localDate = new Date(date.getTime() - offset * 60000);

  return localDate.toISOString().slice(0, 16);
}

export default function Form({
  fields,
  values,
  onChange,
  onSubmit,
  footer,
  isDisabled,
}: ReusableFormProps) {
  const renderField = (field: FormField) => {
    const commonProps = {
      value: values[field.name] || "",
      onChange: (
        e: React.ChangeEvent<
          HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
        >,
      ) => onChange(field.name, e.target.value),
      placeholder: field.placeholder,
      className:
        "input-field w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary",
      disabled: isDisabled,
    };
    switch (field.type) {
      case "textarea":
        return <textarea {...commonProps} rows={4} />;

      case "select":
        return (
          <select {...commonProps}>
            <option value="">Select an option</option>
            {field.options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        );

      case "dateSchedule":
        return (
          <input
            type="datetime-local"
            {...commonProps}
            value={commonProps.value ? toDateTimeLocal(commonProps.value) : ""}
          />
        ); // ✅ HERE

      case "date-range":
        return (
          <div className="flex gap-2 items-center">
            <input
              type="date"
              value={values[field.name]?.from || ""}
              onChange={(e) =>
                onChange(field.name, {
                  ...values[field.name],
                  from: e.target.value,
                })
              }
              className="input-field w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />

            <span className="text-gray-500">to</span>

            <input
              type="date"
              value={values[field.name]?.to || ""}
              onChange={(e) =>
                onChange(field.name, {
                  ...values[field.name],
                  to: e.target.value,
                })
              }
              className="input-field w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        );

      default:
        return <input type={field.type || "text"} {...commonProps} />;
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {fields.map((field) => (
        <div key={field.name} className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            {field.label}
          </label>

          {renderField(field)}
        </div>
      ))}

      {footer && <div className="pt-4">{footer}</div>}

      {/* <button
        type="submit"
        disabled={loading}
        className="w-full bg-primary text-white py-2 rounded-lg"
      >
        {loading ? "Loading..." : submitText}
      </button> */}
    </form>
  );
}
