export interface SelectOption<T = string> {
  label: string;
  value: T;
  disabled?: boolean;
}

export interface CustomSelectProps<T = string> {
  name: string;
  label?: string;
  placeholder?: string;
  options: SelectOption<T>[];
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
  disabled?: boolean;
  required?: boolean;
  error?: string;
}
