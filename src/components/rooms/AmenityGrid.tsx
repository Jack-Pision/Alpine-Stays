import {
  Flame,
  Mountain,
  ShowerHead,
  UtensilsCrossed,
  Wifi,
  Wind,
  TreePine,
  Waves,
  Bath,
  Snowflake,
  Briefcase,
  Sofa,
  BedDouble,
} from "lucide-react";

const amenityIcons: Record<string, React.ElementType> = {
  "Heated floors": Flame,
  "Breakfast included": UtensilsCrossed,
  "High-speed Wi-Fi": Wifi,
  "Rain shower": ShowerHead,
  Fireplace: Flame,
  "Mountain view": Mountain,
  "Sauna access": Bath,
  "Ski storage": Snowflake,
  Workspace: Briefcase,
  "Smart TV": Waves,
  "Twin beds": BedDouble,
  Desk: Briefcase,
  Terrace: TreePine,
  "Spa access": Waves,
  "Free cancellation": Wind,
  "Lounge area": Sofa,
  "Glacier view": Mountain,
  "Private lounge": Sofa,
  "Family layout": Sofa,
  "Airport transfer": Wind,
  "Mountain breakfast": UtensilsCrossed,
};

interface AmenityGridProps {
  amenities: string[];
}

export function AmenityGrid({ amenities }: AmenityGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {amenities.map((amenity) => {
        const Icon = amenityIcons[amenity] || Waves;
        return (
          <div
            key={amenity}
            className="flex items-center gap-3 bg-surface-muted/50 rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-surface-muted"
          >
            <Icon className="h-5 w-5 text-accent shrink-0" />
            <span className="text-sm text-text-main">{amenity}</span>
          </div>
        );
      })}
    </div>
  );
}
