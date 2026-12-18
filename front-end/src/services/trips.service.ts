export type RideSearch = { from: string; to: string; date: string };
export type Route = {
  id: number;
  name: string;
  destination: string;
  location: { name: string; province: string } | null;
  stops: { id: number; name: string }[];
};

export type Bus = { id: number; status: "ACTIVE" | "MAINTENANCE" | "INACTIVE" | null };

export type Trip = {
  id: number;
  title: string | null;
  departureAt: string;
  arriveAt: string;
  price: number;
  bus: Bus;
  route: Route;
};

export type TripSeat = {
  id: number;
  seatNumber: string;
  seatRow: number;
  seatColumn: number;
  available: boolean;
};

export const defaultSearch: RideSearch = { from: "Phnom Penh", to: "Siem Reap", date: "" };
export const suggestedCities = ["Phnom Penh", "Siem Reap", "Kampot", "Sihanoukville", "Battambang"];

export function searchQuery(search: RideSearch) {
  const query = new URLSearchParams({ from: search.from, to: search.to });
  if (search.date) query.set("date", search.date);
  return query.toString();
}

export function searchHref(search: RideSearch) {
  return `/trips?${searchQuery(search)}`;
}

export function cambodiaDate() {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Phnom_Penh",
    year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts();
  const value = (type: string) => parts.find((part) => part.type === type)?.value;
  return `${value("year")}-${value("month")}-${value("day")}`;
}

export function tripTimestamp(time: string) {
  return Date.parse(`${time}+07:00`);
}

export function tripTime(time: string) {
  return time.slice(11, 16);
}

export function tripDate(time: string) {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Phnom_Penh", dateStyle: "long",
  }).format(tripTimestamp(time));
}

export function originOf(trip: Trip) {
  return trip.route.location?.name || "Departure station";
}

export function tripName(trip: Trip) {
  return trip.title || trip.route.name;
}

export function durationOf(trip: Trip) {
  const minutes = Math.round((tripTimestamp(trip.arriveAt) - tripTimestamp(trip.departureAt)) / 60000);
  return [minutes >= 60 && `${Math.floor(minutes / 60)}h`, minutes % 60 > 0 && `${minutes % 60}m`]
    .filter(Boolean).join(" ");
}

const usd = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", currencyDisplay: "code",
});

export function priceLabel(amount: number) {
  return usd.format(amount);
}
