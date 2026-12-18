"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useApi } from "@/lib/use-api";
import { api, errorMessage } from "@/services/api-client";
import { bookingSeats, cancelBooking, isPaid, isUpcoming } from "@/services/bookings.service";
import type { Account, Booking } from "@/services/bookings.service";
import { originOf, tripDate, tripName, tripTime } from "@/services/trips.service";
import Button from "@/components/ui/Button";
import { Notice, PillLink } from "@/components/ui/RideUI";
import BookingSummary from "./BookingSummary";

const filters = ["All bookings", "Upcoming", "History"] as const;

export default function MyBookings() {
  const router = useRouter();
  const params = useSearchParams();
  const session = useApi<Account>("/session");
  const bookings = useApi<Booking[]>(session.data ? "/bookings" : null);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All bookings");
  const [updated, setUpdated] = useState<Map<number, Booking>>(new Map());
  const [confirmId, setConfirmId] = useState<number>();
  const [pending, setPending] = useState<number>();
  const [downloading, setDownloading] = useState<number>();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function cancel(id: number) {
    setError("");
    setPending(id);
    try {
      const booking = await cancelBooking(id);
      setUpdated((current) => new Map(current).set(id, booking));
      setConfirmId(undefined);
      setMessage("Reservation cancelled.");
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setPending(undefined);
    }
  }

  async function ticket(booking: Booking) {
    setError("");
    setDownloading(booking.id);
    try {
      const { downloadTicket } = await import("@/lib/download-ticket");
      await downloadTicket(booking);
    } catch (failure) {
      setError(errorMessage(failure));
    } finally {
      setDownloading(undefined);
    }
  }

  async function signOut() {
    try {
      await api("/session", { method: "DELETE" });
      window.dispatchEvent(new Event("swiftride-session"));
      router.replace("/sign-in");
    } catch (failure) {
      setError(errorMessage(failure));
    }
  }

  const visible = bookings.data
    ?.filter((booking) => booking.user.id === session.data?.id)
    .map((booking) => updated.get(booking.id) ?? booking)
    .filter((booking) => filter === "All bookings" || isUpcoming(booking) === (filter === "Upcoming"));

  return (
    <>
      <div className="flex flex-wrap gap-3">
        <PillLink href="/#find-your-ride" accent="secondary" className="min-w-[190px]">Find another trip</PillLink>
        {session.data && <Button variant="secondary" onClick={() => void signOut()}>Sign out</Button>}
      </div>
      {(session.unauthorized || bookings.unauthorized) ? (
        <div className="mt-7 rounded-[18px] border border-ride-border bg-white p-6">
          <h2 className="text-2xl font-bold">Sign in to see your bookings</h2>
          <PillLink href="/sign-in?next=%2Fbookings" className="mt-4">Sign in</PillLink>
        </div>
      ) : (
        <div className="mt-7 grid gap-6">
          {session.error && <Notice retry={session.retry} error>{session.error.message}</Notice>}
          {bookings.error && <Notice retry={bookings.retry} error>{bookings.error.message}</Notice>}
          {(session.loading || bookings.loading) && <Notice>Loading your bookings…</Notice>}
          {error && <Notice error>{error}</Notice>}
          {session.data && (message || params.get("reserved") === "1") && (
            <p role="status" className="rounded-xl bg-ride-light px-4 py-3 font-medium">{message || "Reservation confirmed. You can download your ticket below."}</p>
          )}
          {visible && (
            <div className="flex flex-wrap gap-3 sm:gap-6" aria-label="Filter bookings">
              {filters.map((item) => <Button
                key={item} aria-pressed={filter === item} variant={filter === item ? "primary" : "secondary"}
                className="min-w-28 sm:min-w-[140px]" onClick={() => { setFilter(item); setConfirmId(undefined); }}
              >{item}</Button>)}
            </div>
          )}
          {visible?.length === 0 && (
            <section className="rounded-[18px] border border-ride-border bg-white p-6">
              <h2 className="text-2xl font-bold">{filter === "All bookings" ? "No bookings yet" : filter === "Upcoming" ? "No upcoming bookings" : "No past bookings"}</h2>
              <p className="mt-2 text-ride-muted">Your reservations will appear here.</p>
              <PillLink href="/#find-your-ride" accent="secondary" className="mt-3 min-w-[150px]">Find a trip</PillLink>
            </section>
          )}
          {visible?.map((booking) => {
            const trip = booking.trip;
            const paid = isPaid(booking);
            return (
              <div key={booking.id}>
                <BookingSummary
                  origin={originOf(trip)} destination={trip.route.destination}
                  departure={`${tripDate(trip.departureAt)} · ${tripTime(trip.departureAt)} – ${tripTime(trip.arriveAt)}`}
                  seats={bookingSeats(booking)} total={booking.totalAmount} tripName={tripName(trip)}
                  reference={booking.bookNumber} status={booking.status} paid={paid}
                  onDownload={booking.status === "BOOKED" ? () => void ticket(booking) : undefined}
                  downloading={downloading === booking.id}
                  onCancel={!paid && isUpcoming(booking) ? () => setConfirmId(booking.id) : undefined}
                  pending={pending !== undefined}
                />
                {confirmId === booking.id && (
                  <div role="group" aria-label="Confirm cancellation" className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-ride-border bg-white p-4">
                    <p className="mr-auto">Cancel this reservation and release your seats?</p>
                    <Button variant="secondary" disabled={pending !== undefined} onClick={() => setConfirmId(undefined)}>Keep reservation</Button>
                    <Button disabled={pending !== undefined} onClick={() => void cancel(booking.id)}>{pending ? "Cancelling…" : "Confirm cancellation"}</Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
