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
    <div
      className={`flex h-11 items-center gap-3 rounded-xl border border-gray-200 bg-white px-3.5 transition-all focus-within:border-[#6C47FF] focus-within:ring-4 mt-3 mb-3 focus-within:ring-[#6C47FF]/10 ${className}`}
    >
      <Search size={19} className="shrink-0 text-gray-400" />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-full bg-transparent text-sm text-gray-900 outline-none placeholder:text-gray-400"
      />
    </div>
  );
}