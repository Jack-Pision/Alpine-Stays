import { hotels } from "./hotels";

export type Booking = {
  roomId: string;
  guestName: string;
  email: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  specialRequest?: string;
  totalPrice: number;
  confirmationCode: string;
};

export type Room = {
  id: string;
  hotelId: string;
  name: string;
  slug: string;
  description: string;
  pricePerNight: number;
  capacity: number;
  bedType: string;
  size: string;
  images: string[];
  amenities: string[];
  available: boolean;
  featured?: boolean;
  roomType: "room" | "suite" | "studio";
};

export const rooms: Room[] = [
  {
    id: "alpine-king",
    hotelId: "zermatt",
    name: "Alpine King Room",
    slug: "alpine-king-room",
    description:
      "A calm king room with warm textures, blackout curtains, a generous workspace, and snowy mountain views.",
    pricePerNight: 280,
    capacity: 2,
    bedType: "King bed",
    size: "32 m²",
    images: ["/images/alpine-king-room.webp", "/images/fireplace-lounge.webp"],
    amenities: ["Heated floors", "Breakfast included", "High-speed Wi-Fi", "Rain shower"],
    available: true,
    featured: true,
    roomType: "room",
  },
  {
    id: "snow-view-suite",
    hotelId: "zermatt",
    name: "Snow View Suite",
    slug: "snow-view-suite",
    description:
      "A spacious suite with a fireplace seating area, panoramic snowy views, and soft wool textures.",
    pricePerNight: 460,
    capacity: 2,
    bedType: "King bed",
    size: "54 m²",
    images: ["/images/snow-view-suite.webp", "/images/wellness-spa.webp"],
    amenities: ["Fireplace", "Mountain view", "Sauna access", "Breakfast included"],
    available: true,
    featured: true,
    roomType: "suite",
  },
  {
    id: "fireside-junior-suite",
    hotelId: "chamonix",
    name: "Fireside Junior Suite",
    slug: "fireside-junior-suite",
    description:
      "A warm junior suite designed around a quiet fireplace corner and soft alpine materials.",
    pricePerNight: 390,
    capacity: 2,
    bedType: "King bed",
    size: "46 m²",
    images: ["/images/snow-view-suite.webp", "/images/fireplace-lounge.webp"],
    amenities: ["Fireplace", "Lounge area", "High-speed Wi-Fi", "Free cancellation"],
    available: true,
    featured: true,
    roomType: "suite",
  },
  {
    id: "mountain-loft",
    hotelId: "innsbruck",
    name: "Mountain Loft Room",
    slug: "mountain-loft-room",
    description:
      "A refined loft-style room with high ceilings, oak details, and a calm winter city view.",
    pricePerNight: 310,
    capacity: 2,
    bedType: "Queen bed",
    size: "38 m²",
    images: ["/images/alpine-king-room.webp"],
    amenities: ["Workspace", "High-speed Wi-Fi", "Heated floors", "Smart TV"],
    available: true,
    roomType: "room",
  },
  {
    id: "nordic-twin",
    hotelId: "innsbruck",
    name: "Nordic Twin Room",
    slug: "nordic-twin-room",
    description:
      "A clean and practical twin room for friends, colleagues, or short alpine city stays.",
    pricePerNight: 240,
    capacity: 2,
    bedType: "Two twin beds",
    size: "30 m²",
    images: ["/images/alpine-king-room.webp"],
    amenities: ["Twin beds", "High-speed Wi-Fi", "Breakfast included", "Desk"],
    available: true,
    roomType: "room",
  },
  {
    id: "glacier-premium-suite",
    hotelId: "chamonix",
    name: "Glacier View Premium Suite",
    slug: "glacier-view-premium-suite",
    description:
      "A premium suite with dramatic alpine views, a generous living area, and spa-inspired calm.",
    pricePerNight: 620,
    capacity: 3,
    bedType: "King bed + daybed",
    size: "68 m²",
    images: ["/images/glacier-view-suite.webp", "/images/wellness-spa.webp"],
    amenities: ["Glacier view", "Private lounge", "Spa access", "Breakfast included"],
    available: true,
    roomType: "suite",
  },
  {
    id: "family-chalet-studio",
    hotelId: "zermatt",
    name: "Family Chalet Studio",
    slug: "family-chalet-studio",
    description:
      "A warm studio for families with flexible sleeping space, storage, and easy access to ski routes.",
    pricePerNight: 430,
    capacity: 4,
    bedType: "King bed + sofa bed",
    size: "58 m²",
    images: ["/images/family-chalet.webp", "/images/snow-view-suite.webp"],
    amenities: ["Family layout", "Ski storage", "Heated floors", "Breakfast included"],
    available: true,
    roomType: "studio",
  },
  {
    id: "wellness-terrace-room",
    hotelId: "chamonix",
    name: "Wellness Terrace Room",
    slug: "wellness-terrace-room",
    description:
      "A peaceful room with terrace access, spa-inspired finishes, and a soft winter atmosphere.",
    pricePerNight: 350,
    capacity: 2,
    bedType: "Queen bed",
    size: "36 m²",
    images: ["/images/terrace-room.webp", "/images/wellness-spa.webp"],
    amenities: ["Terrace", "Spa access", "Rain shower", "Free cancellation"],
    available: false,
    roomType: "room",
  },
];

export function getRoomById(id: string): Room | undefined {
  return rooms.find((r) => r.id === id);
}

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((r) => r.slug === slug);
}

export function getHotelForRoom(room: Room) {
  return hotels.find((h) => h.id === room.hotelId);
}

export function getFeaturedRooms(): Room[] {
  return rooms.filter((r) => r.featured);
}

export function getRoomsByHotel(hotelId: string): Room[] {
  return rooms.filter((r) => r.hotelId === hotelId);
}
