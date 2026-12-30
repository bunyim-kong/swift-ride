
import {
  CalendarDays,
  CheckCircle2,
  XCircle,
} from "lucide-react";

export default function TripOverview({
  upcoming = 0,
  completed = 0,
  cancelled = 0,
}) {
  const items = [
    {
      title: "Upcoming Trips",
      value: upcoming,
      icon: CalendarDays,
    },
    {
      title: "Completed Trips",
      value: completed,
      icon: CheckCircle2,
    },
    {
      title: "Cancelled Trips",
      value: cancelled,
      icon: XCircle,
    },
  ];

  return (
    <section className="rounded-2xl border border-[#E9ECE2] bg-white p-6">

      <h2 className="text-lg font-bold text-[#123D30]">
        Trip Overview
      </h2>

      <p className="mt-1 text-sm text-[#7D887E]">
        Current trip activity
      </p>

      <div className="mt-6 space-y-6">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#EEF3E5] p-2.5 text-[#527363]">
                  <Icon size={19} />
                </div>

                <span className="text-sm font-medium text-[#52645A]">
                  {item.title}
                </span>
              </div>

              <span className="text-lg font-bold text-[#123D30]">
                {valueOrDash(item.value)}
              </span>
            </div>
          );
        })}
      </div>

    </section>
  );
}

function valueOrDash(value) {
  return value == null ? "—" : value;
}
