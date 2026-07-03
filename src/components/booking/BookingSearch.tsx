"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { GuestCounter } from "./GuestCounter";
import { DateRangeFields } from "./DateRangeFields";

const destinations = [
  { value: "", label: "All Destinations" },
  { value: "zermatt", label: "Zermatt, Switzerland" },
  { value: "innsbruck", label: "Innsbruck, Austria" },
  { value: "chamonix", label: "Chamonix, France" },
];

export function BookingSearch() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    params.set("guests", String(guests));
    router.push(`/rooms?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="bg-surface rounded-2xl border border-border/50 shadow-md p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
          <div className="lg:col-span-1">
            <label className="block text-xs uppercase tracking-wider text-text-soft mb-2">
              Destination
            </label>
            <Select
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              {destinations.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </Select>
          </div>

          <DateRangeFields
            checkIn={checkIn}
            checkOut={checkOut}
            onCheckInChange={setCheckIn}
            onCheckOutChange={setCheckOut}
          />

          <div className="lg:col-span-1">
            <GuestCounter value={guests} onChange={setGuests} />
          </div>

          <div className="lg:col-span-1">
            <Button type="submit" className="w-full" size="lg">
              <Search className="h-4 w-4" />
              Check Availability
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
