import type { Listing } from './types';

export const HOUSE_TYPES = ["All Types", "Single Room", "SQ", "Bedsitter", "Studio", "1 Bedroom", "2 Bedroom", "3 Bedroom"];
export const COUNTIES = ["All Counties", "Nairobi", "Kiambu", "Mombasa", "Nakuru", "Uasin Gishu"];

export const MOCK_LISTINGS: Listing[] = [
  {
    id: 1,
    title: "Executive Bedsitter - Gate C",
    type: "Bedsitter",
    county: "Kiambu",
    area: "Juja",
    price: 12500,
    vacant: 2,
    soon: 1,
    rating: 4.8,
    image: "listing-1",
    tags: ["Student Friendly", "Fiber Internet"],
    managedBy: "Sarah Properties",
    isVerified: true,
    isPopular: true
  },
  {
    id: 2,
    title: "Modern 1BR near Yaya",
    type: "1 Bedroom",
    county: "Nairobi",
    area: "Kilimani",
    price: 38000,
    vacant: 1,
    soon: 0,
    rating: 4.9,
    image: "listing-2",
    tags: ["Elevator", "Borehole"],
    managedBy: "Pinnacle Homes",
    isVerified: true,
    isPopular: false
  },
  {
    id: 3,
    title: "Cozy Single Room - Madaraka",
    type: "Single Room",
    county: "Nairobi",
    area: "Madaraka",
    price: 8500,
    vacant: 4,
    soon: 2,
    rating: 4.5,
    image: "listing-3",
    tags: ["Shared Kitchen", "Near Uni"],
    managedBy: "Uncle Ben",
    isVerified: false,
    isPopular: false
  },
  {
    id: 4,
    title: "Double Room - Bamburi",
    type: "2 Bedroom",
    county: "Mombasa",
    area: "Bamburi",
    price: 18000,
    vacant: 1,
    soon: 1,
    rating: 4.7,
    image: "listing-4",
    tags: ["Near Beach", "Fresh Air"],
    managedBy: "Coast Rentals",
    isVerified: true,
    isPopular: true
  },
  {
    id: 5,
    title: "Spacious SQ - Ruaka",
    type: "SQ",
    county: "Kiambu",
    area: "Ruaka",
    price: 15000,
    vacant: 1,
    soon: 0,
    rating: 4.6,
    image: "listing-5",
    tags: ["Secure", "Private Entrance"],
    managedBy: "Lifestyle Ltd",
    isVerified: true,
    isPopular: false
  },
  {
    id: 6,
    title: "Studio Loft - Wendani",
    type: "Studio",
    county: "Kiambu",
    area: "Kahawa",
    price: 14000,
    vacant: 0,
    soon: 3,
    rating: 4.4,
    image: "listing-6",
    tags: ["Near KU", "Token Ready"],
    managedBy: "StudentLink",
    isVerified: true,
    isPopular: true
  }
];
