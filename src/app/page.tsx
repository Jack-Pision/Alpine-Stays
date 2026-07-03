import Image from "next/image";
import {
  Flame,
  Mountain,
  Snowflake,
  Sofa,
  Waves,
  UtensilsCrossed,
  ShieldCheck,
  CreditCard,
  Zap,
  Star,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { BookingSearch } from "@/components/booking/BookingSearch";
import { FeaturedLocations } from "@/components/locations/FeaturedLocations";
import { RoomCard } from "@/components/rooms/RoomCard";
import { getFeaturedRooms } from "@/lib/data/rooms";

const amenities = [
  { icon: Flame, name: "Heated floors", desc: "Warmth in every step" },
  { icon: UtensilsCrossed, name: "Mountain breakfast", desc: "Fresh, local ingredients" },
  { icon: Snowflake, name: "Ski storage", desc: "Secure equipment space" },
  { icon: Sofa, name: "Fireplace lounge", desc: "Relax by the fire" },
  { icon: Waves, name: "Wellness spa", desc: "Quiet recovery" },
  { icon: Mountain, name: "Sauna access", desc: "Alpine warmth" },
];

export default function HomePage() {
  const featuredRooms = getFeaturedRooms();

  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-alpine-hotel.webp"
            alt="Aurelia Alpine hotel exterior with snowy mountains"
            fill
            unoptimized
            className="object-cover"
            preload
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
        </div>

        <Container className="relative z-10 py-24">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent mb-4 font-medium">
              Aurelia Alpine Stays
            </p>
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
              Wake up where the mountains are quiet.
            </h1>
            <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
              Boutique alpine stays across Europe, designed for snowy mornings, warm interiors, and
              effortless winter escapes.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild href="/rooms" size="lg">
                Check Availability
              </Button>
              <Button asChild href="#locations" variant="secondary" size="lg" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                Explore Our Locations
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Booking Search */}
      <section className="relative z-20 -mt-12">
        <Container>
          <BookingSearch />
        </Container>
      </section>

      {/* Featured Locations */}
      <section id="locations" className="py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Our locations"
            heading="Two alpine destinations"
            description="Quiet mountain towns across Austria and France — each with its own character, views, and winter rhythm."
            align="center"
            className="mb-12"
          />
          <FeaturedLocations />
        </Container>
      </section>

      {/* Featured Rooms */}
      <section className="py-20 sm:py-28 bg-surface-muted/30">
        <Container>
          <SectionHeader
            eyebrow="Featured stays"
            heading="Our most loved rooms"
            description="Handpicked rooms with mountain views, warm textures, and quiet comfort — ready for your next winter escape."
            className="mb-12"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRooms.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild href="/rooms" variant="secondary">
              View all rooms
            </Button>
          </div>
        </Container>
      </section>

      {/* Amenities */}
      <section id="amenities" className="py-20 sm:py-28">
        <Container>
          <SectionHeader
            eyebrow="Amenities"
            heading="Designed for quiet comfort"
            description="Everything you need for a calm, warm, and effortless alpine stay."
            align="center"
            className="mb-12"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {amenities.map((amenity) => (
              <div
                key={amenity.name}
                className="bg-surface rounded-2xl border border-border/50 shadow-sm p-6 text-center hover:shadow-md transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <amenity.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-heading text-base font-semibold text-text-main mb-1">
                  {amenity.name}
                </h3>
                <p className="text-sm text-text-muted">{amenity.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Trust / Review */}
      <section className="py-20 sm:py-28 bg-surface-muted/30">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-accent fill-accent" />
              ))}
            </div>
            <blockquote className="font-heading text-xl sm:text-2xl text-text-main leading-relaxed mb-6 italic">
              &ldquo;Snow outside, warm light inside, and the smoothest booking experience I&apos;ve
              had for a winter stay.&rdquo;
            </blockquote>
            <p className="text-sm text-text-muted mb-10">
              4.9 / 5 from 1,200+ winter guests
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3 bg-surface rounded-xl border border-border/50 shadow-sm p-4">
                <ShieldCheck className="h-5 w-5 text-success shrink-0" />
                <span className="text-sm text-text-muted">Free cancellation up to 48 hours</span>
              </div>
              <div className="flex items-center gap-3 bg-surface rounded-xl border border-border/50 shadow-sm p-4">
                <CreditCard className="h-5 w-5 text-success shrink-0" />
                <span className="text-sm text-text-muted">No payment required for demo booking</span>
              </div>
              <div className="flex items-center gap-3 bg-surface rounded-xl border border-border/50 shadow-sm p-4">
                <Zap className="h-5 w-5 text-success shrink-0" />
                <span className="text-sm text-text-muted">Instant reservation confirmation</span>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
