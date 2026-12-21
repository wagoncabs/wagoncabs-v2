import { useState, type FormEvent } from "react";
import {
  BUDGET_OPTIONS,
  DEFAULT_FLEET_FILTERS,
  DRIVING_OPTIONS,
  SEAT_OPTIONS,
} from "../../data/fleetFilterOptions";
import { getButtonClasses } from "../../lib/buttonStyles";
import { publishFleetFilters } from "../../lib/fleetFilterSync";
import type { FleetFilters } from "../../types/fleet";
import { SelectField } from "../ui/SelectField";

function scrollToFleetSection(): void {
  const fleetSection = document.getElementById("fleet");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  fleetSection?.scrollIntoView({
    behavior: prefersReducedMotion ? "auto" : "smooth",
  });
}

export default function HeroSearchForm() {
  const [searchChoices, setSearchChoices] = useState<FleetFilters>(
    DEFAULT_FLEET_FILTERS,
  );

  function updateChoice(changes: Partial<FleetFilters>) {
    setSearchChoices((currentChoices) => ({ ...currentChoices, ...changes }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    publishFleetFilters(searchChoices);
    scrollToFleetSection();
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-wrap items-end gap-4 rounded-2xl border border-line bg-white p-5 shadow-lg shadow-black/5"
    >
      <div className="grid w-full flex-[3_1_540px] grid-cols-1 gap-4 sm:grid-cols-3">
        <SelectField
          label="Seats"
          value={searchChoices.seats}
          options={SEAT_OPTIONS}
          onChange={(seats) => updateChoice({ seats })}
        />
        <SelectField
          label="Budget per day"
          value={searchChoices.budget}
          options={BUDGET_OPTIONS}
          onChange={(budget) => updateChoice({ budget })}
        />
        <SelectField
          label="Driving"
          value={searchChoices.driving}
          options={DRIVING_OPTIONS}
          onChange={(driving) => updateChoice({ driving })}
        />
      </div>

      <button
        type="submit"
        className={`${getButtonClasses("dark")} h-12 flex-[1_1_200px]`}
      >
        Show vehicles
      </button>
    </form>
  );
}
