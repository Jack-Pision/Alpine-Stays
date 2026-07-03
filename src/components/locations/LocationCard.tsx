import Image from "next/image";
import { MapPin, Star, Mountain } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { HotelLocation } from "@/lib/data/hotels";

interface LocationCardProps {
  hotel: HotelLocation;
}

export function LocationCard({ hotel }: LocationCardProps) {
  const hasImage = hotel.image.length > 0;

  return (
    <Card className="group hover:shadow-md transition-shadow duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        {hasImage ? (
          <Image
            src={hotel.image}
            alt={hotel.name}
            fill
            unoptimized
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-surface-muted flex items-center justify-center">
            <Mountain className="h-12 w-12 text-text-soft/40" />
          </div>
        )}
      </div>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-heading text-lg font-semibold text-text-main">
            {hotel.name}
          </h3>
          <div className="flex items-center gap-1 text-sm text-accent shrink-0">
            <Star className="h-3.5 w-3.5 fill-accent" />
            {hotel.rating}
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-sm text-text-muted mb-3">
          <MapPin className="h-3.5 w-3.5 text-accent" />
          {hotel.city}, {hotel.country}
        </div>

        <p className="text-sm text-text-muted leading-relaxed mb-4">
          {hotel.description}
        </p>

        <Button asChild href={`/rooms?destination=${hotel.id}`} variant="secondary" size="sm" className="w-full">
          Explore rooms
        </Button>
      </CardContent>
    </Card>
  );
}
