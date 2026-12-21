import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { useFleetFilters } from "../../hooks/useFleetFilters";
import { getButtonClasses } from "../../lib/buttonStyles";
import { selectVehiclesForDisplay } from "../../lib/vehicleFilters";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { FleetFilterBar } from "./FleetFilterBar";
import { VehicleGrid } from "./VehicleGrid";
import useApi from "../../hooks/useApi";

const INITIALLY_VISIBLE_VEHICLE_COUNT = 8;

export default function FleetSection() {
  const { vehicles, loadPage } = useApi();
  const { filters, updateFilters, resetFilters } = useFleetFilters();
  const [isShowingAllVehicles, setIsShowingAllVehicles] = useState(false);

  const matchingVehicles = useMemo(() => {
    return selectVehiclesForDisplay(vehicles, filters);
  }, [filters, vehicles]);

  const visibleVehicles = isShowingAllVehicles
    ? matchingVehicles
    : matchingVehicles.slice(0, INITIALLY_VISIBLE_VEHICLE_COUNT);

  const hasMoreVehiclesToShow =
    matchingVehicles.length > INITIALLY_VISIBLE_VEHICLE_COUNT;
  const hasNoMatches = matchingVehicles.length === 0;

  return (
    <section id="fleet" className="py-16 md:py-20">
      <div className="mx-auto w-full max-w-[75rem] px-6 md:px-8">
        <div data-reveal className="flex flex-col gap-2">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Choose your ride
          </h2>
          <p className="text-[17px] text-muted">
            {vehicles.length} vehicles. Prices are per 24 hours. Tap Book to
            message us on WhatsApp.
          </p>
        </div>

        <div className="mt-6">
          <FleetFilterBar filters={filters} onFiltersChange={updateFilters} />
        </div>

        <p aria-live="polite" className="mt-4 text-sm text-muted">
          Showing {visibleVehicles.length} of {matchingVehicles.length} matching
          vehicles
        </p>

        <div className="mt-4">
          {hasNoMatches ? (
            <EmptyResults onResetFilters={resetFilters} />
          ) : (
            <VehicleGrid
              vehicles={visibleVehicles}
              drivingOption={filters.driving}
            />
          )}
        </div>

        {hasMoreVehiclesToShow && (
          <ShowMoreButton
            isShowingAllVehicles={isShowingAllVehicles}
            matchingVehiclesCount={matchingVehicles.length}
            setIsShowingAllVehicles={setIsShowingAllVehicles}
          />
        )}
      </div>
    </section>
  );
}

function EmptyResults({ onResetFilters }: { onResetFilters: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
      <h3 className="text-xl font-bold">No vehicles match those filters</h3>
      <p className="max-w-md text-ink-soft">
        Try widening the budget or seat count, or message us and we will find
        something that fits.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={onResetFilters}
          className={getButtonClasses("dark")}
        >
          Clear filters
        </button>
        <a
          href={buildWhatsAppLink(
            "Hi WagonCabs, I am looking for a vehicle. Can you help?",
          )}
          target="_blank"
          rel="noopener noreferrer"
          className={getButtonClasses("outline")}
        >
          Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}

function ShowMoreButton(props: {
  setIsShowingAllVehicles: Dispatch<SetStateAction<boolean>>;
  isShowingAllVehicles: boolean;
  matchingVehiclesCount: number;
}) {
  return (
    <>
      <div className="mt-9 flex justify-center">
        <button
          type="button"
          onClick={() =>
            props.setIsShowingAllVehicles((isShowingAll) => !isShowingAll)
          }
          className={getButtonClasses("outline")}
        >
          {props.isShowingAllVehicles
            ? "Show fewer vehicles"
            : `View all ${props.matchingVehiclesCount} vehicles`}
        </button>
      </div>
    </>
  );
}
