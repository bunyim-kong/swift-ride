"use client";

import { useState } from "react";
import Icon from "./Icon";

export default function SearchForm() {
  const [from, setFrom] = useState("Phnom Penh");
  const [to, setTo] = useState("Siem Reap");

  const swapLocations = () => {
    setFrom(to);
    setTo(from);
  };

  return (
    <section className="rounded-[15px] border border-[#dfe4d9] bg-white px-5 pt-[19px] pb-[17px] shadow-[0_8px_20px_rgba(31,54,39,0.06)] max-[620px]:px-[14px] max-[620px]:py-4">
      {/* Form Header */}
      <div className="mb-[14px] flex items-center justify-between">
        <h2 className="text-xl font-extrabold tracking-[-0.7px] text-[#183d31]">
          Find your ride
        </h2>

        <span className="rounded-full bg-[#e8efdf] px-[11px] py-[5px] text-[10px] font-bold text-[#31523b]">
          One way
        </span>
      </div>

      {/* Search Fields */}
      <form
        action="/trips"
        method="GET"
        className="grid grid-cols-[minmax(0,1fr)_34px_minmax(0,1fr)_minmax(0,1fr)_120px] items-end gap-2.5 max-[850px]:grid-cols-[minmax(0,1fr)_34px_minmax(0,1fr)] max-[620px]:grid-cols-[minmax(0,1fr)_34px_minmax(0,1fr)] max-[620px]:gap-[9px]"
      >
        {/* From */}
        <label className="flex min-w-0 flex-col gap-1.5">
          <span className="text-[11px] font-bold text-[#263c31]">From</span>

          <div className="flex h-[41px] min-w-0 items-center gap-2 rounded-lg border border-[#dce1d8] bg-[#fafbf8] px-[11px] text-[#315044] focus-within:border-[#78927f] focus-within:ring-2 focus-within:ring-[#e8efdf]">
            <Icon name="pin" />

            <select
              name="from"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full min-w-0 appearance-none bg-transparent text-xs font-medium text-[#253d32] outline-none"
            >
              <option>Phnom Penh</option>
              <option>Siem Reap</option>
              <option>Battambang</option>
              <option>Kampot</option>
            </select>

            <Icon name="chevron" size={15} />
          </div>
        </label>

        {/* Swap Button */}
        <button
          type="button"
          onClick={swapLocations}
          aria-label="Swap locations"
          className="grid h-[41px] w-[34px] place-items-center rounded-lg bg-[#edf1e8] text-[#345343] transition hover:bg-[#e1e9da]"
        >
          <Icon name="swap" size={19} />
        </button>

        {/* To */}
        <label className="flex min-w-0 flex-col gap-1.5">
          <span className="text-[11px] font-bold text-[#263c31]">To</span>

          <div className="flex h-[41px] min-w-0 items-center gap-2 rounded-lg border border-[#dce1d8] bg-[#fafbf8] px-[11px] text-[#315044] focus-within:border-[#78927f] focus-within:ring-2 focus-within:ring-[#e8efdf]">
            <Icon name="pin" />

            <select
              name="to"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full min-w-0 appearance-none bg-transparent text-xs font-medium text-[#253d32] outline-none"
            >
              <option>Siem Reap</option>
              <option>Phnom Penh</option>
              <option>Battambang</option>
              <option>Kampot</option>
            </select>

            <Icon name="chevron" size={15} />
          </div>
        </label>

        {/* Departure Date */}
        <label className="flex min-w-0 flex-col gap-1.5 max-[850px]:col-span-2 max-[620px]:col-span-3">
          <span className="text-[11px] font-bold text-[#263c31]">
            Departure date
          </span>

          <div className="flex h-[41px] min-w-0 items-center gap-2 rounded-lg border border-[#dce1d8] bg-[#fafbf8] px-[11px] text-[#315044] focus-within:border-[#78927f] focus-within:ring-2 focus-within:ring-[#e8efdf]">
            <Icon name="calendar" />

            <input
              type="date"
              name="date"
              aria-label="Departure date"
              className="w-full min-w-0 bg-transparent text-xs font-medium text-[#253d32] outline-none"
            />
          </div>
        </label>

        {/* Search Button */}
        <button
          type="submit"
          className="flex h-[41px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#14382d] px-[15px] text-xs font-bold text-white transition hover:bg-[#245541] max-[850px]:col-start-3 max-[850px]:row-start-2 max-[620px]:col-span-3 max-[620px]:col-start-1 max-[620px]:row-auto"
        >
          <Icon name="search" size={20} />
          Search trips
        </button>
      </form>
    </section>
  );
}
