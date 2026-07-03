"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { useState } from "react";

const roomTypes = ["room", "suite", "studio"];
const amenityOptions = [
  "Heated floors",
  "Breakfast included",
  "Fireplace",
  "Mountain view",
  "Spa access",
  "Ski storage",
  "Workspace",
  "Sauna access",
];

interface Filters {
  destination: string;
  roomType: string;
  capacity: string;
  priceRange: string;
  amenities: string[];
  availableOnly: boolean;
}

interface RoomFilterPanelProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

export function RoomFilterPanel({ filters, onFilterChange }: RoomFilterPanelProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const updateFilter = (key: keyof Filters, value: string | boolean | string[]) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const toggleAmenity = (amenity: string) => {
    const current = filters.amenities;
    const next = current.includes(amenity)
      ? current.filter((a) => a !== amenity)
      : [...current, amenity];
    updateFilter("amenities", next);
  };

  const resetFilters = () => {
    onFilterChange({
      destination: "",
      roomType: "",
      capacity: "",
      priceRange: "",
      amenities: [],
      availableOnly: false,
    });
  };

  const hasActiveFilters =
    filters.destination ||
    filters.roomType ||
    filters.capacity ||
    filters.priceRange ||
    filters.amenities.length > 0 ||
    filters.availableOnly;

  const filterContent = (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs uppercase tracking-wider text-text-soft mb-3">Destination</h3>
        <Select
          value={filters.destination}
          onChange={(e) => updateFilter("destination", e.target.value)}
          className="h-10"
        >
          <option value="">All</option>
          <option value="zermatt">Zermatt</option>
          <option value="innsbruck">Innsbruck</option>
          <option value="chamonix">Chamonix</option>
        </Select>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-wider text-text-soft mb-3">Room Type</h3>
        <div className="flex flex-wrap gap-2">
          {roomTypes.map((type) => (
            <button
              key={type}
              onClick={() => updateFilter("roomType", filters.roomType === type ? "" : type)}
              className={`px-3 py-1.5 rounded-xl text-sm border transition-colors ${
                filters.roomType === type
                  ? "bg-primary text-white border-primary"
                  : "bg-surface text-text-muted border-border hover:border-primary/40"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-wider text-text-soft mb-3">Capacity</h3>
        <Select
          value={filters.capacity}
          onChange={(e) => updateFilter("capacity", e.target.value)}
          className="h-10"
        >
          <option value="">Any</option>
          <option value="2">2 guests</option>
          <option value="3">3 guests</option>
          <option value="4">4+ guests</option>
        </Select>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-wider text-text-soft mb-3">Price Range</h3>
        <Select
          value={filters.priceRange}
          onChange={(e) => updateFilter("priceRange", e.target.value)}
          className="h-10"
        >
          <option value="">Any</option>
          <option value="0-300">Under €300</option>
          <option value="300-500">€300 – €500</option>
          <option value="500+">€500+</option>
        </Select>
      </div>

      <div>
        <h3 className="text-xs uppercase tracking-wider text-text-soft mb-3">Amenities</h3>
        <div className="space-y-2">
          {amenityOptions.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="h-4 w-4 rounded border-border text-primary focus:ring-primary/20 accent-primary"
              />
              <span className="text-sm text-text-muted">{amenity}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.availableOnly}
            onChange={(e) => updateFilter("availableOnly", e.target.checked)}
            className="h-4 w-4 rounded border-border text-primary focus:ring-primary/20 accent-primary"
          />
          <span className="text-sm text-text-muted">Available only</span>
        </label>
      </div>

      {hasActiveFilters && (
        <Button variant="ghost" onClick={resetFilters} className="w-full text-sm">
          Reset filters
        </Button>
      )}
    </div>
  );

  return (
    <>
      <div className="lg:hidden mb-4">
        <Button
          variant="secondary"
          onClick={() => setMobileOpen(true)}
          className="w-full"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filters
          {hasActiveFilters && (
            <span className="ml-1 w-2 h-2 rounded-full bg-accent" />
          )}
        </Button>
      </div>

      <div className="hidden lg:block bg-surface rounded-2xl border border-border/50 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-heading text-lg font-semibold text-text-main">Filters</h2>
          {hasActiveFilters && (
            <button
              onClick={resetFilters}
              className="text-xs text-accent hover:text-accent/80 transition-colors"
            >
              Reset all
            </button>
          )}
        </div>
        {filterContent}
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-80 bg-surface shadow-xl p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading text-lg font-semibold">Filters</h2>
              <button onClick={() => setMobileOpen(false)} className="p-2 text-text-muted">
                <X className="h-5 w-5" />
              </button>
            </div>
            {filterContent}
            <div className="mt-6">
              <Button onClick={() => setMobileOpen(false)} className="w-full">
                Show results
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
