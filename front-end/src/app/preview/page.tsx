import type { Metadata } from "next";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import ComponentPreview from "./ComponentPreview";

export const metadata: Metadata = {
  title: "Component preview | SwiftRide",
};

const links = [
  { label: "Find a trip", href: "#trips" },
  { label: "My bookings", href: "#booking" },
  { label: "Staff portal", href: "#staff" },
];

export default function PreviewPage() {
  return (
    <>
      <Navbar homeHref="/preview" links={links} activeHref="#trips" signInHref="#sign-in" />
      <ComponentPreview />
      <Footer homeHref="/preview" links={links} />
    </>
  );
}
