import { hotels } from "@/lib/data/hotels";
import { LocationCard } from "./LocationCard";

export function FeaturedLocations() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
      {hotels.map((hotel) => (
        <LocationCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
}
