"use client";

import { Select } from "@/components/ui/Select";

interface SortSelectProps {
  value: string;
  onChange: (v: string) => void;
}

export function SortSelect({ value, onChange }: SortSelectProps) {
  return (
    <div className="flex items-center gap-3">
      <label htmlFor="sort" className="text-sm text-text-muted whitespace-nowrap">
        Sort by
      </label>
      <Select
        id="sort"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-auto min-w-[11rem]"
      >
        <option value="recommended">Recommended</option>
        <option value="price-asc">Lowest price</option>
        <option value="price-desc">Highest price</option>
        <option value="capacity-desc">Highest capacity</option>
      </Select>
    </div>
  );
}
