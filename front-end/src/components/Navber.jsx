import Link from "next/link";

export default function Navbar() {
  return (
    <header className="w-full fixed z-1000 border-b border-stone-200 bg-[#f7f8ee]">
      <nav className="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between px-4 sm:px-6">

        
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#173d30]"
        >
          <span className="flex size-8 items-center justify-center rounded-xl bg-[#173d30] text-lime-200">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="5" y="3" width="14" height="15" rx="3" />
              <path d="M5 11h14" />
              <path d="M8 18v2M16 18v2" />
              <path d="M8 7h8" />
              <circle cx="8.5" cy="14.5" r="1" />
              <circle cx="15.5" cy="14.5" r="1" />
            </svg>
          </span>

          SwiftRide
        </Link>

       
        <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
          <Link href="/trip" className="transition hover:text-teal-700">
            Find a trip
          </Link>

          <Link href="/bookings" className="transition hover:text-teal-700">
            My bookings
          </Link>

          <Link href="/staff" className="transition hover:text-teal-700">
            Staff portal
          </Link>
        </div>

        
        <Link
          href="/login"
          className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#edf0e5] px-5 text-sm font-semibold text-[#173d30] transition hover:bg-[#dfe7d7]"
        >
          Sign in
        </Link>

      </nav>
    </header>
  );
}