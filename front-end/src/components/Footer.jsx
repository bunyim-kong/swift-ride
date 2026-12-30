import Link from "next/link";
import { BusFront } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#123d30] text-white">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8">
        {/* Footer Top */}
        <div className="py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-[#d8f18b] flex items-center justify-center">
                <BusFront size={19} className="text-[#123d30]" />
              </div>

              <span className="text-lg font-bold">SwiftRide</span>
            </Link>

            <p className="text-xs text-white/60 mt-2">
              Intercity shuttle travel across Cambodia.
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium"
            aria-label="Footer navigation"
          >
            <Link
              href="/departures"
              className="hover:text-[#d8f18b] transition-colors"
            >
              Find a trip
            </Link>

            <Link
              href="/bookings"
              className="hover:text-[#d8f18b] transition-colors"
            >
              My bookings
            </Link>

            <Link
              href="/admin"
              className="hover:text-[#d8f18b] transition-colors"
            >
              Staff portal
            </Link>
          </nav>
        </div>

        <div className="border-t border-white/15" />

        <div className="py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] text-white/60">
          <p>© SwiftRide</p>

          <p>Phnom Penh, Cambodia</p>
        </div>
      </div>
    </footer>
  );
}
