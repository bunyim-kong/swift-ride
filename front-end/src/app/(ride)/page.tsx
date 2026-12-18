import Image from "next/image";
import Link from "next/link";
import RideSearchForm from "@/components/features/trips/RideSearchForm";
import { PillLink, SearchMark } from "@/components/ui/RideUI";
import { defaultSearch, searchHref } from "@/services/trips.service";

const steps = [
  ["⌕", "Find your trip", "Pick your route and travel date to see available departures."],
  ["▤", "Choose your seat", "See the seat map and pick where you’d like to sit."],
  ["▱", "Get your ticket", "Keep your booking confirmation handy for boarding."],
];

const destinations = [
  { name: "Siem Reap", image: "siem-reap", label: "Temple town", description: "Ancient temples and lively night markets.", times: "07:30 · 09:30 · 13:30", duration: "5 hr 30 min" },
  { name: "Kampot", image: "kampot", label: "Riverside", description: "Riverside evenings and green mountain views.", times: "08:00 · 11:30 · 15:00", duration: "3 hr 30 min" },
  { name: "Sihanoukville", image: "sihanoukville", label: "The coast", description: "A gateway to Cambodia’s southern islands.", times: "07:00 · 10:30 · 14:30", duration: "3 hr" },
];

const network = [
  ["Phnom Penh → Siem Reap", "Via Kampong Thom"],
  ["Phnom Penh → Sihanoukville", "Via Kampong Speu"],
  ["Phnom Penh → Battambang", "Via Pursat"],
];

const checklist = [
  ["Check your stop", "Confirm your boarding station and destination."],
  ["Keep your ticket nearby", "Save your PDF ticket before travelling."],
  ["Plan your arrival", "Arrive at the station before departure."],
];

const commonQuestions = [
  ["How early should I arrive?", "Plan to arrive at your pickup point 20 minutes before departure. Have your booking confirmation ready to show when you board."],
  ["Can I choose my seat?", "Yes. Open a departure to see which seats are available and select yours before confirming."],
  ["Where can I find my booking?", "Sign in and open My bookings to view your reservations and download your ticket."],
];

const travelQuestions = [
  ["Can I board midway?", "Check the stops on your departure and confirm your boarding point with SwiftRide before travelling."],
  ["How do I get my ticket?", "Download the PDF from My bookings."],
  ["Can I book for others?", "Enter the lead passenger’s name when you reserve."],
  ["Can I pay at the station?", "Yes. Payment is due at the station when you book."],
  ["Can I cancel?", "Cancel unpaid reservations before departure in My bookings."],
];

const routeLink = (to: string) => searchHref({ ...defaultSearch, to });
const title = "text-[clamp(2rem,4vw,2.75rem)] leading-[1.1] font-bold tracking-[-.04em]";

function FactRows({ rows, dark = false }: { rows: string[][]; dark?: boolean }) {
  return <ul className="mt-5 grid gap-5">{rows.map(([heading, description]) => (
    <li key={heading} className={`rounded-[18px] p-4 ${dark ? "bg-[#325347]" : "border border-ride-border bg-white"}`}>
      <h3 className="font-bold">{heading}</h3>
      <p className={`mt-0.5 text-sm ${dark ? "text-white" : "text-ride-muted"}`}>{description}</p>
    </li>
  ))}</ul>;
}

export default function Home() {
  return (
    <>
      <div className="ride-container">
        <section className="home-hero relative overflow-hidden rounded-[24px] px-6 pt-12 text-white sm:px-[58px] sm:pt-14">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#244a3a] px-3 py-1.5 text-[11px] font-semibold tracking-[.14em] text-ride-lime uppercase">
            <span className="size-1.5 rounded-full bg-ride-lime" /> Cambodia intercity shuttles
          </span>
          <h1 className="mt-5 text-[clamp(3.1rem,7vw,6rem)] leading-[.98] font-bold tracking-[-.062em]">
            Cambodia<span className="mt-1 block font-[Georgia,serif] font-normal tracking-[-.055em] text-ride-lime italic">is calling.</span>
          </h1>
          <p className="mt-7 max-w-[23rem] text-base leading-relaxed text-[#f5f6ed]">
            From the capital to ancient temples and the southern coast. Find your departure and choose your seat.
          </p>
          <span className="absolute right-5 bottom-[62px] hidden rounded-full bg-ride-forest px-3 py-1.5 text-[11px] sm:block">
            <span aria-hidden="true" className="mr-2 text-ride-lime">⊙</span>Cambodian countryside
          </span>
        </section>
        <div id="find-your-ride" className="relative z-1 -mt-12 scroll-mt-4 sm:mx-11">
          <RideSearchForm search={defaultSearch} />
        </div>

        <section className="mt-8 rounded-[20px] bg-ride-soft p-5 sm:p-[26px]">
          <p className="mb-2 text-[11px] font-semibold tracking-[.14em] text-ride-muted uppercase">Booking made simple</p>
          <h2 className={title}>Three steps to take off</h2>
          <p className="mt-2 text-ride-muted">Find your ride, pick a seat, and get on the road.</p>
          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            {steps.map(([icon, heading, description], index) => (
              <li key={heading} className="rounded-[18px] border border-ride-border bg-white p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span aria-hidden="true" className="grid size-[42px] place-items-center rounded-xl bg-ride-light text-xl">{icon}</span>
                  <span aria-hidden="true" className="text-xs font-semibold tracking-widest text-ride-muted">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-bold tracking-tight">{heading}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ride-muted">{description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-16 sm:mt-[92px]">
          <p className="mb-2 text-[11px] font-semibold tracking-[.14em] text-ride-muted uppercase">Explore Cambodia</p>
          <h2 className={title}>Popular destinations</h2>
          <p className="mt-2 text-ride-muted">From temple towns to the coast, find your next stop.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {destinations.map(({ name, image, label, description }) => (
              <Link href={routeLink(name)} key={name} className="group overflow-hidden rounded-[18px] border border-ride-border bg-white">
                <div className="relative h-48">
                  <Image src={`/images/${image}.webp`} alt="" fill sizes="(max-width: 767px) 100vw, 400px" className="object-cover" unoptimized />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-ride-canvas px-3 py-1 text-[10px] font-semibold tracking-widest uppercase">{label}</span>
                </div>
                <div className="flex items-center justify-between gap-3 p-[19px]">
                  <div><h3 className="text-2xl font-bold tracking-tight">{name}</h3><p className="mt-1 text-[13px] text-ride-muted">{description}</p></div>
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-xl bg-ride-light group-hover:bg-ride-lime">→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="mt-16 sm:mt-[92px]">
          <p className="mb-2 text-[11px] font-semibold tracking-[.14em] text-ride-muted uppercase">Plan ahead</p>
          <h2 className={title}>Departure timetable</h2>
          <p className="mt-2 text-ride-muted">Sample departure times, shown in Cambodia local time.</p>
          <ul className="mt-6 grid gap-2">
            {destinations.map(({ name, times, duration }) => (
              <li key={name}>
                <Link href={routeLink(name)} className="grid items-center gap-2 rounded-xl border border-ride-border bg-white p-4 hover:border-ride-forest sm:grid-cols-[2fr_1fr_1fr_auto]">
                  <strong className="flex items-center gap-3"><Image src="/images/bus-mark.png" alt="" width={34} height={34} unoptimized />Phnom Penh → {name}</strong>
                  <span className="text-sm">{times}</span><span className="text-sm text-ride-muted">~ {duration}</span>
                  <span className="text-sm font-semibold">View trips <span aria-hidden="true"> →</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 sm:mt-20">
          <h2 className={title}>Explore the route network</h2>
          <p className="mt-5 text-ride-muted">Explore the stops along popular routes across Cambodia.</p>
          <FactRows rows={network} />
        </section>

        <section className="mt-16 sm:mt-20">
          <h2 className={title}>Your travel checklist</h2>
          <FactRows rows={checklist} />
        </section>

        <section className="grid gap-6 py-16 md:grid-cols-[.52fr_1fr] md:gap-8">
          <div>
            <p className="mb-2 text-[11px] font-semibold tracking-[.14em] text-ride-muted uppercase">Good to know</p>
            <h2 className={title}>Frequently asked questions</h2>
            <p className="mt-2 text-ride-muted">What to know before you travel with SwiftRide.</p>
          </div>
          <div className="grid content-start gap-2">
            {commonQuestions.map(([question, answer], index) => (
              <details key={question} open={index === 0} className="group rounded-xl border border-ride-border bg-white px-4">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  {question}<span aria-hidden="true" className="grid size-8 place-items-center rounded-xl bg-ride-light group-open:hidden">+</span>
                  <span aria-hidden="true" className="hidden size-8 place-items-center rounded-xl bg-ride-light group-open:grid">−</span>
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-ride-muted">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
      <section className="bg-ride-forest py-11 text-white">
        <div className="ride-container">
          <h2 className={title}>Travel questions</h2>
          <p className="mt-5 text-ride-lime">Everything to know before your journey.</p>
          <FactRows rows={travelQuestions} dark />
          <PillLink href="/bookings" accent="lime" className="mt-5 min-w-40">My bookings</PillLink>
        </div>
      </section>
      <section className="bg-ride-light py-11">
        <div className="ride-container">
          <h2 className={title}>Ready to choose a departure?</h2>
          <PillLink href="/#find-your-ride" className="mt-6 min-h-[50px] min-w-40"><SearchMark /> Search trips</PillLink>
        </div>
      </section>
    </>
  );
}
