"use client";

import type { FormEvent } from "react";
import Button from "../../ui/Button";
import Input from "../../ui/Input";

export type PassengerContact = { name: string; email: string };

type PassengerDetailsProps = {
  seats: readonly string[];
  pricePerSeat: number;
  email?: string;
  pending?: boolean;
  error?: string;
  onConfirm: (contact: PassengerContact) => void;
};

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  currencyDisplay: "code",
});

export default function PassengerDetails({ seats, pricePerSeat, email, pending, error, onConfirm }: PassengerDetailsProps) {
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("passengerName") ?? "").trim();
    if (seats.length > 0 && name) onConfirm({ name, email: String(form.get("email") ?? "").trim() });
  }

  return (
    <form onSubmit={submit} className="grid gap-[18px] rounded-[18px] border border-ride-border bg-white p-4 sm:p-7">
      <h2 className="text-2xl font-bold">Passenger details</h2>
      <Input label="Lead passenger" name="passengerName" placeholder="Full name" autoComplete="name" maxLength={100} required />
      <Input label="Contact email" name="email" type="email" defaultValue={email} placeholder="you@example.com" autoComplete="email" required />
      <fieldset className="grid gap-4">
        <legend className="mb-4 font-semibold">Payment method</legend>
        <label className="flex min-h-[50px] items-center gap-2 rounded-lg border border-ride-border bg-ride-light px-4">
          <input name="paymentMethod" value="CASH" type="radio" defaultChecked className="accent-ride-forest" /> Pay at station
        </label>
        <label className="flex min-h-[50px] items-center gap-2 rounded-lg border border-ride-border px-4 text-ride-muted">
          <input name="paymentMethod" value="ONLINE" type="radio" disabled /> Pay online
        </label>
      </fieldset>
      <div className="grid gap-4 border-t border-ride-border pt-4">
        <p className="text-sm text-ride-muted">
          {seats.length > 0 ? seats.join(", ") : "No seats selected"} · {currency.format(pricePerSeat)} per seat
        </p>
        <p aria-live="polite" className="text-[26px] leading-tight font-bold">Total {currency.format(seats.length * pricePerSeat)}</p>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <Button type="submit" variant="accent" disabled={seats.length === 0 || pending} className="min-h-[46px]">
          {pending ? "Reserving…" : "Confirm reservation"}
        </Button>
      </div>
    </form>
  );
}
