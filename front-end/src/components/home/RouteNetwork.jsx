const routes = [
  ["Phnom Penh → Siem Reap", "Via Kampong Thom"],
  ["Phnom Penh → Sihanoukville", "Via Kampot"],
  ["Phnom Penh → Battambang", "Via Pursat"],
];

export default function RouteNetwork() {
  return (
    <section className="sr-content-section sr-compact-section">
      <div className="sr-section-heading">
        <h2>Explore the route network</h2>
        <p>Flexible boarding and alighting across Cambodia.</p>
      </div>
      <div className="sr-simple-list">
        {routes.map(([route, via]) => (
          <article className="sr-simple-row" key={route}>
            <strong>{route}</strong>
            <span>{via}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
