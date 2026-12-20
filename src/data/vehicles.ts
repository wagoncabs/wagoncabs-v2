import type { Vehicle } from '../types/fleet';

/** Placeholder until each real model name is added. */
const MODEL_NAME_TO_BE_FILLED_IN = '[Model name]';

function createVehicle(
  vehicleNumber: number,
  seatCount: number,
  pricePer24HoursInRupees: number,
): Vehicle {
  return {
    id: `vehicle-${String(vehicleNumber).padStart(2, '0')}`,
    modelName: MODEL_NAME_TO_BE_FILLED_IN,
    seatCount,
    pricePer24HoursInRupees,
    isAvailable: true,
  };
}

export const vehicles: Vehicle[] = [
  createVehicle(1, 4, 5500),
  createVehicle(2, 4, 7500),
  createVehicle(3, 4, 8500),
  createVehicle(4, 4, 5500),
  createVehicle(5, 7, 7500),
  createVehicle(6, 4, 8500),
  createVehicle(7, 4, 8000),
  createVehicle(8, 7, 7500),
  createVehicle(9, 4, 5500),
  createVehicle(10, 4, 8500),
  createVehicle(11, 4, 8500),
  createVehicle(12, 7, 7500),
  createVehicle(13, 7, 7500),
];
