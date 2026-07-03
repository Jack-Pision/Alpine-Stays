export type HotelLocation = {
  id: string;
  name: string;
  city: string;
  country: string;
  address: string;
  description: string;
  rating: number;
  image: string;
  amenities: string[];
};

export const hotels: HotelLocation[] = [
  {
    id: "zermatt",
    name: "Aurelia Zermatt Retreat",
    city: "Zermatt",
    country: "Switzerland",
    address: "Riedstrasse 18, 3920 Zermatt, Switzerland",
    description:
      "A quiet alpine retreat surrounded by snowy peaks, ski trails, and peaceful winter walking routes.",
    rating: 4.9,
    image: "/images/hero-alpine-hotel.webp",
    amenities: ["Ski storage", "Wellness spa", "Fireplace lounge", "Mountain breakfast"],
  },
  {
    id: "innsbruck",
    name: "Aurelia Innsbruck House",
    city: "Innsbruck",
    country: "Austria",
    address: "Maria-Theresien-Strasse 42, 6020 Innsbruck, Austria",
    description:
      "A refined city-and-mountain hotel for ski weekends, scenic winter stays, and relaxed business travel.",
    rating: 4.8,
    image: "/images/fireplace-lounge.webp",
    amenities: ["Workspace rooms", "Airport transfer", "Sauna access", "High-speed Wi-Fi"],
  },
  {
    id: "chamonix",
    name: "Aurelia Chamonix Lodge",
    city: "Chamonix",
    country: "France",
    address: "Rue du Lyret 24, 74400 Chamonix, France",
    description:
      "A premium alpine lodge for dramatic mountain views, spa days, and effortless winter escapes.",
    rating: 4.9,
    image: "/images/wellness-spa.webp",
    amenities: ["Spa access", "Ski storage", "Heated floors", "Mountain-view breakfast"],
  },
];

export function getHotelById(id: string): HotelLocation | undefined {
  return hotels.find((h) => h.id === id);
}
