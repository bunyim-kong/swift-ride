import { Search, Armchair, Ticket } from "lucide-react";

const steps = [
  [
    "01",
    "Find your trip",
    "Pick your route and travel date to see available departures.",
    Search,
  ],
  [
    "02",
    "Choose your seat",
    "See the seat map and pick where you'd like to sit.",
    Armchair,
  ],
  [
    "03",
    "Get your ticket",
    "Keep your booking confirmation handy for boarding.",
    Ticket,
  ],
];

export default function HowItWorks() {
  return (
    <section className="sr-how-section">
      <div className="sr-section-heading">
        <span className="sr-kicker">BOOKING MADE SIMPLE</span>
        <h2>Three steps to take off</h2>
        <p>Find your ride, pick a seat, and get on the road.</p>
      </div>
      <div className="sr-steps-grid">
        {steps.map(([number, title, description, Icon]) => (
          <article className="sr-step-card" key={number}>
            <div className="sr-step-top">
              <span className="sr-icon-box">
                <Icon size={24} strokeWidth={2} aria-hidden="true" />
              </span>
              <span>{number}</span>
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
