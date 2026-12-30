import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0F766E] text-[#F1F5F9] border-t border-gray-200">

      <div className="w-full max-w-[1280px] mx-auto px-6 max-sm:px-4">

        {/* Footer Top */}
        <div className="flex justify-between items-center gap-4 py-6 max-sm:flex-col max-sm:items-start max-sm:gap-5">

          {/* Brand */}
          <div className="flex flex-col gap-2">

            <div className="flex items-center gap-2">

              <span className="flex w-8 h-8 items-center justify-center rounded-xl bg-[#F5F5DC] text-[#0F766E]">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="17"
                  height="17"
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

              <h2 className="text-lg font-bold text-white">
                SwiftRide
              </h2>

            </div>

            <p className="text-[13px] text-[#F1F5F9]">
              Intercity shuttle travel across Cambodia.
            </p>

          </div>

          {/* Navigation */}
          <nav
            className="flex flex-wrap items-center gap-5 text-sm max-sm:gap-4"
            aria-label="Footer navigation"
          >

            <Link
              href="/"
              className="inline-block font-normal text-[#F1F5F9] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#F5F5DC]"
            >
              Find a trip
            </Link>

            <Link
              href="/bookings"
              className="inline-block font-normal text-[#F1F5F9] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#F5F5DC]"
            >
              My bookings
            </Link>

            <Link
              href="/staff"
              className="inline-block font-normal text-[#F1F5F9] transition-all duration-200 hover:-translate-y-0.5 hover:text-[#F5F5DC]"
            >
              Staff portal
            </Link>

          </nav>

        </div>

        {/* Divider */}
        <div className="w-full border-t border-white/20"></div>

        {/* Footer Bottom */}
        <div className="flex justify-between items-center gap-4 py-6 text-[13px] text-[#F1F5F9] max-sm:flex-col max-sm:items-start max-sm:gap-3">

          <p>© SwiftRide</p>

          <p>Phnom Penh, Cambodia</p>

        </div>

      </div>

    </footer>
  );
}