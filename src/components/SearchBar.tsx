"use client";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <Input
      type="text"
      placeholder="جستجوی کشور..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full md:w-1/3 shadow-sm"
    />
  );
}
