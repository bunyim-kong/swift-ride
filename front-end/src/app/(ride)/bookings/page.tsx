import type { Metadata } from "next";
import { Suspense } from "react";
import MyBookings from "@/components/features/booking/MyBookings";
import { Notice, PageHeading } from "@/components/ui/RideUI";

export const metadata: Metadata = { title: "My bookings" };

export default function BookingsPage() {
  return (
    <div className="ride-container ride-page">
      <PageHeading tag="Your tickets" title="My bookings" description="Manage upcoming journeys and download your tickets." />
      <Suspense fallback={<Notice>Loading your bookings…</Notice>}><MyBookings /></Suspense>
    </div>
  );
}
