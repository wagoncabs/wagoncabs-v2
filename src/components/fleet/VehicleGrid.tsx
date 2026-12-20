import { useRef } from 'react';
import { useStaggeredEntrance } from '../../hooks/useStaggeredEntrance';
import type { DrivingOption, Vehicle } from '../../types/fleet';
import { VehicleCard } from './VehicleCard';

interface VehicleGridProps {
  vehicles: Vehicle[];
  drivingOption: DrivingOption;
}

export function VehicleGrid({ vehicles, drivingOption }: VehicleGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const shownVehicleIds = vehicles.map((vehicle) => vehicle.id).join(',');

  useStaggeredEntrance(gridRef, shownVehicleIds);

  return (
    <div
      ref={gridRef}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
    >
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} drivingOption={drivingOption} />
      ))}
    </div>
  );
}
