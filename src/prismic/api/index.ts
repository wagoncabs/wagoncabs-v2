import { getClient } from "..";
import type { PrismicVehicleDocument } from "../../types/PrismicResult";

type VehicleType = "cab" | "car" | "kdh";

export default {
  getFleetSection: async (
    page: number = 1,
    vehicleType: VehicleType = "cab",
  ) => {
    return await getClient().getAllByType<PrismicVehicleDocument>(vehicleType, {
      //   pageSize: 8,
      //   page: page,
    });
  },
};
