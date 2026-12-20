"use client";

import { Search } from "lucide-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  className = "",
}: SearchInputProps) {
  return (
    <div className="flex h-11 w-[50%] items-center gap-3 rounded-xl border border-gray-200 bg-white px-3.5">
      <Search size={19} className="shrink-0 text-gray-400" />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-full flex-1 min-w-0 bg-transparent pr-2 text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />
    </div>
  );
}