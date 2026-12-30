
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Ticket,
  BusFront,
  Route,
  Send,
  ExternalLink,
  LogOut,
  Bus,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Bookings",
    href: "/admin/bookings",
    icon: Ticket,
  },
  {
    name: "Buses",
    href: "/admin/buses",
    icon: BusFront,
  },
  {
    name: "Routes",
    href: "/admin/routes",
    icon: Route,
  },
  {
    name: "Trips",
    href: "/admin/trips",
    icon: Send,
  },
];

export default function Sidebar({ onSignOut }) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-[240px] flex-col bg-[#17352D] px-4 py-6 text-[#D1DDD7]">

      {/* Logo */}
      <Link
        href="/admin"
        className="mb-7 flex items-center gap-2.5 px-3"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D9F99D] text-[#17352D]">
          <Bus size={21} strokeWidth={2.2} />
        </div>

        <span className="text-xl font-bold tracking-tight text-[#D9F99D]">
          SwiftRide
        </span>
      </Link>

      {/* Navigation */}
      <nav className="flex flex-col gap-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href ||
                pathname.startsWith(item.href + "/");

          return (
            <Link
              key={item.name}
              href={item.href}
              className={`group flex items-center justify-between rounded-xl px-3 py-2.5 transition-all duration-200 ${
                isActive
                  ? "bg-[#294B3D] text-white"
                  : "text-[#C0D0C8] hover:bg-[#234438] hover:text-white"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={17} strokeWidth={1.7} />

                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </div>

              {isActive && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#D9F99D]" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto border-t border-[#315044] pt-4">

        <Link
          href="/"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#C0D0C8] transition hover:bg-[#234438] hover:text-white"
        >
          <ExternalLink size={16} strokeWidth={1.7} />
          Customer website
        </Link>

        <button
          onClick={onSignOut}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-[#C0D0C8] transition hover:bg-[#234438] hover:text-white"
        >
          <LogOut size={16} strokeWidth={1.7} />
          Sign out
        </button>

      </div>
    </aside>
  );
}
