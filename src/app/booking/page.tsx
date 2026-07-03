"use client";

import { useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Separator } from "@/components/ui/Separator";
import { Skeleton } from "@/components/ui/Skeleton";
import { BookingForm } from "@/components/booking/BookingForm";
import { PriceSummary } from "@/components/booking/PriceSummary";
import { ConfirmationCard } from "@/components/booking/ConfirmationCard";
import { getRoomById, getHotelForRoom } from "@/lib/data/rooms";
import { generateConfirmationCode } from "@/lib/utils";
import { differenceInCalendarDays } from "date-fns";
import type { Booking } from "@/lib/data/rooms";

function BookingContent() {
  const searchParams = useSearchParams();

  const roomId = searchParams.get("room") || "";
  const checkIn = searchParams.get("checkIn") || "";
  const checkOut = searchParams.get("checkOut") || "";
  const guests = parseInt(searchParams.get("guests") || "2");

  const room = getRoomById(roomId);
  const hotel = room ? getHotelForRoom(room) : undefined;

  const [bookingConfirmed, setBookingConfirmed] = useState<Booking | null>(null);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = differenceInCalendarDays(
      new Date(checkOut + "T00:00:00"),
      new Date(checkIn + "T00:00:00")
    );
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const handleBookingSubmit = (data: {
    guestName: string;
    email: string;
    phone: string;
    specialRequest?: string;
  }) => {
    if (!room) return;

    const subtotal = room.pricePerNight * nights;
    const taxes = Math.round(subtotal * 0.12);
    const total = subtotal + taxes;

    const booking: Booking = {
      roomId: room.id,
      guestName: data.guestName,
      email: data.email,
      phone: data.phone,
      checkIn,
      checkOut,
      guests,
      specialRequest: data.specialRequest,
      totalPrice: total,
      confirmationCode: generateConfirmationCode(),
    };

    try {
      localStorage.setItem("aurelia-booking", JSON.stringify(booking));
    } catch {
      // Storage full or unavailable — proceed anyway
    }
    setBookingConfirmed(booking);
  };

  if (!room || !hotel) {
    return (
      <div className="py-24 text-center">
        <Container>
          <AlertCircle className="h-12 w-12 text-error mx-auto mb-4" />
          <h1 className="font-heading text-2xl font-semibold text-text-main mb-2">
            Booking details missing.
          </h1>
          <p className="text-text-muted mb-6">
            Please choose a room and stay dates before completing your reservation.
          </p>
          <Button asChild href="/rooms">
            Browse Rooms
          </Button>
        </Container>
      </div>
    );
  }

  if (!checkIn || !checkOut || nights <= 0) {
    return (
      <div className="py-24 text-center">
        <Container>
          <AlertCircle className="h-12 w-12 text-error mx-auto mb-4" />
          <h1 className="font-heading text-2xl font-semibold text-text-main mb-2">
            Dates required.
          </h1>
          <p className="text-text-muted mb-6">
            Please select check-in and check-out dates to proceed with your reservation.
          </p>
          <Button asChild href={`/rooms/${room.id}`}>
            Back to room
          </Button>
        </Container>
      </div>
    );
  }

  if (bookingConfirmed) {
    return (
      <div className="py-12 sm:py-20">
        <Container>
          <ConfirmationCard booking={bookingConfirmed} />
        </Container>
      </div>
    );
  }

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Link
          href={`/rooms/${room.id}`}
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-main transition-colors duration-200 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to room
        </Link>

        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-main mb-2">
          Complete your reservation
        </h1>
        <p className="text-text-muted mb-8">
          No payment is required for this demo booking. Your reservation request will be confirmed instantly.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Guest form */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6 sm:p-8">
                <h2 className="font-heading text-xl font-semibold text-text-main mb-6">
                  Guest details
                </h2>
                <BookingForm onSubmit={handleBookingSubmit} />
              </CardContent>
            </Card>
          </div>

          {/* Booking summary */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <Card className="shadow-lg">
                <CardContent className="p-6 space-y-4">
                  <h2 className="font-heading text-lg font-semibold text-text-main">
                    Booking summary
                  </h2>

                  <Separator />

                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-text-soft text-xs uppercase tracking-wider mb-1">Room</p>
                      <p className="text-text-main font-medium">{room.name}</p>
                    </div>
                    <div>
                      <p className="text-text-soft text-xs uppercase tracking-wider mb-1">Hotel</p>
                      <p className="text-text-main font-medium">{hotel.name}</p>
                    </div>
                    <div>
                      <p className="text-text-soft text-xs uppercase tracking-wider mb-1">Destination</p>
                      <p className="text-text-main font-medium">{hotel.city}, {hotel.country}</p>
                    </div>
                    <Separator />
                    <div className="flex justify-between">
                      <span className="text-text-muted">Check-in</span>
                      <span className="text-text-main font-medium">{checkIn}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Check-out</span>
                      <span className="text-text-main font-medium">{checkOut}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Guests</span>
                      <span className="text-text-main font-medium">{guests}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-text-muted">Nights</span>
                      <span className="text-text-main font-medium">{nights}</span>
                    </div>
                  </div>

                  <Separator />

                  <PriceSummary pricePerNight={room.pricePerNight} nights={nights} />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

function BookingSkeleton() {
  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Skeleton className="h-4 w-32 mb-6" />
        <Skeleton className="h-10 w-80 mb-2" />
        <Skeleton className="h-5 w-96 mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="rounded-2xl border border-border/50 p-6 sm:p-8 space-y-5">
              <Skeleton className="h-6 w-40" />
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-11 w-full rounded-xl" />
                </div>
              ))}
              <Skeleton className="h-11 w-full rounded-full" />
            </div>
          </div>
          <div>
            <div className="rounded-2xl border border-border/50 p-6 space-y-4">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-px w-full" />
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex justify-between">
                  <Skeleton className="h-4 w-20" />
                  <Skeleton className="h-4 w-16" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<BookingSkeleton />}>
      <BookingContent />
    </Suspense>
  );
}
