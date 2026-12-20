import type {
  BudgetBand,
  DrivingOption,
  FleetFilters,
  PriceRange,
  SeatFilter,
  SelectOption,
  SortOrder,
} from '../types/fleet';

export const SEAT_OPTIONS: SelectOption<SeatFilter>[] = [
  { value: 'any', label: 'Any' },
  { value: '4', label: '4 seats' },
  { value: '7', label: '7 seats' },
];

export const BUDGET_OPTIONS: SelectOption<BudgetBand>[] = [
  { value: 'any', label: 'Any budget' },
  { value: 'under-6000', label: 'Under Rs. 6,000' },
  { value: '6000-to-7999', label: 'Rs. 6,000 to 7,999' },
  { value: '8000-and-above', label: 'Rs. 8,000 and above' },
];

export const DRIVING_OPTIONS: SelectOption<DrivingOption>[] = [
  { value: 'self-drive', label: 'Self-drive' },
  { value: 'with-driver', label: 'With a driver' },
];

export const SORT_OPTIONS: SelectOption<SortOrder>[] = [
  { value: 'price-low-to-high', label: 'Price: low to high' },
  { value: 'price-high-to-low', label: 'Price: high to low' },
  { value: 'most-seats', label: 'Most seats' },
];

/** The price range each budget band covers. `Infinity` means "no upper limit". */
export const PRICE_RANGE_BY_BUDGET_BAND: Record<BudgetBand, PriceRange> = {
  any: { minInclusive: 0, maxExclusive: Infinity },
  'under-6000': { minInclusive: 0, maxExclusive: 6000 },
  '6000-to-7999': { minInclusive: 6000, maxExclusive: 8000 },
  '8000-and-above': { minInclusive: 8000, maxExclusive: Infinity },
};

export const DEFAULT_FLEET_FILTERS: FleetFilters = {
  seats: 'any',
  budget: 'any',
  driving: 'self-drive',
  sortOrder: 'price-low-to-high',
};
