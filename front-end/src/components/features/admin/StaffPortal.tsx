"use client";

import { useApi } from "@/lib/use-api";
import { bookingSeats, isPaid } from "@/services/bookings.service";
import type { Account, Booking } from "@/services/bookings.service";
import { originOf, tripTime } from "@/services/trips.service";
import type { Bus, Trip } from "@/services/trips.service";
import { Notice, PillLink } from "@/components/ui/RideUI";
import Dashboard from "./Dashboard";

export default function StaffPortal() {
  const session = useApi<Account>("/session");
  const staff = session.data?.role === "ADMIN";
  const trips = useApi<Trip[]>(staff ? "/trips/search" : null);
  const bookings = useApi<Booking[]>(staff ? "/bookings" : null);
  const buses = useApi<Bus[]>(staff ? "/buses" : null);

  if (session.unauthorized) return <PillLink href="/sign-in?next=%2Fadmin">Sign in with a staff account</PillLink>;
  if (session.error) return <Notice error retry={session.retry}>{session.error.message}</Notice>;
  if (session.data && !staff) return <Notice>This portal is available to SwiftRide staff.</Notice>;

  const failure = [trips, bookings, buses].find((resource) => resource.error);
  if (failure) return <Notice error retry={failure.retry}>{failure.error?.message}</Notice>;
  if (!trips.data || !bookings.data || !buses.data) return <Notice>Loading the staff dashboard…</Notice>;

  const confirmed = bookings.data.filter((booking) => booking.status === "BOOKED");
  const upcoming = trips.data;
  return (
    <Dashboard
      upcomingDepartures={upcoming.length}
      confirmedBookings={confirmed.length}
      stationPaymentsDue={confirmed.filter((booking) => !isPaid(booking)).length}
      activeBuses={buses.data.filter((bus) => bus.status === "ACTIVE").length}
      departures={upcoming.slice(0, 8).map((trip) => ({ id: trip.id, time: tripTime(trip.departureAt), route: `${originOf(trip)} → ${trip.route.destination}` }))}
      bookings={bookings.data.slice(0, 8).map((booking) => ({
        id: booking.id, reference: booking.bookNumber, seats: bookingSeats(booking).join(", "),
        status: booking.status === "BOOKED" ? "Confirmed" : "Cancelled",
      }))}
    />
  );
}
