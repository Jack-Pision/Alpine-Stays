import { SearchX } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface EmptyStateProps {
  onReset: () => void;
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 rounded-full bg-winter-blue flex items-center justify-center mx-auto mb-6 shadow-sm">
        <SearchX className="h-8 w-8 text-winter-blue-deep" />
      </div>
      <h3 className="font-heading text-xl font-semibold text-text-main mb-2">
        No rooms match your search.
      </h3>
      <p className="text-text-muted mb-6 max-w-md mx-auto">
        Try adjusting your destination, dates, guest count, or filters.
      </p>
      <Button variant="secondary" onClick={onReset}>
        Reset filters
      </Button>
    </div>
  );
}
