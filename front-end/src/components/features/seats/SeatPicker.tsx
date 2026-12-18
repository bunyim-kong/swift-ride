"use client";

import { useId } from "react";

export type TripSeat = {
  id: number;
  seatNumber: string;
  seatRow: number;
  seatColumn: number;
  available: boolean;
};

type SeatPickerProps = {
  seats: readonly TripSeat[];
  selectedIds: readonly number[];
  onChange: (selectedIds: number[]) => void;
  maxSeats?: number;
  trip?: { title: string; routeAndTime: string; stops?: readonly string[] };
};

export default function SeatPicker({ seats, selectedIds, onChange, maxSeats = 12, trip }: SeatPickerProps) {
  const titleId = useId();
  const availableSeats = new Set(seats.filter((seat) => seat.available).map((seat) => seat.id));
  const selection = new Set(selectedIds.filter((id) => availableSeats.has(id)));
  const orderedSeats = [...seats].sort((a, b) => a.seatRow - b.seatRow || a.seatColumn - b.seatColumn);
  const columnCount = Math.max(1, ...seats.map((seat) => seat.seatColumn));
  const aisleAfter = Math.ceil(columnCount / 2);
  const hasAisle = columnCount > 1;
  const seatColumn = "minmax(2.75rem, 3rem)";
  const columns = hasAisle
    ? `repeat(${aisleAfter}, ${seatColumn}) 1.125rem repeat(${columnCount - aisleAfter}, ${seatColumn})`
    : seatColumn;

  function toggleSeat(id: number) {
    if (!availableSeats.has(id)) return;

    if (selection.has(id)) {
      onChange([...selection].filter((selectedId) => selectedId !== id));
    } else if (selection.size < maxSeats) {
      onChange([...selection, id]);
    }
  }

  return (
    <section aria-labelledby={titleId} className="rounded-[18px] border border-ride-border bg-white p-4 sm:p-7">
      {trip && (
        <div className="mb-4 border-b border-ride-border pb-4">
          <p className="text-2xl font-bold">{trip.title}</p>
          <p className="mt-3 text-ride-muted">{trip.routeAndTime}</p>
          {trip.stops && (
            <ol aria-label="Route stops" className="mt-4 flex flex-wrap items-center gap-2 text-sm text-ride-muted">
              {trip.stops.map((stop, index) => (
                <li className="flex items-center gap-2" key={`${index}-${stop}`}>
                  {index > 0 && <span aria-hidden="true" className="h-px w-5 bg-current opacity-60" />}
                  {stop}
                </li>
              ))}
            </ol>
          )}
        </div>
      )}
      <h2 id={titleId} className="text-2xl font-bold">Choose your seats</h2>
      {seats.length === 0 ? (
        <p className="mt-3 text-sm text-ride-muted">No seats are listed for this trip.</p>
      ) : (
        <>
          <div className="mt-4 overflow-x-auto rounded-[14px] bg-ride-canvas px-2 py-3">
            <p className="mb-2 text-center text-xs font-semibold text-ride-muted uppercase">Front of coach</p>
            <div className="mx-auto grid w-max gap-2" style={{ gridTemplateColumns: columns }}>
              {orderedSeats.map((seat) => {
                const selected = selection.has(seat.id);
                const unavailable = !seat.available;
                let color = "bg-ride-light text-ride-forest hover:outline hover:outline-ride-forest";
                if (selected) color = "bg-ride-forest text-white";
                if (unavailable) color = "bg-ride-unavailable text-ride-forest";

                return (
                  <button
                    key={seat.id}
                    type="button"
                    aria-label={`Seat ${seat.seatNumber}${unavailable ? ", taken" : ""}`}
                    aria-pressed={selected}
                    disabled={unavailable || (!selected && selection.size >= maxSeats)}
                    onClick={() => toggleSeat(seat.id)}
                    className={`min-h-11 rounded-[9px] px-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ride-forest disabled:cursor-not-allowed ${color}`}
                    style={{ gridRow: seat.seatRow, gridColumn: seat.seatColumn + (hasAisle && seat.seatColumn > aisleAfter ? 1 : 0) }}
                  >
                    {seat.seatNumber}
                  </button>
                );
              })}
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-ride-muted">
            Dark green = selected · Light green = available<br />Gray = taken
          </p>
          <p aria-live="polite" className="sr-only">
            {selection.size} of {maxSeats} seats selected
          </p>
        </>
      )}
    </section>
  );
}
