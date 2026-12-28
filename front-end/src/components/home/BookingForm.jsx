"use client";

export default function BookingForm() {
  return (
    <section className="sr-booking-card" id="booking">
      <div className="sr-booking-heading">
        <h2>Find your ride</h2>
        <span className="sr-one-way">One way</span>
      </div>
      <form className="sr-booking-fields" action="#departures">
        <label className="sr-field">
          <span>From</span>
          <select defaultValue="Phnom Penh">
            <option>Phnom Penh</option>
            <option>Siem Reap</option>
            <option>Kampot</option>
            <option>Sihanoukville</option>
          </select>
        </label>
        <button className="sr-swap" type="button" aria-label="Swap locations">
          ⇄
        </button>
        <label className="sr-field">
          <span>To</span>
          <select defaultValue="Siem Reap">
            <option>Siem Reap</option>
            <option>Phnom Penh</option>
            <option>Kampot</option>
            <option>Sihanoukville</option>
          </select>
        </label>
        <label className="sr-field sr-date">
          <span>Departure date</span>
          <input type="date" />
        </label>
        <button
          className="sr-button sr-button-dark sr-search-button"
          type="submit"
        >
          ⌕ &nbsp; Search trips
        </button>
      </form>
    </section>
  );
}
