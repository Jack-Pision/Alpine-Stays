import Image from "next/image";
import { Users, BedDouble, Maximize, Mountain } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { getHotelForRoom } from "@/lib/data/rooms";
import type { Room } from "@/lib/data/rooms";

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const hotel = getHotelForRoom(room);
  const hasImage = room.images.length > 0;

  return (
    <Card className="group hover:shadow-md transition-shadow duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        {hasImage ? (
          <Image
            src={room.images[0]}
            alt={room.name}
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
        {room.featured && (
          <Badge variant="featured" className="absolute top-3 left-3">
            Featured
          </Badge>
        )}
        {!room.available && (
          <Badge variant="unavailable" className="absolute top-3 right-3">
            Unavailable
          </Badge>
        )}
      </div>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className="font-heading text-lg font-semibold text-text-main">{room.name}</h3>
            <p className="text-sm text-text-muted">
              {hotel?.name} · {hotel?.city}, {hotel?.country}
            </p>
          </div>
          <Badge variant={room.roomType === "suite" ? "suite" : room.roomType === "studio" ? "accent" : "muted"}>
            {room.roomType}
          </Badge>
        </div>

        <div className="flex items-center gap-4 text-xs text-text-soft mt-3 mb-4">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> {room.capacity} guests
          </span>
          <span className="flex items-center gap-1">
            <BedDouble className="h-3.5 w-3.5" /> {room.bedType}
          </span>
          <span className="flex items-center gap-1">
            <Maximize className="h-3.5 w-3.5" /> {room.size}
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {room.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="text-xs bg-surface-muted text-text-muted rounded-lg px-2.5 py-1"
            >
              {amenity}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between pt-3 border-t border-border/50">
          <div>
            <span className="font-heading text-xl font-bold text-text-main">
              {formatPrice(room.pricePerNight)}
            </span>
            <span className="text-sm text-text-soft ml-1">/ night</span>
          </div>
          <Button asChild href={`/rooms/${room.id}`} size="sm">
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
