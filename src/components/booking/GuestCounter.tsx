"use client";

import { Minus, Plus, Users } from "lucide-react";

interface GuestCounterProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}

export function GuestCounter({
  value,
  onChange,
  min = 1,
  max = 10,
}: GuestCounterProps) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-soft mb-2">
        <Users className="h-3.5 w-3.5" />
        Guests
      </label>
      <div className="flex h-11 rounded-xl border border-border bg-surface items-center shadow-xs">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          className="flex items-center justify-center w-11 h-full text-text-muted hover:text-text-main hover:bg-surface-muted disabled:opacity-30 transition-all duration-200 rounded-l-xl"
          aria-label="Decrease guests"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="flex-1 text-center text-sm font-medium text-text-main">{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          className="flex items-center justify-center w-11 h-full text-text-muted hover:text-text-main hover:bg-surface-muted disabled:opacity-30 transition-all duration-200 rounded-r-xl"
          aria-label="Increase guests"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
