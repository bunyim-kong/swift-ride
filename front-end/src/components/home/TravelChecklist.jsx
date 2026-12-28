const items = [
  ["Check your stop", "Confirm your boarding and alighting stations."],
  ["Keep your ticket nearby", "Save your PDF ticket before travelling."],
  ["Plan your arrival", "Arrive at the station before departure."],
];

export default function TravelChecklist() {
  return (
    <section className="sr-content-section sr-compact-section">
      <div className="sr-section-heading">
        <h2>Your travel checklist</h2>
      </div>
      <div className="sr-simple-list">
        {items.map(([title, description]) => (
          <article className="sr-simple-row" key={title}>
            <strong>{title}</strong>
            <span>{description}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
