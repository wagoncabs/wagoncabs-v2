import { useEffect, useState } from "react";
import type { Vehicle } from "../types/fleet";

export default function useApi() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch("/api/fleet.json", {
      method: "GET",
      mode: "same-origin",
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Edge runtime endpoint failed");
        }
        return response.json() as Promise<{ fleet: Vehicle[] }>;
      })
      .then((data) => {
        setVehicles(data.fleet);
      })
      .catch((e) => {
        console.error(`Server Endpoint Errored: ${(e as Error).message}`);
      });
  }, [page]);

  return { vehicles, loadPage: setPage };
}
