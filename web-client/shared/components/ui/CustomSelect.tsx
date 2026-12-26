
"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import type {
  CustomSelectProps,
  SelectOption,
} from "@/shared/types/form/custom-select";

export default function CustomSelect<T = string>({
  name,
  label,
  placeholder = "Select an option",
  options,
  value,
  defaultValue,
  onChange,
  disabled = false,
  required = false,
  error,
}: CustomSelectProps<T>) {
  const formContext = useFormContext();

  const [internalValue, setInternalValue] = useState<T | undefined>(
    defaultValue,
  );

  const [isOpen, setIsOpen] = useState(false);

  const selectRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        selectRef.current &&
        !selectRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const renderSelect = (
    selectedValue: T | undefined,
    handleChange: (value: T) => void,
    fieldError?: string,
  ) => {
    const selectedOption = options.find(
      (option) => option.value === selectedValue,
    );

    const handleSelect = (option: SelectOption<T>) => {
      if (option.disabled) return;

      handleChange(option.value);
      setIsOpen(false);
    };

    return (
      <div
        ref={selectRef}
        className="relative flex w-full flex-col gap-2"
      >
        {label && (
          <label
            htmlFor={name}
            className="text-sm font-medium text-gray-700"
          >
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}

        <button
          id={name}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className={`flex h-11 w-full items-center justify-between rounded-xl border bg-white px-4 text-sm transition-colors ${
            fieldError
              ? "border-red-500"
              : "border-gray-300 hover:border-gray-400"
          } disabled:cursor-not-allowed disabled:bg-gray-100`}
        >
          <span
            className={
              selectedOption ? "text-gray-900" : "text-gray-400"
            }
          >
            {selectedOption?.label ?? placeholder}
          </span>

          <ChevronDown
            size={18}
            className={`text-gray-500 transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && !disabled && (
          <ul
            role="listbox"
            aria-label={label ?? name}
            className="absolute top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-xl border border-gray-200 bg-white py-1 shadow-lg"
          >
            {options.map((option) => (
              <li
                key={String(option.value)}
                role="option"
                aria-selected={selectedValue === option.value}
                aria-disabled={option.disabled}
                onClick={() => handleSelect(option)}
                className={`px-4 py-2.5 text-sm transition-colors ${
                  option.disabled
                    ? "cursor-not-allowed text-gray-300"
                    : "cursor-pointer text-gray-700 hover:bg-gray-100"
                } ${
                  selectedValue === option.value
                    ? "bg-blue-50 font-medium text-blue-600"
                    : ""
                }`}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}

        {fieldError && (
          <p className="text-xs text-red-500">{fieldError}</p>
        )}
      </div>
    );
  };

  if (value !== undefined) {
    return renderSelect(value, (newValue) => {
      onChange?.(newValue);
    }, error);
  }

  if (formContext) {
    return (
      <Controller
        name={name}
        control={formContext.control}
        defaultValue={defaultValue}
        render={({ field, fieldState }) =>
          renderSelect(
            field.value,
            (newValue) => {
              field.onChange(newValue);
              onChange?.(newValue);
            },
            error ?? fieldState.error?.message,
          )
        }
      />
    );
  }

  return renderSelect(internalValue, (newValue) => {
    setInternalValue(newValue);
    onChange?.(newValue);
  }, error);
}
