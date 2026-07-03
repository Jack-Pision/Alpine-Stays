import { formatPrice } from "@/lib/utils";
import { Separator } from "@/components/ui/Separator";

interface PriceSummaryProps {
  pricePerNight: number;
  nights: number;
  taxesRate?: number;
}

export function PriceSummary({ pricePerNight, nights, taxesRate = 0.12 }: PriceSummaryProps) {
  const subtotal = pricePerNight * nights;
  const taxes = Math.round(subtotal * taxesRate);
  const total = subtotal + taxes;

  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm">
        <span className="text-text-muted">
          {formatPrice(pricePerNight)} × {nights} night{nights !== 1 ? "s" : ""}
        </span>
        <span className="text-text-main font-medium">{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-text-muted">Taxes & fees (12%)</span>
        <span className="text-text-main">{formatPrice(taxes)}</span>
      </div>
      <Separator />
      <div className="flex justify-between">
        <span className="text-text-main font-semibold">Total</span>
        <span className="text-text-main font-heading text-xl font-semibold">{formatPrice(total)}</span>
      </div>
    </div>
  );
}
