import { useEffect, useState } from "react";
import type { Vehicle } from "../types/fleet";
import api from "../api";

export default function useApi() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    api
      .getFleetSection(page)
      .then((value) => {
        console.log(value);
        const vehicles = value.map((vehicle) => {
          return {
            id: vehicle.id,
            photoUrl: vehicle.data.cab_images.url,
            pricePer24HoursInRupees: vehicle.data.rent_per_24h,
            seatCount: vehicle.data.seat_count,
            modelName: vehicle.data.vehicle_type,
            isAvailable: vehicle.data.is_vehicle_available,
          } as Vehicle;
        });
        setVehicles(vehicles);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [page]);

  return { vehicles, loadPage: setPage };
}
