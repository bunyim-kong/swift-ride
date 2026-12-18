import type { Metadata } from "next";
import { Suspense } from "react";
import ReserveTrip from "@/components/features/booking/ReserveTrip";
import { Notice, PageHeading } from "@/components/ui/RideUI";

export const metadata: Metadata = { title: "Reserve your seats" };

export default function ReservePage() {
  return (
    <div className="ride-container ride-page">
      <Suspense fallback={<><PageHeading tag="Your journey" title="Reserve your seats" description="Select your seats and enter passenger details." /><Notice>Loading your journey…</Notice></>}>
        <ReserveTrip />
      </Suspense>
    </div>
  );
}
