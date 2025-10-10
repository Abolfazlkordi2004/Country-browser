"use client";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface RegionFilterProps {
  value: string;
  onChange: (value: string) => void;
}

// Filter of Region 

const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania"];

export default function RegionFilter({ value, onChange }: RegionFilterProps) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full md:w-48 shadow-sm">
        <SelectValue placeholder="Filter Country" />
      </SelectTrigger>
      <SelectContent>
        {regions.map((region) => (
          <SelectItem key={region} value={region}>
            {region}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
