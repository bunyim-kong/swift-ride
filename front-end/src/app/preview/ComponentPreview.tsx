"use client";

import { useState } from "react";
import Dashboard from "../../components/features/admin/Dashboard";
import SignInForm from "../../components/features/auth/SignInForm";
import BookingSummary from "../../components/features/booking/BookingSummary";
import PassengerDetails from "../../components/features/booking/PassengerDetails";
import SeatPicker from "../../components/features/seats/SeatPicker";
import TripSearchForm from "../../components/features/trips/TripSearchForm";
import type { TripSearch } from "../../components/features/trips/TripSearchForm";

const locations = ["Phnom Penh", "Siem Reap", "Kampot", "Sihanoukville", "Battambang"];
const takenSeats = new Set(["A4", "B3", "C2", "D1", "F4", "G3", "H2"]);
const seats = Array.from({ length: 32 }, (_, index) => {
  const seatRow = Math.floor(index / 4) + 1;
  const seatColumn = index % 4 + 1;
  const seatNumber = `${"ABCDEFGH"[seatRow - 1]}${seatColumn}`;

  return { id: index + 1, seatRow, seatColumn, seatNumber, available: !takenSeats.has(seatNumber) };
});

const pricePerSeat = 15;
const tripName = "Mekong Express 1";
const tripTime = "07:00 – 12:35";
const initialSearch: TripSearch = { from: "Phnom Penh", to: "Siem Reap", date: "" };
const sampleBooking = { trip: initialSearch, seats: ["A1", "A2"], status: "BOOKED" as "BOOKED" | "CANCEL" };

export default function ComponentPreview() {
  const [search, setSearch] = useState(initialSearch);
  const [selectedIds, setSelectedIds] = useState([1, 2]);
  const [booking, setBooking] = useState(sampleBooking);
  const [message, setMessage] = useState("");
  const [signInMessage, setSignInMessage] = useState("");
  const selectedSeats = seats.filter(({ id }) => selectedIds.includes(id)).map(({ seatNumber }) => seatNumber);
  const route = `${search.from} → ${search.to}`;
  const tripStops = search.from === "Phnom Penh" && search.to === "Siem Reap"
    ? [search.from, "Kampong Thom", search.to]
    : [search.from, search.to];

  return (
    <main className="mx-auto grid w-full max-w-[1272px] flex-1 gap-12 px-4 pt-10 pb-16 sm:pt-14">
      <section id="trips" aria-labelledby="preview-title" className="grid scroll-mt-6 gap-6">
        <div>
          <h1 id="preview-title" className="text-[clamp(2rem,5vw,3rem)] leading-tight font-bold tracking-tight">
            Component preview
          </h1>
          <p className="mt-2 text-ride-muted">Sample data for trying the SwiftRide components.</p>
        </div>
        <TripSearchForm locations={locations} initialSearch={initialSearch} onSearch={setSearch} />
        {search.date && <p role="status" className="text-sm text-ride-muted">{route} · {search.date}</p>}
      </section>

      <section aria-labelledby="preview-seats-title" className="grid gap-5">
        <h2 id="preview-seats-title" className="text-3xl font-bold tracking-tight">Reserve your seats</h2>
        <div className="grid items-start gap-6 lg:grid-cols-[7fr_5fr]">
          <SeatPicker seats={seats} selectedIds={selectedIds} onChange={setSelectedIds} trip={{ title: tripName, routeAndTime: `${route} · ${tripTime}`, stops: tripStops }} />
          <div>
            <PassengerDetails
              seats={selectedSeats}
              pricePerSeat={pricePerSeat}
              onConfirm={({ name }) => {
                setBooking({ trip: search, seats: selectedSeats, status: "BOOKED" });
                setMessage(`Preview reservation confirmed for ${name}.`);
              }}
            />
            {message && <p role="status" className="mt-3 font-medium">{message}</p>}
          </div>
        </div>
      </section>

      <section id="booking" className="grid scroll-mt-6 gap-4">
        <h2 className="text-3xl font-bold tracking-tight">My bookings</h2>
        <BookingSummary
          origin={booking.trip.from}
          destination={booking.trip.to}
          departure={`${booking.trip.date || "10 December 2026"} · ${tripTime}`}
          seats={booking.seats}
          tripName={tripName}
          reference="SR-2026-001"
          total={booking.seats.length * pricePerSeat}
          status={booking.status}
          onCancel={() => setBooking({ ...booking, status: "CANCEL" })}
        />
      </section>

      <div id="sign-in" className="scroll-mt-6">
        <SignInForm registerHref="" onSignIn={() => setSignInMessage("Preview only. No account was signed in.")} />
        {signInMessage && <p role="status" className="mt-3 text-center text-sm text-ride-muted">{signInMessage}</p>}
      </div>

      <div id="staff" className="scroll-mt-6">
        <Dashboard
          upcomingDepartures={12}
          confirmedBookings={48}
          stationPaymentsDue={16}
          activeBuses={8}
          departures={[
            { id: 1, time: "07:00", route: "Phnom Penh → Siem Reap" },
            { id: 2, time: "09:00", route: "Phnom Penh → Battambang" },
          ]}
          bookings={[{ id: 1, reference: "SR-2026-001", seats: booking.seats.join(", "), status: booking.status === "BOOKED" ? "Confirmed" : "Cancelled" }]}
        />
      </div>
    </main>
  );
}
