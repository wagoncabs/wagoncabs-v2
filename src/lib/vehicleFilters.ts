import { PRICE_RANGE_BY_BUDGET_BAND } from "../data/fleetFilterOptions";
import type { FleetFilters, SortOrder, Vehicle } from "../types/fleet";

function matchesSeatFilter(
  vehicle: Vehicle,
  seats: FleetFilters["seats"],
): boolean {
  return seats === "any" || vehicle.seatCount === Number(seats);
}

function matchesBudgetBand(
  vehicle: Vehicle,
  budget: FleetFilters["budget"],
): boolean {
  const { minInclusive, maxExclusive } = PRICE_RANGE_BY_BUDGET_BAND[budget];
  const price = vehicle.pricePer24HoursInRupees;
  return price >= minInclusive && price < maxExclusive;
}

export function filterVehicles(
  vehicles: Vehicle[],
  filters: FleetFilters,
): Vehicle[] {
  if (!vehicles || vehicles.length <= 0) {
    return [];
  }
  return vehicles.filter(
    (vehicle) =>
      matchesSeatFilter(vehicle, filters.seats) &&
      matchesBudgetBand(vehicle, filters.budget),
  );
}

const compareBySortOrder: Record<
  SortOrder,
  (a: Vehicle, b: Vehicle) => number
> = {
  "price-low-to-high": (a, b) =>
    a.pricePer24HoursInRupees - b.pricePer24HoursInRupees,
  "price-high-to-low": (a, b) =>
    b.pricePer24HoursInRupees - a.pricePer24HoursInRupees,
  "most-seats": (a, b) => b.seatCount - a.seatCount,
};

export function sortVehicles(
  vehicles: Vehicle[],
  sortOrder: SortOrder,
): Vehicle[] {
  return [...vehicles].sort(compareBySortOrder[sortOrder]);
}

export function selectVehiclesForDisplay(
  vehicles: Vehicle[],
  filters: FleetFilters,
): Vehicle[] {
  return sortVehicles(filterVehicles(vehicles, filters), filters.sortOrder);
}

export function findCheapestDailyRate(vehicles: Vehicle[]): number {
  return Math.min(
    ...vehicles.map((vehicle) => vehicle.pricePer24HoursInRupees),
  );
}
