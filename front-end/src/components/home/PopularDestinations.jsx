import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    name: "Siem Reap",
    label: "TEMPLE TOWNS",
    description: "Ancient temples and lively night markets.",
    image:
      "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Kampot",
    label: "RIVERSIDE",
    description: "Riverside evenings and green mountain views.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Sihanoukville",
    label: "THE COAST",
    description: "A gateway to Cambodia's southern islands.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
  },
];

export default function PopularDestinations() {
  return (
    <section className="sr-content-section" id="destinations">
      <div className="sr-section-heading">
        <span className="sr-kicker">EXPLORE CAMBODIA</span>
        <h2>Popular destinations</h2>
        <p>From temple towns to the coast, find your next stop.</p>
      </div>
      <div className="sr-destination-grid">
        {destinations.map((item) => (
          <a href="#booking" className="sr-destination-card" key={item.name}>
            <div
              className="sr-destination-image"
              style={{ backgroundImage: `url("${item.image}")` }}
            >
              <span className="sr-image-label">{item.label}</span>
            </div>
            <div className="sr-destination-info">
              <div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
              <span className="sr-round-arrow" style={{ flexShrink: 0 }}>
                <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}