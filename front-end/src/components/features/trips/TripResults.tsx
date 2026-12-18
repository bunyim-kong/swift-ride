"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useApi } from "@/lib/use-api";
import {
  defaultSearch, durationOf, originOf, priceLabel, searchQuery, tripDate, tripName, tripTime,
} from "@/services/trips.service";
import type { Trip, TripSeat } from "@/services/trips.service";
import Button from "@/components/ui/Button";
import { Notice, PillLink, SearchMark } from "@/components/ui/RideUI";
import RideSearchForm from "./RideSearchForm";

const batchSize = 12;

function TripCard({ trip, query }: { trip: Trip; query: string }) {
  const seats = useApi<TripSeat[]>(`/trips/${trip.id}/seats`);
  const available = seats.data?.filter((seat) => seat.available).length;
  const via = trip.route.stops.map((stop) => stop.name).join(", ");

  return (
    <article className="rounded-[18px] border border-ride-border bg-white px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-ride-border pb-4">
        <div className="flex min-w-0 items-center gap-4">
          <Image src="/images/coach-thumbnail.webp" width={112} height={70} alt="" className="h-[70px] w-24 rounded-lg object-cover sm:w-28" unoptimized />
          <div className="min-w-0">
            <h2 className="text-xl font-bold tracking-tight sm:text-[23px]">{tripName(trip)}</h2>
            {via && <p className="text-sm text-ride-muted sm:text-base">Via {via}</p>}
          </div>
        </div>
        {available !== undefined && <span className="min-w-36 rounded-full border border-ride-border bg-ride-light px-4 py-2 text-center text-xs font-semibold">{available ? `${available} ${available === 1 ? "seat" : "seats"} left` : "Sold out"}</span>}
      </div>
      <div className="grid gap-4 pt-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end sm:gap-8">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 sm:gap-6">
          <div>
            <p className="text-xs font-semibold text-ride-muted uppercase">Departure</p>
            <p className="text-[clamp(1.5rem,4vw,2rem)] font-bold tabular-nums">{tripTime(trip.departureAt)}</p>
            <p className="text-sm text-ride-muted">{originOf(trip)}</p>
            <p className="text-xs text-ride-muted">{tripDate(trip.departureAt)}</p>
          </div>
          <div className="flex items-center gap-2 before:h-px before:flex-1 before:bg-ride-border after:h-px after:flex-1 after:bg-ride-border">
            <span className="whitespace-nowrap rounded-full bg-ride-light px-2 py-1.5 text-xs font-semibold sm:px-4">{durationOf(trip)}</span>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold text-ride-muted uppercase">Arrival</p>
            <p className="text-[clamp(1.5rem,4vw,2rem)] font-bold tabular-nums">{tripTime(trip.arriveAt)}</p>
            <p className="text-sm text-ride-muted">{trip.route.destination}</p>
            {trip.arriveAt.slice(0, 10) !== trip.departureAt.slice(0, 10) && <p className="text-xs text-ride-muted">{tripDate(trip.arriveAt)}</p>}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 sm:grid sm:min-w-[172px] sm:text-right">
          <p className="text-2xl leading-tight font-bold">{priceLabel(trip.price)}</p>
          {available === 0
            ? <Button disabled className="min-h-[50px]">Sold out</Button>
            : <PillLink href={`/trips/${trip.id}?${query}`} className="min-h-[50px]"><SearchMark /> Book now <span aria-hidden="true">→</span></PillLink>}
        </div>
      </div>
    </article>
  );
}

function DepartureList({ query }: { query: string }) {
  const [limit, setLimit] = useState(batchSize);
  const trips = useApi<Trip[]>(`/trips/search?${query}`);
  return (
    <>
      <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight sm:text-[28px]">
          {new URLSearchParams(query).get("from")} → {new URLSearchParams(query).get("to")}
        </h2>
        {trips.data && <span className="rounded-full bg-ride-light px-3 py-1.5 text-xs font-semibold">{trips.data.length} {trips.data.length === 1 ? "departure" : "departures"}</span>}
      </div>
      {trips.loading && <Notice>Loading departures…</Notice>}
      {trips.error && <Notice retry={trips.retry} error>{trips.error.message}</Notice>}
      {trips.data?.length === 0 && <Notice>No departures for this route and date. Try another date or destination.</Notice>}
      <div className="grid gap-6">{trips.data?.slice(0, limit).map((trip) => <TripCard key={trip.id} trip={trip} query={query} />)}</div>
      {trips.data && trips.data.length > limit && <Button variant="secondary" className="mt-5" onClick={() => setLimit((value) => value + batchSize)}>Show more departures</Button>}
    </>
  );
}

export default function TripResults() {
  const params = useSearchParams();
  const search = {
    from: params.get("from")?.trim() || defaultSearch.from,
    to: params.get("to")?.trim() || defaultSearch.to,
    date: params.get("date") ?? "",
  };
  const query = searchQuery(search);

  return <><RideSearchForm key={query} search={search} /><DepartureList key={query} query={query} /></>;
}
