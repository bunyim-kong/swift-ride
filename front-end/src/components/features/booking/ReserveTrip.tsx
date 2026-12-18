"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useApi } from "@/lib/use-api";
import { ApiError, errorMessage } from "@/services/api-client";
import { reserve } from "@/services/bookings.service";
import type { Account } from "@/services/bookings.service";
import { defaultSearch, originOf, searchHref, tripDate, tripName, tripTime } from "@/services/trips.service";
import type { Trip, TripSeat } from "@/services/trips.service";
import { Notice, PageHeading, PillLink } from "@/components/ui/RideUI";
import SeatPicker from "@/components/features/seats/SeatPicker";
import PassengerDetails from "./PassengerDetails";

export default function ReserveTrip() {
  const { id } = useParams<{ id: string }>();
  return <Reservation key={id} id={id} />;
}

function Reservation({ id }: { id: string }) {
  const router = useRouter();
  const query = useSearchParams();
  const resultsHref = searchHref({
    from: query.get("from") || defaultSearch.from,
    to: query.get("to") || defaultSearch.to,
    date: query.get("date") || "",
  });
  const validId = /^\d+$/.test(id) && Number.isSafeInteger(Number(id)) && Number(id) > 0;
  const trip = useApi<Trip>(validId ? `/trips/${id}` : null);
  const seats = useApi<TripSeat[]>(validId ? `/trips/${id}/seats` : null);
  const session = useApi<Account>("/session");
  const [selected, setSelected] = useState(() => new Set(
    (query.get("selected") ?? "").split(",").map(Number).filter((seat) => seat > 0 && Number.isSafeInteger(seat)).slice(0, 12),
  ));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const selectedSeats = seats.data?.filter((seat) => seat.available && selected.has(seat.id)) ?? [];
  const signInQuery = new URLSearchParams(query);
  if (selectedSeats.length) signInQuery.set("selected", selectedSeats.map((seat) => seat.id).join(","));
  else signInQuery.delete("selected");
  const signInHref = `/sign-in?next=${encodeURIComponent(`/trips/${id}?${signInQuery}`)}`;

  async function confirm(passengerName: string) {
    setPending(true);
    setError("");
    try {
      await reserve(Number(id), selectedSeats.map(({ id }) => id), passengerName);
      router.push("/bookings?reserved=1");
    } catch (failure) {
      setError(errorMessage(failure));
      setPending(false);
      if (failure instanceof ApiError && failure.status === 409) seats.retry();
      if (failure instanceof ApiError && failure.status === 401) session.retry();
    }
  }

  const journey = trip.data;
  return (
    <>
      <Link href={resultsHref} className="mb-6 inline-block text-sm font-semibold hover:underline">← Back to departures</Link>
      <PageHeading tag="Your journey" title="Reserve your seats" description="Select your seats and enter passenger details." />
      {!validId && <Notice error>This trip could not be found.</Notice>}
      {trip.loading && <Notice>Loading your journey…</Notice>}
      {trip.error && <Notice retry={trip.retry} error>{trip.error.message}</Notice>}
      {journey && (
        <div className="grid items-start gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {seats.loading && <Notice>Loading seat availability…</Notice>}
            {seats.error && <Notice error retry={seats.retry}>{seats.error.message}</Notice>}
            {seats.data && (
              <SeatPicker
                trip={{
                  title: tripName(journey),
                  routeAndTime: `${originOf(journey)} → ${journey.route.destination} · ${tripDate(journey.departureAt)} · ${tripTime(journey.departureAt)} – ${tripTime(journey.arriveAt)}`,
                  stops: [originOf(journey), ...journey.route.stops.map((stop) => stop.name), journey.route.destination],
                }}
                seats={seats.data}
                selectedIds={selectedSeats.map((seat) => seat.id)}
                onChange={(ids) => { setSelected(new Set(ids)); setError(""); }}
              />
            )}
          </div>
          <div className="grid gap-3">
            {session.error && !session.unauthorized && <Notice error retry={session.retry}>{session.error.message}</Notice>}
            <PassengerDetails
              seats={selectedSeats.map(({ seatNumber }) => seatNumber)} pricePerSeat={journey.price}
              email={session.data?.email} readOnlyEmail onConfirm={({ name }) => void confirm(name)} pending={pending}
              error={error} allowReservation={Boolean(session.data)}
              signInHref={session.unauthorized ? signInHref : undefined}
            />
          </div>
        </div>
      )}
      {trip.error && <PillLink href={resultsHref} className="mt-4">Find another trip</PillLink>}
    </>
  );
}
