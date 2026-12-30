
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function RecentBookings({ bookings = [] }) {
  return (
    <section className="h-full rounded-2xl border border-[#E9ECE2] bg-white p-6">

      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#123D30]">
            Recent Bookings
          </h2>

          <p className="mt-1 text-sm text-[#7D887E]">
            Latest customer reservations
          </p>
        </div>

        <Link
          href="/admin/bookings"
          className="flex items-center gap-1 text-sm font-semibold text-[#527363] hover:text-[#123D30]"
        >
          View all <ArrowRight size={16} />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-y border-[#E9ECE2] text-xs text-[#7D887E]">
              <th className="py-3 pr-4 font-medium">Booking ID</th>
              <th className="py-3 pr-4 font-medium">Customer</th>
              <th className="py-3 pr-4 font-medium">Route</th>
              <th className="py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <tr
                  key={booking.id}
                  className="border-b border-[#E9ECE2] text-sm"
                >
                  <td className="py-4 pr-4 font-medium text-[#123D30]">
                    {booking.id}
                  </td>

                  <td className="py-4 pr-4 text-[#52645A]">
                    {booking.customer}
                  </td>

                  <td className="py-4 pr-4 text-[#52645A]">
                    {booking.route}
                  </td>

                  <td className="py-4">
                    <span className="rounded-full bg-[#EEF3E5] px-3 py-1 text-xs font-medium text-[#527363]">
                      {booking.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="py-12 text-center text-sm text-[#7D887E]"
                >
                  No recent bookings available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </section>
  );
}
