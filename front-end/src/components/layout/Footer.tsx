import Link from "next/link";
import Brand from "./Brand";
import type { NavLink } from "./Navbar";

const defaultLinks = [
  { label: "Find a trip", href: "/" },
  { label: "My bookings", href: "/bookings" },
  { label: "Staff portal", href: "/admin" },
];

type FooterProps = {
  homeHref?: string;
  links?: readonly NavLink[];
};

export default function Footer({ homeHref = "/", links = defaultLinks }: FooterProps) {
  return (
    <footer className="bg-ride-forest text-white">
      <svg aria-hidden="true" className="absolute size-0">
        <filter id="swiftride-inverse-mark" colorInterpolationFilters="sRGB">
          <feColorMatrix values="-1 0 0 0 .960784 0 -1 0 0 1.164706 0 0 -1 0 .737255 0 0 0 1 0" />
        </filter>
      </svg>
      <div className="mx-auto max-w-[1272px] px-4">
        <div className="grid items-start gap-6 pt-[34px] pb-9 md:grid-cols-2 md:items-center">
          <div>
            <Brand href={homeHref} inverse />
            <p className="mt-[10px] text-[13px] text-[#c4d0c7]">Intercity shuttle travel across Cambodia.</p>
          </div>

          <nav aria-label="Footer navigation" className="md:justify-self-end">
            <ul className="flex flex-wrap gap-x-8 gap-y-1 text-[13px]">
              {links.map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="inline-flex min-h-11 items-center rounded hover:underline focus-visible:outline-2 focus-visible:outline-ride-lime">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-wrap justify-between gap-3 border-t border-[#426155] py-9 text-xs text-[#c4d0c7]">
          <p>© SwiftRide</p>
          <p>Phnom Penh, Cambodia</p>
        </div>
      </div>
    </footer>
  );
}
