import { SEAT_OPTIONS, SORT_OPTIONS } from "../../data/fleetFilterOptions";
import type { FleetFilters } from "../../types/fleet";
import { SelectField } from "../ui/SelectField";

interface FleetFilterBarProps {
  filters: FleetFilters;
  onFiltersChange: (changes: Partial<FleetFilters>) => void;
}

interface FilterChipProps {
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

function FilterChip({ label, isSelected, onSelect }: FilterChipProps) {
  const stateClasses = isSelected
    ? "border-ink bg-ink text-white"
    : "border-line-strong bg-white text-ink hover:bg-surface";

  return (
    <button
      type="button"
      aria-pressed={isSelected}
      onClick={onSelect}
      className={`min-h-11 rounded-full border-[1.5px] px-5 text-[15px] font-semibold transition-colors ${stateClasses}`}
    >
      {label}
    </button>
  );
}

export function FleetFilterBar({
  filters,
  onFiltersChange,
}: FleetFilterBarProps) {
  const isUnderSixThousandSelected = filters.budget === "under-6000";

  function toggleUnderSixThousand() {
    onFiltersChange({
      budget: isUnderSixThousandSelected ? "any" : "under-6000",
    });
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div
        role="group"
        aria-label="Quick filters"
        className="flex flex-wrap gap-2.5"
      >
        {SEAT_OPTIONS.map((seatOption) => (
          <FilterChip
            key={seatOption.value}
            label={seatOption.value === "any" ? "All" : seatOption.label}
            isSelected={filters.seats === seatOption.value}
            onSelect={() => onFiltersChange({ seats: seatOption.value })}
          />
        ))}
        <FilterChip
          label="Under Rs. 6,000"
          isSelected={isUnderSixThousandSelected}
          onSelect={toggleUnderSixThousand}
        />
      </div>

      <div className="w-full sm:w-auto">
        <SelectField
          label="Sort"
          value={filters.sortOrder}
          options={SORT_OPTIONS}
          onChange={(sortOrder) => onFiltersChange({ sortOrder })}
          isLabelInline
        />
      </div>
    </div>
  );
}
