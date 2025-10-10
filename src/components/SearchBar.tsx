"use client";
import { Input } from "@/components/ui/input";
import { FiSearch } from "react-icons/fi";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

// SearchBar for search country in real-time

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative w-full max-w-xl mx-10 md:mx-0">
      <FiSearch
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
        size={18}
      />

      <Input
        type="text"
        placeholder="Search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-[50px] pl-10 shadow-sm"
      />
    </div>
  );
}
