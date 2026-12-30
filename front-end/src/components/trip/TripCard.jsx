import Icon from "./Icon";

export default function TripCard({ trip }) {
  return (
    <article className="rounded-2xl border border-[#dfe4d9] bg-white px-[19px] pt-4 pb-[15px] max-[620px]:p-[13px]">
      {/* Operator Information */}
      <div className="flex min-h-[55px] items-center justify-between gap-4 border-b border-[#e1e5de] pb-[13px] max-[620px]:items-start">
        <div className="flex min-w-0 items-center gap-[13px] max-[620px]:gap-[9px]">
          {/* Bus Image */}
          <div
            role="img"
            aria-label="Mekong Express coach bus"
            className="h-14 w-[92px] shrink-0 rounded-[7px] bg-[#8a9b70] bg-cover bg-center max-[620px]:h-[50px] max-[620px]:w-[76px]"
            style={{
              backgroundImage:
                "linear-gradient(180deg,rgba(20,45,31,.04),rgba(13,31,23,.25)),url('https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=420&q=80')",
            }}
          />

          {/* Operator Name */}
          <div className="min-w-0">
            <h3 className="text-lg font-extrabold tracking-[-0.45px] text-[#183d31] max-[620px]:text-[15px]">
              {trip.name}
            </h3>

            <p className="text-xs text-[#737b74] max-[620px]:text-[10px]">
              Via Kampong Thom
            </p>
          </div>
        </div>

        {/* Available Seats */}
        <span className="inline-flex min-w-[108px] items-center justify-center rounded-full bg-[#e8efdf] px-[13px] py-2 text-[11px] font-bold text-[#31523b] max-[620px]:min-w-0 max-[620px]:px-[9px] max-[620px]:py-[7px] max-[620px]:text-[9px]">
          {trip.seats} seats left
        </span>
      </div>

      {/* Trip Information */}
      <div className="grid grid-cols-[96px_minmax(90px,1fr)_96px_150px] items-center gap-[14px] pt-[13px] max-[850px]:grid-cols-[85px_minmax(50px,1fr)_85px_135px] max-[850px]:gap-[9px] max-[620px]:grid-cols-2 max-[620px]:gap-x-2 max-[620px]:gap-y-[14px]">
        {/* Departure */}
        <div className="flex flex-col">
          <span className="text-[9px] font-extrabold text-[#68736b]">
            DEPARTURE
          </span>

          <strong className="mt-[3px] text-[27px] leading-[1.15] tracking-[-1px] text-[#183d31] max-[620px]:text-2xl">
            {trip.departure}
          </strong>

          <span className="mt-1 text-[11px] text-[#737b74]">Phnom Penh</span>
        </div>

        {/* Journey Duration */}
        <div className="flex items-center gap-[9px] max-[620px]:col-span-2 max-[620px]:row-start-2">
          <span className="h-px flex-1 bg-[#e1e5df]" />

          <span className="whitespace-nowrap rounded-full bg-[#e8efdf] px-[13px] py-1.5 text-[10px] font-bold text-[#31523b]">
            5h 35m
          </span>

          <span className="h-px flex-1 bg-[#e1e5df]" />
        </div>

        {/* Arrival */}
        <div className="flex flex-col text-right max-[620px]:text-left">
          <span className="text-[9px] font-extrabold text-[#68736b]">
            ARRIVAL
          </span>

          <strong className="mt-[3px] text-[27px] leading-[1.15] tracking-[-1px] text-[#183d31] max-[620px]:text-2xl">
            {trip.arrival}
          </strong>

          <span className="mt-1 text-[11px] text-[#737b74]">Siem Reap</span>
        </div>

        {/* Price and Booking */}
        <div className="flex flex-col items-end gap-[5px] max-[620px]:col-span-2 max-[620px]:row-start-3 max-[620px]:flex-row max-[620px]:items-center max-[620px]:justify-between">
          <strong className="text-[21px] tracking-[-0.5px] text-[#183d31] max-[620px]:text-[19px]">
            USD {trip.price}
          </strong>

          <button
            type="button"
            className="flex h-[39px] min-w-[142px] items-center justify-center gap-2 rounded-full bg-[#14382d] px-[13px] text-xs font-bold whitespace-nowrap text-white transition hover:bg-[#245541] max-[620px]:min-w-[130px]"
          >
            <Icon name="search" size={15} />
            Book now
            <Icon name="arrow" size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
