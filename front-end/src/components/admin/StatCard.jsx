
import { ArrowUpRight } from "lucide-react";

export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
}) {
  return (
    <div className="rounded-2xl border border-[#E9ECE2] bg-white p-5 transition hover:-translate-y-1 hover:shadow-md">

      <div className="flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF3E5] text-[#123D30]">
          {Icon && <Icon size={21} />}
        </div>

        <ArrowUpRight size={18} className="text-[#7D887E]" />
      </div>

      <div className="mt-5">
        <h2 className="text-3xl font-bold text-[#123D30]">
          {value ?? "—"}
        </h2>

        <p className="mt-1 text-sm font-semibold text-[#123D30]">
          {title}
        </p>

        <p className="mt-1 text-xs text-[#7D887E]">
          {description}
        </p>
      </div>

    </div>
  );
}
