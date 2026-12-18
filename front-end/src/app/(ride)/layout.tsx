import { Suspense } from "react";
import type { ReactNode } from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import SiteNavbar from "@/components/layout/SiteNavbar";

export default function RideLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Suspense fallback={<Navbar />}><SiteNavbar /></Suspense>
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
