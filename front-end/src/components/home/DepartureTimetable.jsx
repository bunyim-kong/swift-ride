import { Bus, Clock, ArrowRight } from "lucide-react";

const departures = [
  {
    route: "Phnom Penh → Siem Reap",
    times: "07:30 · 09:30 · 13:30",
    duration: "~ 5 hr 30 min",
  },
  {
    route: "Phnom Penh → Kampot",
    times: "08:00 · 11:30 · 15:00",
    duration: "~ 3 hr 30 min",
  },
  {
    route: "Phnom Penh → Sihanoukville",
    times: "07:00 · 10:30 · 14:30",
    duration: "~ 3 hr",
  },
];

export default function DepartureTimetable() {
  return (
    <section id="departures" className="mb-[70px] max-[560px]:mb-[65px]">
      <div className="mb-[18px]">
        <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#788c77]">
          PLAN AHEAD
        </span>

        <h2 className="my-2 text-[clamp(26px,3.3vw,38px)] font-extrabold leading-[1.08] tracking-[-1.5px] text-[#123d30]">
          Departure timetable
        </h2>

        <p className="mt-2 text-[13px] text-[#7d887e]">
          Sample departure times, shown in Cambodia local time.
        </p>
      </div>

      <div className="grid gap-[10px]">
        {departures.map((departure) => (
          <div
            key={departure.route}
            className="grid min-h-[64px] grid-cols-[36px_1.4fr_1fr_0.7fr_auto] items-center gap-3 rounded-[13px] border border-[#e9ece2] bg-white px-4 py-[10px] max-[800px]:grid-cols-[32px_1fr_auto] max-[800px]:gap-2 max-[560px]:p-3"
          >
            <div className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#eef3e7] text-[#456a4e] max-[560px]:h-[30px] max-[560px]:w-[30px]">
              <Bus size={18} />
            </div>

            <strong className="text-[15px] font-bold text-[#294639] max-[560px]:text-[13px]">
              {departure.route}
            </strong>

            <span className="text-[13px] text-[#6e7b70] max-[800px]:col-start-2 max-[560px]:text-[10px]">
              {departure.times}
            </span>

            <span className="flex items-center gap-1.5 text-[13px] text-[#6e7b70] max-[800px]:col-start-2 max-[560px]:text-[10px]">
              <Clock size={14} />
              {departure.duration}
            </span>

            <a
              href="#booking"
              className="flex items-center gap-1 whitespace-nowrap text-[13px] font-bold text-[#123d30] max-[800px]:col-start-3 max-[800px]:row-start-1 max-[800px]:row-span-3 max-[560px]:text-[10px]"
            >
              View trips
              <ArrowRight size={14} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}