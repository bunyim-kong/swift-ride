"use client";

import { useId, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Button from "../../ui/Button";
import Input from "../../ui/Input";
import { SearchMark } from "../../ui/RideUI";
import type { RideSearch } from "@/services/trips.service";

export type TripSearch = RideSearch;

type TripSearchFormProps = {
  locations: readonly string[];
  initialSearch?: Partial<TripSearch>;
  minimumDate?: string;
  pending?: boolean;
  onSearch: (search: TripSearch) => void;
};

type CitySelectProps = {
  id: string;
  label: string;
  name: string;
  placeholder: string;
  value: string;
  locations: readonly string[];
  errorId?: string;
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
};

function CitySelect({ id, label, name, placeholder, value, locations, errorId, onChange }: CitySelectProps) {
  return (
    <div className="grid min-w-0 gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <div className="relative">
        <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3.5 hidden -translate-y-1/2 text-sm sm:block">⊙</span>
        <select
          id={id} name={name} value={value} onChange={onChange} required
          aria-invalid={Boolean(errorId)} aria-describedby={errorId}
          className="min-h-12 w-full min-w-0 appearance-none rounded-lg border border-ride-border bg-ride-surface pr-5 pl-2 text-sm sm:pr-7 sm:pl-8 font-medium text-ride-forest focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ride-forest"
        >
          <option value="">{placeholder}</option>
          {locations.map((location) => <option key={location}>{location}</option>)}
        </select>
        <span aria-hidden="true" className="pointer-events-none absolute top-[45%] right-2.5 size-1.5 sm:right-3.5 rotate-45 border-r border-b border-ride-muted" />
      </div>
    </div>
  );
}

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
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-2 min-[375px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-3 [&>div:last-child]:col-span-2 min-[375px]:[&>div:last-child]:col-span-1">
          <CitySelect
            id={`${id}-from`} label="From" name="from" placeholder="Departure city" value={from} locations={locations}
            onChange={(event) => { setFrom(event.target.value); setError(""); }}
          />
          <button type="button" aria-label="Swap departure and destination" onClick={swapCities} className="grid h-12 w-10 place-items-center rounded-lg bg-ride-soft text-lg focus-visible:outline-2 focus-visible:outline-ride-forest">
            <span aria-hidden="true">⇄</span>
          </button>
          <CitySelect
            id={`${id}-to`} label="To" name="to" placeholder="Destination city" value={to} locations={locations}
            errorId={error ? `${id}-error` : undefined}
            onChange={(event) => { setTo(event.target.value); setError(""); }}
          />
        </div>

        <Input label="Departure date" name="date" type="date" min={minimumDate} defaultValue={initialSearch?.date} className="min-h-12 bg-ride-surface!" required />
        <Button type="submit" disabled={pending || locations.length < 2} className="min-h-12 gap-2">
          <SearchMark />
          {pending ? "Searching…" : "Search trips"}
        </Button>
      </div>
      {error && <p id={`${id}-error`} role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </form>
  );
}
