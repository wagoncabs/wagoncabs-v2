import type { PrismicDocument } from "@prismicio/client";
import { getClient } from "../prismic";
import type { PrismicVehicleDocument } from "../types/PrismicResult";

type VehicleType = "Cab" | "Car" | "KDH";

export default {
  getFleetSection: async (page: number, vehicleType: string = "cab") => {
    return await getClient().getAllByType<PrismicVehicleDocument>(vehicleType, {
      //   pageSize: 8,
      //   page: page,
    });
  },
};
