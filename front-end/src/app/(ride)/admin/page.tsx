import type { Metadata } from "next";
import StaffPortal from "@/components/features/admin/StaffPortal";
import { PageHeading } from "@/components/ui/RideUI";

export const metadata: Metadata = { title: "Staff portal" };

export default function StaffPage() {
  return (
    <div className="ride-container ride-page">
      <PageHeading tag="SwiftRide operations" title="Staff portal" description="Review upcoming departures, reservations, and station payments." />
      <StaffPortal />
    </div>
  );
}
