"use client";

import { useState } from "react";

const items = [
  [
    "How early should I arrive?",
    "Plan to arrive at your pickup point 20 minutes before departure. Have your booking confirmation ready to show when you board.",
  ],
  [
    "Can I choose my seat?",
    "Yes. You can select an available seat during the booking process.",
  ],
  [
    "Where can I find my booking?",
    "Open My bookings and enter your booking details to view your ticket.",
  ],
];

export default function FAQ() {
  const [opened, setOpened] = useState(0);
  return (
    <section className="sr-faq-section">
      <div className="sr-section-heading">
        <span className="sr-kicker">GOOD TO KNOW</span>
        <h2>
          Frequently asked
          <br />
          questions
        </h2>
        <p>What to know before you travel with SwiftRide.</p>
      </div>
      <div className="sr-faq-list">
        {items.map(([question, answer], index) => (
          <article className="sr-faq-item" key={question}>
            <button
              type="button"
              onClick={() => setOpened(opened === index ? -1 : index)}
              aria-expanded={opened === index}
            >
              <strong>{question}</strong>
              <span>{opened === index ? "−" : "+"}</span>
            </button>
            {opened === index && <p>{answer}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
