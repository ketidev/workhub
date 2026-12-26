
"use client";

import type { SearchInputProps } from "@/shared/types/form/search-input";
import { Search } from "lucide-react";
import DynamicInput from "../ui/Input";

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}: SearchInputProps) {
  return (
    <div
      className={`flex h-11 w-[50%] items-center gap-3 rounded-xl border border-gray-200 bg-white px-3.5 ${className}`}
    >
      <Search
        size={19}
        className="shrink-0 text-gray-400"
      />

      <DynamicInput
        mode="controlled"
        name="search"
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-full border-0 bg-transparent px-0 focus:border-0 focus:ring-0"
      />
    </div>
  );
}
