import { ArrowUpRight } from "lucide-react";

const destinations = [
  {
    name: "Siem Reap",
    category: "TEMPLE TOWNS",
    description: "Ancient temples and lively night markets.",
    image:
      "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Kampot",
    category: "RIVERSIDE",
    description: "Riverside evenings and green mountain views.",
    image:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Sihanoukville",
    category: "THE COAST",
    description: "A gateway to Cambodia's southern islands.",
    image:
      "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85",
  },
];

export default function PopularDestinations() {
  return (
    <section className="mb-[70px] max-[560px]:mb-[65px]">
      <div className="mb-[18px]">
        <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#788c77]">
          EXPLORE CAMBODIA
        </span>

        <h2 className="my-2 text-[clamp(26px,3.3vw,38px)] font-extrabold leading-[1.08] tracking-[-1.5px] text-[#123d30]">
          Popular destinations
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-4 max-[560px]:grid-cols-1">
        {destinations.map((destination) => (
          <a
            href="#booking"
            key={destination.name}
            className="group overflow-hidden rounded-2xl border border-[#e9ece2] bg-white transition-transform duration-200 hover:-translate-y-1"
          >
            <div
              className="relative h-[175px] bg-cover bg-center max-[800px]:h-[135px] max-[560px]:h-[180px]"
              style={{ backgroundImage: `url('${destination.image}')` }}
            >
              <span className="absolute left-[13px] top-[13px] rounded-full bg-white px-[9px] py-[6px] text-[9px] font-extrabold text-[#123d30]">
                {destination.category}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 p-[15px]">
              <div>
                <h3 className="mb-[5px] text-[18px] font-bold text-[#123d30]">
                  {destination.name}
                </h3>

                <p className="m-0 text-[13px] text-[#7d887e]">
                  {destination.description}
                </p>
              </div>

              <span className="flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full bg-[#eff4e8] text-[#123d30]">
                <ArrowUpRight size={17} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}