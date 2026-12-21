export interface Vehicle {
  id: string;
  modelName: string;
  seatCount: number;
  pricePer24HoursInRupees: number;
  isAvailable: boolean;
  /** Leave empty until a real photo exists; the card shows a placeholder. */
  photoUrl?: string;
}

export type SeatFilter = "any" | "4" | "7";
export type BudgetBand =
  "any" | "under-6000" | "6000-to-7999" | "8000-and-above";
export type DrivingOption = "self-drive" | "with-driver";
export type SortOrder =
  "price-low-to-high" | "price-high-to-low" | "most-seats";

export interface FleetFilters {
  seats: SeatFilter;
  budget: BudgetBand;
  driving: DrivingOption;
  sortOrder: SortOrder;
}

export interface SelectOption<Value extends string> {
  value: Value;
  label: string;
}

export interface PriceRange {
  minInclusive: number;
  maxExclusive: number;
}
