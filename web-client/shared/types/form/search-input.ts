import { ControlledInputProps } from "./dynamic-input";

export type SearchInputProps = Pick<
  ControlledInputProps,
  "value" | "onChange" | "placeholder" | "className"
>;
