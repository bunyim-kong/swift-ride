import { Search } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="sr-final-cta">
      <div className="sr-container">
        <h2>Ready to choose a departure?</h2>
        <a
          href="#booking"
          className="sr-button sr-button-dark"
          style={{ gap: 8 }}
        >
          <Search size={16} aria-hidden="true" />
          Search trips
        </a>
      </div>
    </section>
  );
}