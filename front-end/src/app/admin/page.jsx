"use client";

import {
  Ticket,
  BusFront,
  Route,
  Send,
} from "lucide-react";

import StatCard from "../../components/admin/StatCard";
import RecentBookings from "../../components/admin/RecentBooking";
import TripOverview from "../../components/admin/TripOverview";

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Bookings",
      value: "—",
      description: "All customer bookings",
      icon: Ticket,
    },
    {
      title: "Total Buses",
      value: "—",
      description: "Registered buses",
      icon: BusFront,
    },
    {
      title: "Total Routes",
      value: "—",
      description: "Available routes",
      icon: Route,
    },
    {
      title: "Total Trips",
      value: "—",
      description: "All scheduled trips",
      icon: Send,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F5F6EC] p-6 md:p-8">

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#123D30]">
          Dashboard Overview
        </h1>
        <p className="mt-2 text-sm text-[#7D887E]">
          Here's what's happening with SwiftRide today.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <RecentBookings bookings={[]} />
        </div>

        <TripOverview
          upcoming={0}
          completed={0}
          cancelled={0}
        />
      </div>

    </div>
  );
}