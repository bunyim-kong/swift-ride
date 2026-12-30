const routes = [
  {
    route: "Phnom Penh → Siem Reap",
    via: "Via Kampong Thom",
  },
  {
    route: "Phnom Penh → Sihanoukville",
    via: "Via Kampot",
  },
  {
    route: "Phnom Penh → Battambang",
    via: "Via Pursat",
  },
];

export default function RouteNetwork() {
  return (
    <section className="mb-[70px]">
      <div className="mb-[18px]">
        <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#788c77]">
          OUR NETWORK
        </span>

        <h2 className="my-2 text-[clamp(26px,3.3vw,38px)] font-extrabold leading-[1.08] tracking-[-1.5px] text-[#123d30]">
          Explore the route network
        </h2>

        <p className="mt-2 text-[14px] text-[#7d887e]">
          Flexible boarding and alighting across Cambodia.
        </p>
      </div>

      <div className="grid gap-3">
        {routes.map((route) => (
          <div
            key={route.route}
            className="grid gap-[5px] rounded-[14px] border border-[#e9ece2] bg-white p-4"
          >
            <strong className="text-[15px] font-bold text-[#294639]">
              {route.route}
            </strong>

            <span className="text-[13px] text-[#7d887e]">{route.via}</span>
          </div>
        ))}
      </div>
    </section>
  );
}