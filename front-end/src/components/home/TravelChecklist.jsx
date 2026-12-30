const checklist = [
  {
    title: "Check your stop",
    description: "Confirm your boarding and alighting stations.",
  },
  {
    title: "Keep your ticket nearby",
    description: "Save your PDF ticket before travelling.",
  },
  {
    title: "Plan your arrival",
    description: "Arrive at the station before departure.",
  },
];

export default function TravelChecklist() {
  return (
    <section className="mb-[70px]">
      <div className="mb-[18px]">
        <span className="text-[10px] font-extrabold tracking-[1.2px] text-[#788c77]">
          BEFORE YOU GO
        </span>

        <h2 className="my-2 text-[clamp(26px,3.3vw,38px)] font-extrabold leading-[1.08] tracking-[-1.5px] text-[#123d30]">
          Your travel checklist
        </h2>
      </div>

      <div className="grid gap-3">
        {checklist.map((item) => (
          <div
            key={item.title}
            className="grid gap-[5px] rounded-[14px] border border-[#e9ece2] bg-white p-4"
          >
            <strong className="text-[15px] font-bold text-[#294639]">
              {item.title}
            </strong>

            <span className="text-[13px] text-[#7d887e]">
              {item.description}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}