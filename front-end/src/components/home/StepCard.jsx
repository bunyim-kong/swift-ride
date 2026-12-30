import { Search, Armchair, Ticket } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Find your trip",
    description:
      "Pick your route and travel date to see available departures.",
    icon: Search,
  },
  {
    number: "02",
    title: "Choose your seat",
    description: "See the seat map and pick where you'd like to sit.",
    icon: Armchair,
  },
  {
    number: "03",
    title: "Get your ticket",
    description: "Keep your booking confirmation handy for boarding.",
    icon: Ticket,
  },
];

export default function HowItWorks() {
  return (
    <section className="mb-[70px] mt-[190px] rounded-[22px] bg-[#e9ede3] p-8 max-[800px]:p-6 max-[560px]:mb-[62px] max-[560px]:mt-[170px] max-[560px]:p-[18px]">
      <div className="mb-6">
        <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#788c77]">
          BOOKING MADE SIMPLE
        </span>

        <h2 className="my-2 text-[clamp(26px,3.3vw,38px)] font-extrabold leading-[1.08] tracking-[-1.5px] text-[#123d30]">
          Three steps to take off
        </h2>

        <p className="mt-2 text-[13px] text-[#7d887e]">
          Find your ride, pick a seat, and get on the road.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-[14px] max-[560px]:grid-cols-1">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.number}
              className="min-h-[150px] rounded-[15px] border border-[#edf0e8] bg-white p-5 max-[560px]:min-h-0 max-[560px]:p-[17px]"
            >
              <div className="flex items-center justify-between text-[10px] text-[#7f8a7d]">
                <span>STEP {step.number}</span>

                <span className="flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-[#eef3e7] text-[#456a4e]">
                  <Icon size={17} />
                </span>
              </div>

              <h3 className="mb-[6px] mt-[17px] text-[18px] font-bold text-[#123d30]">
                {step.title}
              </h3>

              <p className="m-0 text-[13px] leading-[1.5] text-[#7d887e]">
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}