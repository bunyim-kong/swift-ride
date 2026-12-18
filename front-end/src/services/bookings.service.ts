import { api } from "./api-client";
import { tripTimestamp } from "./trips.service";
import type { Trip, TripSeat } from "./trips.service";

export type Account = { id: number; name: string; email: string; role: "USER" | "ADMIN" };
export type Booking = {
  id: number;
  bookNumber: string;
  status: "BOOKED" | "CANCEL";
  totalAmount: number;
  user: Account;
  trip: Trip;
  passengers: { id: number; name: string; seat: TripSeat | null; ticketNumber: string | null }[];
  payments: { id: number; status: "PENDING" | "PAID" | "DONE" }[];
};

export function reserve(tripId: number, seatIds: number[], passengerName: string) {
  return api<Booking>("/bookings/reserve", {
    method: "POST",
    body: JSON.stringify({ tripId, seatIds, passengerName }),
  });
}

export function cancelBooking(bookingId: number) {
  return api<Booking>(`/bookings/${bookingId}/cancel`, { method: "POST" });
}

export function isPaid(booking: Booking) {
  return booking.payments.some(({ status }) => status === "PAID" || status === "DONE");
}

export function isUpcoming(booking: Booking) {
  return booking.status === "BOOKED" && tripTimestamp(booking.trip.departureAt) > Date.now();
}

export function bookingSeats(booking: Booking) {
  return booking.passengers.flatMap(({ seat }) => seat ? [seat.seatNumber] : []);
}
