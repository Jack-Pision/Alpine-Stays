import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { getRoomById } from "@/lib/data/rooms";
import type { Booking } from "@/lib/data/rooms";

interface ConfirmationCardProps {
  booking: Booking;
}

export function ConfirmationCard({ booking }: ConfirmationCardProps) {
  const room = getRoomById(booking.roomId);
  return (
    <Card className="max-w-lg mx-auto shadow-md">
      <CardContent className="p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-6 shadow-sm">
          <CheckCircle2 className="h-8 w-8 text-success" />
        </div>

        <h2 className="font-heading text-2xl font-semibold text-text-main mb-2">
          Your alpine stay is reserved.
        </h2>
        <p className="text-text-muted mb-6">
          We&apos;ve created a demo reservation for your selected room. No payment has been collected.
        </p>

        <div className="bg-surface-muted rounded-xl p-4 mb-6 shadow-inner">
          <p className="text-xs uppercase tracking-wider text-text-soft mb-1">Confirmation code</p>
          <p className="font-heading text-2xl font-bold text-primary">{booking.confirmationCode}</p>
        </div>

        <div className="text-left space-y-3 text-sm mb-8">
          <div className="flex justify-between">
            <span className="text-text-muted">Guest</span>
            <span className="text-text-main font-medium">{booking.guestName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Email</span>
            <span className="text-text-main font-medium">{booking.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Room</span>
            <span className="text-text-main font-medium">{room?.name ?? booking.roomId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Check-in</span>
            <span className="text-text-main font-medium">{booking.checkIn}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Check-out</span>
            <span className="text-text-main font-medium">{booking.checkOut}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-text-muted">Guests</span>
            <span className="text-text-main font-medium">{booking.guests}</span>
          </div>
          <div className="flex justify-between border-t border-border/50 pt-3">
            <span className="text-text-main font-semibold">Total</span>
            <span className="text-text-main font-heading font-bold">{formatPrice(booking.totalPrice)}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button asChild href="/" variant="secondary" className="flex-1">
            Back to Home
          </Button>
          <Button asChild href="/rooms" className="flex-1">
            View Rooms
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
