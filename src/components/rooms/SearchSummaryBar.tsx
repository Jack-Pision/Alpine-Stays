import { MapPin, Pencil } from "lucide-react";

interface SearchSummaryBarProps {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: string;
  onEdit?: () => void;
}

const destinationNames: Record<string, string> = {
  zermatt: "Zermatt, Switzerland",
  innsbruck: "Innsbruck, Austria",
  chamonix: "Chamonix, France",
};

export function SearchSummaryBar({
  destination,
  checkIn,
  checkOut,
  guests,
  onEdit,
}: SearchSummaryBarProps) {
  const formatDate = (date: string) => {
    if (!date) return null;
    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const parts: string[] = [];
  if (destination) parts.push(destinationNames[destination] || destination);
  if (checkIn && checkOut) {
    const ci = formatDate(checkIn);
    const co = formatDate(checkOut);
    if (ci && co) parts.push(`${ci}–${co}`);
  }
  if (guests) parts.push(`${guests} guest${guests !== "1" ? "s" : ""}`);

  return (
    <div className="flex items-center justify-between bg-surface rounded-xl border border-border/50 shadow-sm px-4 py-3">
      <div className="flex items-center gap-3 text-sm text-text-muted flex-wrap">
        <MapPin className="h-4 w-4 text-accent shrink-0" />
        <span>{parts.length > 0 ? parts.join(" · ") : "All rooms"}</span>
      </div>
      {onEdit && (
        <button
          onClick={onEdit}
          className="flex items-center gap-1.5 text-xs text-accent hover:text-accent/80 transition-colors duration-200"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </button>
      )}
    </div>
  );
}
