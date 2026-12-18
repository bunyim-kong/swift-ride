import type { Metadata } from "next";
import { Suspense } from "react";
import { Notice, PageHeading } from "@/components/ui/RideUI";
import TripResults from "@/components/features/trips/TripResults";

export const metadata: Metadata = { title: "Available trips" };

export default function TripsPage() {
  return (
    <div className="ride-container ride-page">
      <PageHeading tag="Find your ride" title="Available trips" description="Choose a departure that fits your journey." />
      <Suspense fallback={<Notice>Loading departures…</Notice>}><TripResults /></Suspense>
    </div>
  );
}
