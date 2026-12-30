import { Search } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="bg-[#e8efdd] py-[58px] max-[560px]:py-[48px]">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-8 max-[800px]:px-[18px] max-[560px]:flex-col max-[560px]:items-start max-[560px]:px-[14px]">
        <h2 className="m-0 text-[34px] font-extrabold tracking-[-1px] text-[#123d30] max-[560px]:text-[27px]">
          Ready to choose a departure?
        </h2>

        <a
          href="#booking"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123d30] px-5 py-[13px] text-[12px] font-bold text-white transition hover:bg-[#1b5943]"
        >
          <Search size={15} />
          Search trips
        </a>
      </div>
    </section>
  );
}