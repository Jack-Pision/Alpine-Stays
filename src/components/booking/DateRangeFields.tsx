"use client";

import { Input } from "@/components/ui/Input";

interface DateRangeFieldsProps {
  checkIn: string;
  checkOut: string;
  onCheckInChange: (v: string) => void;
  onCheckOutChange: (v: string) => void;
}

export function DateRangeFields({
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
}: DateRangeFieldsProps) {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  return (
    <>
      <div className="lg:col-span-1">
        <label htmlFor="checkin" className="block text-xs uppercase tracking-wider text-text-soft mb-2">
          Check-in
        </label>
        <Input
          id="checkin"
          type="date"
          value={checkIn}
          min={today}
          onChange={(e) => onCheckInChange(e.target.value)}
        />
      </div>
      <div className="lg:col-span-1">
        <label htmlFor="checkout" className="block text-xs uppercase tracking-wider text-text-soft mb-2">
          Check-out
        </label>
        <Input
          id="checkout"
          type="date"
          value={checkOut}
          min={checkIn || today}
          onChange={(e) => onCheckOutChange(e.target.value)}
        />
      </div>
    </>
  );
}
