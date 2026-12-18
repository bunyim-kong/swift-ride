"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import Button from "../../ui/Button";
import Input from "../../ui/Input";

export type TripSearch = {
  from: string;
  to: string;
  date: string;
};

type TripSearchFormProps = {
  locations: readonly string[];
  initialSearch?: Partial<TripSearch>;
  minimumDate?: string;
  pending?: boolean;
  onSearch: (search: TripSearch) => void;
};

const selectClass = "min-h-12 w-full min-w-0 rounded-lg border border-ride-border bg-ride-surface px-3 text-sm font-medium text-ride-forest focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ride-forest";

export default function TripSearchForm({
  locations,
  initialSearch,
  minimumDate,
  pending = false,
  onSearch,
}: TripSearchFormProps) {
  const id = useId();
  const [error, setError] = useState("");
  const [from, setFrom] = useState(initialSearch?.from ?? "");
  const [to, setTo] = useState(initialSearch?.to ?? "");

  function swapCities() {
    setFrom(to);
    setTo(from);
    setError("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const date = String(form.get("date") ?? "");

    if (from === to) {
      setError("Choose a different destination.");
      return;
    }

    setError("");
    onSearch({ from, to, date });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[18px] border border-ride-border bg-white px-4 py-5 shadow-[0_12px_25px_#17392e12] sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-2xl font-bold tracking-tight">Find your ride</h2>
        <span className="rounded-full bg-ride-light px-3 py-1 text-xs font-semibold">One way</span>
      </div>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_auto] lg:items-end">
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-2 sm:gap-3">
          <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
            From
            <select name="from" value={from} onChange={(event) => { setFrom(event.target.value); setError(""); }} required className={selectClass}>
              <option value="">Departure city</option>
              {locations.map((location) => <option key={location}>{location}</option>)}
            </select>
          </label>
          <button type="button" aria-label="Swap departure and destination" onClick={swapCities} className="grid h-12 w-10 place-items-center rounded-lg bg-ride-soft text-lg focus-visible:outline-2 focus-visible:outline-ride-forest">
            <span aria-hidden="true">⇄</span>
          </button>
          <label className="grid min-w-0 gap-1.5 text-sm font-semibold">
            To
            <select
              name="to"
              value={to}
              onChange={(event) => { setTo(event.target.value); setError(""); }}
              required
              aria-invalid={Boolean(error)}
              aria-describedby={error ? id : undefined}
              className={selectClass}
            >
              <option value="">Destination city</option>
              {locations.map((location) => <option key={location}>{location}</option>)}
            </select>
          </label>
        </div>

        <Input label="Departure date" name="date" type="date" min={minimumDate} defaultValue={initialSearch?.date} className="min-h-12 bg-ride-surface!" required />
        <Button type="submit" disabled={pending || locations.length < 2} className="min-h-12 gap-2">
          <span aria-hidden="true" className="relative mr-0.5 size-[10px] rounded-full border border-current after:absolute after:top-[7px] after:left-[7px] after:h-px after:w-1 after:rotate-45 after:bg-current" />
          {pending ? "Searching…" : "Search trips"}
        </Button>
      </div>
      {error && <p id={id} role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </form>
  );
}
