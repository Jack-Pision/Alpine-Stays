"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, Users, AlertCircle, Mountain } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Separator } from "@/components/ui/Separator";
import { Input } from "@/components/ui/Input";
import { Skeleton } from "@/components/ui/Skeleton";
import { RoomGallery } from "@/components/rooms/RoomGallery";
import { RoomFacts } from "@/components/rooms/RoomFacts";
import { AmenityGrid } from "@/components/rooms/AmenityGrid";
import { PriceSummary } from "@/components/booking/PriceSummary";
import { GuestCounter } from "@/components/booking/GuestCounter";
import { getRoomById, getHotelForRoom, rooms } from "@/lib/data/rooms";
import { formatPrice } from "@/lib/utils";
import { differenceInCalendarDays } from "date-fns";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/Card";

function RoomDetailContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();

  const room = getRoomById(params.id as string);
  const hotel = room ? getHotelForRoom(room) : undefined;

  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || "");
  const [guests, setGuests] = useState(parseInt(searchParams.get("guests") || "2"));

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = differenceInCalendarDays(
      new Date(checkOut + "T00:00:00"),
      new Date(checkIn + "T00:00:00")
    );
    return diff > 0 ? diff : 0;
  }, [checkIn, checkOut]);

  const canBook = room?.available && nights > 0 && guests <= (room?.capacity || 0);

  const handleReserve = () => {
    const query = new URLSearchParams();
    query.set("room", room!.id);
    if (checkIn) query.set("checkIn", checkIn);
    if (checkOut) query.set("checkOut", checkOut);
    query.set("guests", String(guests));
    router.push(`/booking?${query.toString()}`);
  };

  if (!room || !hotel) {
    return (
      <div className="py-24 text-center">
        <Container>
          <AlertCircle className="h-12 w-12 text-error mx-auto mb-4" />
          <h1 className="font-heading text-2xl font-semibold text-text-main mb-2">Room not found</h1>
          <p className="text-text-muted mb-6">The room you&apos;re looking for doesn&apos;t exist.</p>
          <Button asChild href="/rooms">
            Browse Rooms
          </Button>
        </Container>
      </div>
    );
  }

  const similarRooms = rooms
    .filter((r) => r.id !== room.id && (r.hotelId === room.hotelId || r.roomType === room.roomType))
    .slice(0, 2);

  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Link
          href="/rooms"
          className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-main transition-colors duration-200 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to rooms
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            <RoomGallery images={room.images} alt={room.name} />

            <div>
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h1 className="font-heading text-3xl sm:text-4xl font-bold text-text-main">
                    {room.name}
                  </h1>
                  <p className="text-text-muted mt-1">
                    {hotel.name} · {hotel.city}, {hotel.country}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <div className="font-heading text-2xl font-bold text-text-main">
                    {formatPrice(room.pricePerNight)}
                  </div>
                  <span className="text-sm text-text-soft">/ night</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mt-3">
                <Badge variant={room.available ? "available" : "unavailable"}>
                  {room.available ? "Available" : "Unavailable"}
                </Badge>
                {room.featured && <Badge variant="featured">Featured</Badge>}
                <Badge variant={room.roomType === "suite" ? "suite" : "muted"}>
                  {room.roomType}
                </Badge>
              </div>
            </div>

            <RoomFacts
              capacity={room.capacity}
              bedType={room.bedType}
              size={room.size}
              roomType={room.roomType}
            />

            <div>
              <h2 className="font-heading text-xl font-semibold text-text-main mb-3">
                About this room
              </h2>
              <p className="text-text-muted leading-relaxed">{room.description}</p>
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-text-main mb-4">
                Amenities
              </h2>
              <AmenityGrid amenities={room.amenities} />
            </div>

            <div>
              <h2 className="font-heading text-xl font-semibold text-text-main mb-4">
                Policies
              </h2>
              <div className="bg-surface rounded-xl border border-border/50 shadow-sm p-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-muted">Check-in</span>
                  <span className="text-text-main">2:00 PM</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-text-muted">Check-out</span>
                  <span className="text-text-main">11:00 AM</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-text-muted">Cancellation</span>
                  <span className="text-text-main">Free up to 48 hours before arrival</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-text-muted">Smoking</span>
                  <span className="text-text-main">No smoking</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-text-muted">Payment</span>
                  <span className="text-text-main">Collected at property (demo)</span>
                </div>
              </div>
            </div>

            {similarRooms.length > 0 && (
              <div>
                <h2 className="font-heading text-xl font-semibold text-text-main mb-4">
                  Similar rooms
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {similarRooms.map((sr) => {
                    const srHotel = getHotelForRoom(sr);
                    return (
                      <Card key={sr.id} className="hover:shadow-md transition-shadow duration-300">
                        <div className="relative aspect-[16/10] overflow-hidden">
                          {sr.images.length > 0 ? (
                            <Image
                              src={sr.images[0]}
                              alt={sr.name}
                              fill
                              unoptimized
                              className="object-cover"
                              sizes="(max-width: 640px) 100vw, 50vw"
                            />
                          ) : (
                            <div className="absolute inset-0 bg-surface-muted flex items-center justify-center">
                              <Mountain className="h-10 w-10 text-text-soft/40" />
                            </div>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-heading text-base font-semibold text-text-main">
                            {sr.name}
                          </h3>
                          <p className="text-xs text-text-muted mt-1">{srHotel?.city}, {srHotel?.country}</p>
                          <div className="flex items-center justify-between mt-3">
                            <span className="font-heading font-bold text-text-main">
                              {formatPrice(sr.pricePerNight)}
                              <span className="text-xs text-text-soft ml-1">/ night</span>
                            </span>
                            <Button asChild href={`/rooms/${sr.id}`} size="sm" variant="secondary">
                              View
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sticky booking panel */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <Card className="overflow-visible shadow-md">
                <CardContent className="p-6 space-y-5">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-text-main mb-1">
                      Reserve this room
                    </h3>
                    <p className="text-sm text-text-muted">
                      {nights > 0
                        ? `${nights} night${nights !== 1 ? "s" : ""} · ${guests} guest${guests !== 1 ? "s" : ""}`
                        : "Select dates to see total price"}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label htmlFor="detail-checkin" className="block text-xs uppercase tracking-wider text-text-soft mb-1.5">
                        Check-in
                      </label>
                      <Input
                        id="detail-checkin"
                        type="date"
                        value={checkIn}
                        min={today}
                        onChange={(e) => setCheckIn(e.target.value)}
                      />
                    </div>
                    <div>
                      <label htmlFor="detail-checkout" className="block text-xs uppercase tracking-wider text-text-soft mb-1.5">
                        Check-out
                      </label>
                      <Input
                        id="detail-checkout"
                        type="date"
                        value={checkOut}
                        min={checkIn || today}
                        onChange={(e) => setCheckOut(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-text-soft mb-1.5">
                      <Users className="h-3.5 w-3.5" />
                      Guests
                    </label>
                    <GuestCounter
                      value={guests}
                      onChange={setGuests}
                      max={room.capacity}
                    />
                  </div>

                  {nights > 0 && (
                    <>
                      <Separator />
                      <PriceSummary pricePerNight={room.pricePerNight} nights={nights} />
                    </>
                  )}

                  <Button
                    className="w-full"
                    size="lg"
                    disabled={!canBook}
                    onClick={handleReserve}
                  >
                    {room.available
                      ? nights > 0
                        ? "Reserve Room"
                        : "Select dates to reserve"
                      : "Currently unavailable"}
                  </Button>

                  {!room.available && (
                    <p className="text-xs text-center text-text-muted">
                      This room is not available for the selected dates.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

function RoomDetailSkeleton() {
  return (
    <div className="py-8 sm:py-12">
      <Container>
        <Skeleton className="h-4 w-32 mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2 space-y-8">
            <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
            <div className="space-y-3">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-5 w-1/2" />
              <div className="flex gap-2">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-12 rounded-xl" />
              ))}
            </div>
            <div className="space-y-2">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
          <div className="lg:col-span-1">
            <Skeleton className="h-96 rounded-2xl" />
          </div>
        </div>
      </Container>
    </div>
  );
}

export default function RoomDetailPage() {
  return (
    <Suspense fallback={<RoomDetailSkeleton />}>
      <RoomDetailContent />
    </Suspense>
  );
}
