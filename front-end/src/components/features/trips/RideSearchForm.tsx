"use client";

import { useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useApi } from "@/lib/use-api";
import { cambodiaDate, searchHref, suggestedCities } from "@/services/trips.service";
import type { RideSearch, Route } from "@/services/trips.service";
import TripSearchForm from "./TripSearchForm";

const subscribeToDate = () => () => {};

export default function RideSearchForm({ search }: { search: RideSearch }) {
  const router = useRouter();
  const pathname = usePathname();
  const minimumDate = useSyncExternalStore(subscribeToDate, cambodiaDate, () => undefined);
  const { data: routes } = useApi<Route[]>("/routes");
  const options = routes?.flatMap((route) => [route.location?.name, route.destination]) ?? [];
  const locations = [...new Set([search.from, search.to, ...suggestedCities, ...options].filter((city): city is string => Boolean(city)))];

  return (
    <TripSearchForm
      locations={locations}
      initialSearch={search}
      minimumDate={minimumDate}
      onSearch={(query) => router.push(searchHref(query), { scroll: pathname !== "/trips" })}
    />
  );
}
