"use client";

import Link from "next/link";
import Brand from "./Brand";

export type NavLink = { label: string; href: string };

type NavbarProps = {
  homeHref?: string;
  signInHref?: string;
  links?: readonly NavLink[];
  activeHref?: string;
  accountLabel?: string;
};

const defaultLinks = [
  { label: "Find a trip", href: "/" },
  { label: "My bookings", href: "/bookings" },
  { label: "Staff portal", href: "/admin" },
];

export default function Navbar({ homeHref = "/", signInHref = "/sign-in", links = defaultLinks, activeHref = "/", accountLabel = "Sign in" }: NavbarProps) {
  return (
    <header className="bg-ride-canvas">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-[66px] max-w-[1272px] items-center justify-between gap-4 px-4 md:grid md:min-h-20 md:grid-cols-[1fr_auto_1fr]">
        <div className="justify-self-start"><Brand href={homeHref} /></div>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <li key={href}>
              <Link href={href} aria-current={activeHref === href ? "page" : undefined} className="inline-flex min-h-11 items-center rounded text-sm font-medium text-ride-muted hover:text-ride-forest focus-visible:outline-2 focus-visible:outline-ride-forest aria-[current=page]:text-ride-forest">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={signInHref} className="hidden min-h-11 items-center justify-self-end rounded-full bg-ride-soft px-5 text-sm font-semibold hover:bg-ride-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ride-forest md:inline-flex">
          {accountLabel}
        </Link>

        <details className="relative md:hidden">
          <summary className="flex min-h-11 cursor-pointer list-none items-center rounded-full bg-ride-soft px-4 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-ride-forest [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <ul className="absolute right-0 z-10 mt-2 grid w-44 rounded-xl border border-ride-border bg-white p-1 shadow-lg">
            {[...links, { label: accountLabel, href: signInHref }].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")} aria-current={activeHref === href ? "page" : undefined} className="flex min-h-11 items-center rounded px-3 text-sm font-medium hover:bg-ride-light focus-visible:outline-2 focus-visible:outline-ride-forest">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
      </nav>
    </header>
  );
}
