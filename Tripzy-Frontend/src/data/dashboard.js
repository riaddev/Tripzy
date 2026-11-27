import { packages } from "./packages.js";
import { destinations } from "./destinations.js";

/*
 * DEMO DATA ONLY.
 * This project has no Laravel/API integration. These records are generated for
 * preview purposes so the dashboard can show real flows (countdown, details,
 * itinerary, ticket download). Replace this module with API-backed data later.
 */
const DAY = 24 * 60 * 60 * 1000;
const fromToday = offset => new Date(Date.now() + offset * DAY).toISOString().slice(0, 10);

export const bookings = [
  {
    reference: "TZ-1048",
    destination: packages[0].name,
    location: "Rangamati, Bangladesh",
    image: packages[0].image,
    startDate: fromToday(4),
    endDate: fromToday(6),
    status: "Confirmed",
    travelers: 2,
    note: "Hill-view cottage · Pickup 6:30am from Rangamati",
    itinerary: [
      { time: "Day 1 · 06:30", title: "Pickup & drive to Sajek" },
      { time: "Day 1 · 15:00", title: "Check in, valley viewpoint" },
      { time: "Day 2 · 08:00", title: "Sunrise walk & local breakfast" },
      { time: "Day 3 · 11:00", title: "Checkout & return" },
    ],
  },
  {
    reference: "TZ-1062",
    destination: packages[1].name,
    location: "Chattogram, Bangladesh",
    image: packages[1].image,
    startDate: fromToday(22),
    endDate: fromToday(23),
    status: "Pending",
    travelers: 4,
    note: "Sea-view rooms · Awaiting hotel confirmation",
    itinerary: [
      { time: "Day 1 · 09:00", title: "Departure & coastal drive" },
      { time: "Day 1 · 14:00", title: "Beach walk, check in" },
      { time: "Day 2 · 07:00", title: "Sunrise at the shore" },
    ],
  },
  {
    reference: "TZ-0921",
    destination: packages[2].name,
    location: "Bandarban, Bangladesh",
    image: packages[2].image,
    startDate: fromToday(-33),
    endDate: fromToday(-31),
    status: "Completed",
    travelers: 2,
    note: "Guide: Karim · Reviewed 5 stars",
    itinerary: [],
  },
  {
    reference: "TZ-0874",
    destination: packages[1].name,
    location: "Sylhet, Bangladesh",
    image: packages[1].image,
    startDate: fromToday(-78),
    endDate: fromToday(-76),
    status: "Completed",
    travelers: 1,
    note: "Tea gardens and a slow weekend",
    itinerary: [],
  },
  {
    reference: "TZ-0790",
    destination: packages[0].name,
    location: "Rangamati, Bangladesh",
    image: packages[0].image,
    startDate: fromToday(-129),
    endDate: fromToday(-128),
    status: "Cancelled",
    travelers: 2,
    note: "Refunded before departure",
    itinerary: [],
  },
];

export const savedPlaces = destinations.map((place, index) => ({
  id: `place-${index + 1}`,
  name: place.name,
  location: place.location,
  tag: place.tag,
  image: place.image,
}));
