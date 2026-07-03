"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SearchSummaryBar } from "@/components/rooms/SearchSummaryBar";
import { RoomFilterPanel } from "@/components/rooms/RoomFilterPanel";
import { SortSelect } from "@/components/rooms/SortSelect";
import { RoomCard } from "@/components/rooms/RoomCard";
import { EmptyState } from "@/components/rooms/EmptyState";
import { Skeleton } from "@/components/ui/Skeleton";
import { rooms } from "@/lib/data/rooms";

function RoomsContent() {
  const searchParams = useSearchParams();

  const [filters, setFilters] = useState({
    destination: searchParams.get("destination") || "",
    roomType: "",
    capacity: "",
    priceRange: "",
    amenities: [] as string[],
    availableOnly: false,
  });

  const [sortBy, setSortBy] = useState("recommended");

  const destination = searchParams.get("destination") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = searchParams.get("guests") || "";

  const filteredRooms = useMemo(() => {
    let result = [...rooms];

    const filterDest = filters.destination || destination;
    if (filterDest) {
      result = result.filter((r) => r.hotelId === filterDest);
    }

    if (filters.roomType) {
      result = result.filter((r) => r.roomType === filters.roomType);
    }

    if (filters.capacity) {
      const minCapacity = parseInt(filters.capacity);
      if (minCapacity === 4) {
        result = result.filter((r) => r.capacity >= 4);
      } else {
        result = result.filter((r) => r.capacity >= minCapacity);
      }
    }

    if (filters.priceRange) {
      if (filters.priceRange.includes("+")) {
        const min = parseInt(filters.priceRange);
        result = result.filter((r) => r.pricePerNight >= min);
      } else {
        const [min, max] = filters.priceRange.split("-").map(Number);
        result = result.filter((r) => r.pricePerNight >= min && r.pricePerNight <= max);
      }
    }

    if (filters.amenities.length > 0) {
      result = result.filter((r) =>
        filters.amenities.every((a) => r.amenities.includes(a))
      );
    }

    if (filters.availableOnly) {
      result = result.filter((r) => r.available);
    }

    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case "price-desc":
        result.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case "capacity-desc":
        result.sort((a, b) => b.capacity - a.capacity);
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [filters, sortBy, destination]);

  const resetFilters = () => {
    setFilters({
      destination: "",
      roomType: "",
      capacity: "",
      priceRange: "",
      amenities: [],
      availableOnly: false,
    });
  };

  return (
    <div className="py-10 sm:py-16">
      <Container>
        <SectionHeader
          eyebrow="Browse rooms"
          heading="Available alpine rooms"
          description="Choose from warm winter rooms, quiet suites, and mountain-view stays across Aurelia Alpine Stays."
          className="mb-8"
        />

        <div className="mb-6">
          <SearchSummaryBar
            destination={destination || filters.destination}
            checkIn={checkIn}
            checkOut={checkOut}
            guests={guests}
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-72 shrink-0">
            <RoomFilterPanel filters={filters} onFilterChange={setFilters} />
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-text-muted">
                {filteredRooms.length} room{filteredRooms.length !== 1 ? "s" : ""} found
              </p>
              <SortSelect value={sortBy} onChange={setSortBy} />
            </div>

            {filteredRooms.length === 0 ? (
              <EmptyState onReset={resetFilters} />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredRooms.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

function RoomsSkeleton() {
  return (
    <div className="py-10 sm:py-16">
      <Container>
        <div className="mb-8">
          <Skeleton className="h-4 w-32 mb-3" />
          <Skeleton className="h-8 w-64 mb-2" />
          <Skeleton className="h-5 w-96" />
        </div>
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-72 shrink-0 space-y-6">
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
            <Skeleton className="h-10 w-full" />
          </aside>
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-2xl overflow-hidden">
                <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
                <div className="p-5 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-9 w-24" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default function RoomsPage() {
  return (
    <Suspense fallback={<RoomsSkeleton />}>
      <RoomsContent />
    </Suspense>
  );
}
