type DashboardProps = {
  upcomingDepartures: number;
  confirmedBookings: number;
  stationPaymentsDue: number;
  activeBuses: number;
  departures: readonly { id: number; time: string; route: string }[];
  bookings: readonly { id: number; reference: string; seats: string; status: string }[];
};

export default function Dashboard({
  upcomingDepartures,
  confirmedBookings,
  stationPaymentsDue,
  activeBuses,
  departures,
  bookings,
}: DashboardProps) {
  const stats = [
    { label: "Upcoming departures", value: upcomingDepartures },
    { label: "Confirmed bookings", value: confirmedBookings },
    { label: "Station payments due", value: stationPaymentsDue },
    { label: "Active buses", value: activeBuses },
  ];

  return (
    <section className="text-ride-forest">
      <h2 className="text-2xl font-bold tracking-tight">Staff overview</h2>
      <dl className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, value }) => (
          <div key={label} className="rounded-xl border border-ride-border bg-white p-4">
            <dt className="text-sm text-ride-muted">{label}</dt>
            <dd className="mt-2 text-2xl font-bold tabular-nums">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="rounded-xl border border-ride-border bg-white p-4">
          <h3 className="font-semibold">Upcoming departures</h3>
          {departures.length === 0 ? <p className="mt-3 text-sm text-ride-muted">No upcoming departures.</p> : (
            <ul className="mt-2 divide-y divide-ride-border text-sm">
              {departures.map(({ id, time, route }) => (
                <li key={id} className="flex items-start gap-3 py-3">
                  <span className="font-semibold text-ride-forest tabular-nums">{time}</span><span>{route}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-xl border border-ride-border bg-white p-4">
          <h3 className="font-semibold">Recent reservations</h3>
          {bookings.length === 0 ? <p className="mt-3 text-sm text-ride-muted">No recent reservations.</p> : (
            <ul className="mt-2 divide-y divide-ride-border text-sm">
              {bookings.map(({ id, reference, seats, status }) => (
                <li key={id} className="flex flex-wrap items-start justify-between gap-2 py-3">
                  <span><span className="font-semibold">{reference}</span>{seats && ` · ${seats}`}</span>
                  <span className="rounded-full bg-ride-light px-2 py-0.5 text-xs text-ride-forest">{status}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}
