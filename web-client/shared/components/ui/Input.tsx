"use client";

import { DynamicInputProps } from "@/shared/types/form/dynamic-input";
import { useFormContext } from "react-hook-form";


export default function DynamicInput(props: DynamicInputProps) {
  const formContext = useFormContext();

  const {
    name,
    type = "text",
    placeholder,
    disabled = false,
    className = "",
  } = props;

  const isControlled = props.mode === "controlled";

  const error = !isControlled
    ? formContext?.formState.errors[name]
    : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      {!isControlled && props.label && (
        <label
          htmlFor={name}
          className="text-sm font-medium text-gray-700"
        >
          {props.label}
          {props.required && (
            <span className="text-red-500"> *</span>
          )}
        </label>
      )}

      <input
        id={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        className={`h-11 w-full min-w-0 rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-gray-900 outline-none transition-colors focus:border-blue-500 disabled:bg-gray-100 ${className}`}
        {...(isControlled
          ? {
              value: props.value,
              onChange: (event: React.ChangeEvent<HTMLInputElement>) =>
                props.onChange(event.target.value),
            }
          : formContext
            ? formContext.register(name)
            : {})}
        aria-invalid={!!error}
      />

      {error && (
        <p className="text-xs text-red-500">
          {String(error.message)}
        </p>
      )}
    </div>
  );
}
