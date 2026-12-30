"use client";

import { useState, useEffect, useRef } from "react";

import {
  MapPin,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowLeftRight,
  CalendarDays,
  Search,
  Check,
} from "lucide-react";

const locations = [
  "Phnom Penh",
  "Siem Reap",
  "Kampot",
  "Sihanoukville",
  "Battambang",
];

// dropdown location
function LocationDropdown({
  label,
  value,
  onChange,
  excludeLocation,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");

  const dropdownRef = useRef(null);

  const filteredLocations = locations.filter((location) => {
    return (
      location !== excludeLocation &&
      location.toLowerCase().includes(search.toLowerCase())
    );
  });

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsOpen(false);
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative min-w-0">
      <label className="mb-2 block text-[12px] font-semibold text-[#34483c]">
        {label}
      </label>

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-[43px] w-full items-center gap-2 rounded-[9px] border border-[#e9ece2] bg-[#fafbf7] px-3 text-left text-[12px] text-[#34483c] transition hover:border-[#123d30] focus:border-[#123d30] focus:outline-none"
      >
        <MapPin
          size={16}
          className="shrink-0 text-[#7d887e]"
        />

        <span className="flex-1 truncate">
          {value || "Select location"}
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-[#7d887e] transition ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-full z-[100] mt-2 w-full min-w-[190px] overflow-hidden rounded-xl border border-[#e9ece2] bg-white shadow-[0_12px_35px_#123d3020]">
          {/* Search */}
          <div className="border-b border-[#e9ece2] p-3">
            <div className="flex items-center gap-2 rounded-lg bg-[#f5f6ec] px-3">
              <Search size={15} className="text-[#7d887e]" />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search location..."
                className="h-9 w-full bg-transparent text-[12px] text-[#123d30] outline-none placeholder:text-[#9aa398]"
              />
            </div>
          </div>

          {/* Options */}
          <div className="max-h-[200px] overflow-y-auto p-1.5">
            {filteredLocations.length > 0 ? (
              filteredLocations.map((location) => (
                <button
                  key={location}
                  type="button"
                  onClick={() => {
                    onChange(location);
                    setIsOpen(false);
                    setSearch("");
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-[12px] transition ${
                    value === location
                      ? "bg-[#f5f6ec] font-semibold text-[#123d30]"
                      : "text-[#34483c] hover:bg-[#f5f6ec]"
                  }`}
                >
                  <span>{location}</span>

                  {value === location && (
                    <Check size={15} className="text-[#123d30]" />
                  )}
                </button>
              ))
            ) : (
              <p className="px-3 py-4 text-center text-[12px] text-[#7d887e]">
                No locations found
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


// date filter
function DatePicker({ value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(() => {
    return new Date();
  });

  const pickerRef = useRef(null);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const selectedDate = value
    ? new Date(`${value}T00:00:00`)
    : null;

  const formatISO = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Close calendar when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // Calendar information
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const startOffset = (firstDay.getDay() + 6) % 7;

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [];

  for (let i = 0; i < 42; i++) {
    const dayNumber = i - startOffset + 1;

    if (dayNumber < 1 || dayNumber > daysInMonth) {
      calendarDays.push(null);
    } else {
      calendarDays.push(new Date(year, month, dayNumber));
    }
  }

  const changeMonth = (amount) => {
    setCurrentMonth(new Date(year, month + amount, 1));
  };

  const isSameDay = (date1, date2) => {
    return (
      date1 &&
      date2 &&
      date1.getFullYear() === date2.getFullYear() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getDate() === date2.getDate()
    );
  };

  const previousMonthDisabled =
    year === today.getFullYear() &&
    month <= today.getMonth();

  const openCalendar = () => {
    if (selectedDate) {
      setCurrentMonth(
        new Date(
          selectedDate.getFullYear(),
          selectedDate.getMonth(),
          1
        )
      );
    } else {
      setCurrentMonth(
        new Date(today.getFullYear(), today.getMonth(), 1)
      );
    }

    setIsOpen(!isOpen);
  };

  return (
    <div ref={pickerRef} className="relative w-full">
      {/* Date field */}
      <button
        type="button"
        onClick={openCalendar}
        className="flex h-[43px] w-full items-center gap-3 rounded-[9px] border border-[#e9ece2] bg-[#fafbf7] px-3 text-left text-[12px] text-[#34483c] transition hover:border-[#123d30] focus:border-[#123d30] focus:outline-none"
      >
        <CalendarDays
          size={16}
          className="shrink-0 text-[#7d887e]"
        />

        <span
          className={
            selectedDate ? "flex-1" : "flex-1 text-[#7d887e]"
          }
        >
          {selectedDate
            ? formatDate(selectedDate)
            : "Select departure date"}
        </span>

        <ChevronDown
          size={16}
          className={`shrink-0 text-[#7d887e] transition ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Calendar popup */}
      {isOpen && (
        <div className="absolute left-0 top-full z-[100] mt-2 w-[290px] max-w-[calc(100vw-32px)] rounded-2xl border border-[#e9ece2] bg-white p-4 shadow-[0_12px_35px_#123d3020]">
          {/* Month header */}
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              disabled={previousMonthDisabled}
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#123d30] transition hover:bg-[#f5f6ec] disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ChevronLeft size={18} />
            </button>

            <h3 className="text-[14px] font-bold text-[#123d30]">
              {currentMonth.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h3>

            <button
              type="button"
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-[#123d30] transition hover:bg-[#f5f6ec]"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Weekdays */}
          <div className="mb-2 grid grid-cols-7 text-center">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (day) => (
                <span
                  key={day}
                  className="py-2 text-[10px] font-semibold text-[#7d887e]"
                >
                  {day}
                </span>
              )
            )}
          </div>

          {/* Calendar dates */}
          <div className="grid grid-cols-7 gap-y-1">
            {calendarDays.map((date, index) => {
              if (!date) {
                return <div key={index} />;
              }

              const isPast = date < today;
              const isSelected = isSameDay(date, selectedDate);
              const isToday = isSameDay(date, today);

              return (
                <button
                  key={index}
                  type="button"
                  disabled={isPast}
                  aria-label={formatDate(date)}
                  aria-pressed={isSelected}
                  onClick={() => {
                    onChange(formatISO(date));
                    setIsOpen(false);
                  }}
                  className={`
                    mx-auto flex h-8 w-8 items-center justify-center
                    rounded-full text-[12px] transition
                    ${
                      isSelected
                        ? "bg-[#123d30] font-bold text-white"
                        : isToday
                          ? "border border-[#123d30] font-semibold text-[#123d30]"
                          : "text-[#34483c] hover:bg-[#f5f6ec]"
                    }
                    ${
                      isPast
                        ? "cursor-not-allowed text-[#cbd0c8] hover:bg-transparent"
                        : ""
                    }
                  `}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>

          {/* Footer */}
          <div className="mt-3 flex items-center justify-between border-t border-[#e9ece2] pt-3">
            <button
              type="button"
              onClick={() => {
                onChange("");
                setIsOpen(false);
              }}
              className="text-[12px] font-semibold text-[#7d887e] transition hover:text-[#123d30]"
            >
              Clear
            </button>

            <button
              type="button"
              onClick={() => {
                onChange(formatISO(today));
                setCurrentMonth(
                  new Date(today.getFullYear(), today.getMonth(), 1)
                );
                setIsOpen(false);
              }}
              className="text-[12px] font-semibold text-[#123d30] transition hover:underline"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// filter form on hero section
export default function BookingForm() {
  const [from, setFrom] = useState("Phnom Penh");
  const [to, setTo] = useState("Siem Reap");
  const [date, setDate] = useState("");

  // Swap departure and destination
  const handleSwap = () => {
    setFrom(to);
    setTo(from);
  };

  // Search trips
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!from || !to || !date) {
      alert("Please select your locations and departure date.");
      return;
    }

    const params = new URLSearchParams({
      from,
      to,
      date,
    });

    window.location.href = `/departures?${params.toString()}`;
  };

  return (
    <section
      id="booking"
      className="absolute -bottom-[120px] left-[4%] z-20 w-[92%] rounded-[20px] bg-white p-[26px] shadow-[0_12px_40px_#1a362414] max-[800px]:-bottom-[135px] max-[800px]:left-[3%] max-[800px]:w-[94%] max-[800px]:p-[18px] max-[560px]:-bottom-[180px] max-[560px]:p-[16px]"
    >
      {/* Heading */}
      <div className="mb-5 flex items-center justify-between max-[560px]:mb-4">
        <h2 className="text-[20px] font-bold tracking-[-0.5px] text-[#123d30] max-[560px]:text-[17px]">
          Find your journey
        </h2>

        <span className="rounded-full bg-[#f5f6ec] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.8px] text-[#123d30]">
          One way
        </span>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-[1fr_38px_1fr_1fr_auto] items-end gap-3 max-[800px]:grid-cols-[1fr_34px_1fr] max-[800px]:gap-2 max-[560px]:gap-2"
      >
        {/* From */}
        <LocationDropdown
          label="From"
          value={from}
          onChange={setFrom}
          excludeLocation={to}
        />

        {/* Swap button */}
        <button
          type="button"
          onClick={handleSwap}
          aria-label="Swap locations"
          className="mb-0.5 flex h-[43px] w-[38px] items-center justify-center rounded-[9px] border border-[#e9ece2] bg-[#fafbf7] text-[#123d30] transition hover:border-[#123d30] hover:bg-[#f5f6ec] max-[800px]:w-[34px]"
        >
          <ArrowLeftRight size={16} />
        </button>

        {/* To */}
        <LocationDropdown
          label="To"
          value={to}
          onChange={setTo}
          excludeLocation={from}
        />

        {/* Departure date */}
        <div className="max-[800px]:col-span-2">
          <label className="mb-2 block text-[12px] font-semibold text-[#34483c]">
            Departure date
          </label>

          <DatePicker value={date} onChange={setDate} />
        </div>

        {/* Search button */}
        <button
          type="submit"
          className="flex h-[43px] items-center justify-center gap-2 rounded-[9px] bg-[#123d30] px-5 text-[12px] font-semibold text-white transition hover:bg-[#1b503e] max-[800px]:col-span-1 max-[800px]:w-full max-[560px]:px-3"
        >
          <Search size={16} />

          <span className="max-[560px]:hidden">
            Search trips
          </span>
        </button>
      </form>
    </section>
  );
}