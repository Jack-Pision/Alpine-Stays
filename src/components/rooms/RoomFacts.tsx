import { Users, BedDouble, Maximize, Home } from "lucide-react";

interface RoomFactsProps {
  capacity: number;
  bedType: string;
  size: string;
  roomType: string;
}

export function RoomFacts({ capacity, bedType, size, roomType }: RoomFactsProps) {
  const facts = [
    { icon: Users, label: `${capacity} guest${capacity !== 1 ? "s" : ""}` },
    { icon: BedDouble, label: bedType },
    { icon: Maximize, label: size },
    { icon: Home, label: roomType.charAt(0).toUpperCase() + roomType.slice(1) },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="flex items-center gap-2 bg-surface-muted/60 rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-surface-muted"
        >
          <fact.icon className="h-4 w-4 text-accent shrink-0" />
          <span className="text-sm text-text-main">{fact.label}</span>
        </div>
      ))}
    </div>
  );
}
