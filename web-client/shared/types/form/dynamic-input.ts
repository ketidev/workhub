import { FieldType } from "./field.type";

interface BaseInputProps {
  name: string;
  type?: FieldType;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export interface FormInputProps extends BaseInputProps {
  mode?: "form";
  label?: string;
  required?: boolean;
  value?: never;
  onChange?: never;
}

export interface ControlledInputProps extends BaseInputProps {
  mode: "controlled";
  value: string;
  onChange: (value: string) => void;
  label?: never;
  required?: never;
}

export interface FormInputProps extends BaseInputProps {
  mode?: "form";
  label?: string;
  required?: boolean;
}

export interface ControlledInputProps extends Omit<BaseInputProps, "name"> {
  mode: "controlled";
  name: string;
  value: string;
  onChange: (value: string) => void;
}

export type DynamicInputProps = FormInputProps | ControlledInputProps;
