import { Bus, Clock, ArrowRight } from "lucide-react";

const departures = [
  ["Phnom Penh → Siem Reap", "07:30 · 09:30 · 13:30", "~ 5 hr 30 min"],
  ["Phnom Penh → Kampot", "08:00 · 11:30 · 15:00", "~ 3 hr 30 min"],
  ["Phnom Penh → Sihanoukville", "07:00 · 10:30 · 14:30", "~ 3 hr"],
];

const inline = { display: "inline-flex", alignItems: "center", gap: 6 };

export default function DepartureTimetable() {
  return (
    <section className="sr-content-section" id="departures">
      <div className="sr-section-heading">
        <span className="sr-kicker">PLAN AHEAD</span>
        <h2>Departure timetable</h2>
        <p>Sample departure times, shown in Cambodia local time.</p>
      </div>
      <div className="sr-departure-list">
        {departures.map(([route, times, duration]) => (
          <div className="sr-departure-row" key={route}>
            <span className="sr-icon-box">
              <Bus size={18} aria-hidden="true" />
            </span>
            <strong>{route}</strong>
            <span className="sr-departure-times">{times}</span>
            <span className="sr-duration" style={inline}>
              <Clock size={14} aria-hidden="true" />
              {duration}
            </span>
            <a href="#booking" className="sr-view-trips" style={inline}>
              View trips
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}