import { useCallback, useEffect, useState } from "react";
import { DEFAULT_FLEET_FILTERS } from "../data/fleetFilterOptions";
import {
  publishFleetFilters,
  readFleetFiltersFromUrl,
  subscribeToFleetFilters,
} from "../lib/fleetFilterSync";
import type { FleetFilters } from "../types/fleet";

export function useFleetFilters() {
  // Start from the defaults so server and browser render the same HTML,
  // then pick up any filters found in the URL once the page is live.
  const [filters, setFilters] = useState<FleetFilters>(DEFAULT_FLEET_FILTERS);

  useEffect(() => {
    setFilters(readFleetFiltersFromUrl(window.location.search));
    const unsubFunciton = subscribeToFleetFilters(setFilters);
    return unsubFunciton;
  }, []);

  const updateFilters = useCallback(
    (changes: Partial<FleetFilters>) =>
      publishFleetFilters({ ...filters, ...changes }),
    [filters],
  );

  const resetFilters = useCallback(
    () =>
      publishFleetFilters({
        ...DEFAULT_FLEET_FILTERS,
        driving: filters.driving,
      }),
    [filters.driving],
  );

  return { filters, updateFilters, resetFilters };
}
