import { DM_Sans } from "next/font/google";
import SearchForm from "@/components/trip/SearchForm";
import TripCard from "@/components/trip/TripCard";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const trips = [
  {
    id: 1,
    name: "Mekong Express 1",
    departure: "07:00",
    arrival: "12:35",
    seats: 12,
    price: "15.00",
  },
  {
    id: 2,
    name: "Mekong Express 2",
    departure: "11:00",
    arrival: "16:35",
    seats: 8,
    price: "15.00",
  },
  {
    id: 3,
    name: "Mekong Express 3",
    departure: "15:00",
    arrival: "20:35",
    seats: 5,
    price: "15.00",
  },
];

export default function TripsPage() {
  return (
    <main
      className={`${dmSans.className} mx-auto my-10 w-[min(1020px,calc(100%-64px))] flex-1 text-[#183d31] max-[620px]:my-[30px] max-[620px]:w-[calc(100%-36px)]`}
    >
      {/* Page Heading */}
      <section className="mb-[19px]">
        <p className="mb-2 text-[10px] font-extrabold text-[#526458]">
          FIND YOUR RIDE
        </p>

        <h1 className="text-[clamp(30px,4vw,39px)] leading-tight font-extrabold tracking-[-1.6px] text-[#173d30]">
          Available trips
        </h1>

        <p className="mt-2 text-sm text-[#68736b]">
          Choose a departure that fits your journey.
        </p>
      </section>

      {/* Search Form */}
      <SearchForm />

      {/* Trip Results */}
      <section className="mt-5">
        <div className="mb-[17px] flex items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold tracking-[-0.8px] text-[#183d31] max-[620px]:text-[19px]">
            Phnom Penh <span>→</span> Siem Reap
          </h2>

          <span className="inline-flex min-w-[88px] items-center justify-center rounded-full bg-[#e8efdf] px-[13px] py-1.5 text-[10px] font-bold text-[#31523b] max-[620px]:min-w-0 max-[620px]:whitespace-nowrap">
            3 departures
          </span>
        </div>

        <div className="grid gap-[18px]">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
        </div>
      </section>
    </main>
  );
}
