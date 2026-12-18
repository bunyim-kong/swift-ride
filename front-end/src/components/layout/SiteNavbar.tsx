"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useApi } from "@/lib/use-api";
import type { Account } from "@/services/bookings.service";
import Navbar from "./Navbar";

export default function SiteNavbar() {
  const pathname = usePathname();
  const { data: account, retry } = useApi<Account>("/session");
  useEffect(() => {
    window.addEventListener("swiftride-session", retry);
    return () => window.removeEventListener("swiftride-session", retry);
  }, [retry]);
  const activeHref = pathname.startsWith("/trips") ? "/" : pathname;
  return <Navbar activeHref={activeHref} signInHref={account ? "/bookings" : "/sign-in"} accountLabel={account ? "Account" : "Sign in"} />;
}
