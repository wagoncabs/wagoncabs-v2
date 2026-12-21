/**
 * Keeps the hero search form and the fleet section in sync.
 *
 * Every filter change goes through `publishFleetFilters`, which does two things:
 *   1. writes the filters into the page URL, so a filtered view can be shared or reloaded
 *   2. tells the fleet section about it with a browser event
 */
import {
  BUDGET_OPTIONS,
  DEFAULT_FLEET_FILTERS,
  DRIVING_OPTIONS,
  SEAT_OPTIONS,
  SORT_OPTIONS,
} from "../data/fleetFilterOptions";
import type { FleetFilters, SelectOption } from "../types/fleet";

const FLEET_FILTERS_CHANGED_EVENT = "fleet-filters-changed";

const URL_PARAM_NAMES = {
  seats: "seats",
  budget: "budget",
  driving: "driving",
  sortOrder: "sort",
} as const;

function pickValidOption<Value extends string>(
  rawValue: string | null,
  validOptions: SelectOption<Value>[],
  fallbackValue: Value,
): Value {
  const matchingOption = validOptions.find(
    (option) => option.value === rawValue,
  );
  return matchingOption ? matchingOption.value : fallbackValue;
}

export function readFleetFiltersFromUrl(urlSearch: string): FleetFilters {
  const params = new URLSearchParams(urlSearch);

  return {
    seats: pickValidOption(
      params.get(URL_PARAM_NAMES.seats),
      SEAT_OPTIONS,
      DEFAULT_FLEET_FILTERS.seats,
    ),
    budget: pickValidOption(
      params.get(URL_PARAM_NAMES.budget),
      BUDGET_OPTIONS,
      DEFAULT_FLEET_FILTERS.budget,
    ),
    driving: pickValidOption(
      params.get(URL_PARAM_NAMES.driving),
      DRIVING_OPTIONS,
      DEFAULT_FLEET_FILTERS.driving,
    ),
    sortOrder: pickValidOption(
      params.get(URL_PARAM_NAMES.sortOrder),
      SORT_OPTIONS,
      DEFAULT_FLEET_FILTERS.sortOrder,
    ),
  };
}

function writeFleetFiltersToUrl(filters: FleetFilters): void {
  const params = new URLSearchParams();

  // Only non-default values go in the URL, so the unfiltered page keeps a clean address.
  if (filters.seats !== DEFAULT_FLEET_FILTERS.seats)
    params.set(URL_PARAM_NAMES.seats, filters.seats);
  if (filters.budget !== DEFAULT_FLEET_FILTERS.budget)
    params.set(URL_PARAM_NAMES.budget, filters.budget);
  if (filters.driving !== DEFAULT_FLEET_FILTERS.driving)
    params.set(URL_PARAM_NAMES.driving, filters.driving);
  if (filters.sortOrder !== DEFAULT_FLEET_FILTERS.sortOrder)
    params.set(URL_PARAM_NAMES.sortOrder, filters.sortOrder);

  const queryString = params.toString();
  const newUrl = `${window.location.pathname}${queryString ? `?${queryString}` : ""}${window.location.hash}`;
  window.history.replaceState(null, "", newUrl);
}

export function publishFleetFilters(filters: FleetFilters): void {
  writeFleetFiltersToUrl(filters);
  window.dispatchEvent(
    new CustomEvent<FleetFilters>(FLEET_FILTERS_CHANGED_EVENT, {
      detail: filters,
    }),
  );
}

/** Returns a function that stops listening. */
export function subscribeToFleetFilters(
  onFiltersChanged: (filters: FleetFilters) => void,
): () => void {
  function handleEvent(event: Event) {
    onFiltersChanged((event as CustomEvent<FleetFilters>).detail);
  }

  window.addEventListener(FLEET_FILTERS_CHANGED_EVENT, handleEvent);
  return () =>
    window.removeEventListener(FLEET_FILTERS_CHANGED_EVENT, handleEvent);
}
