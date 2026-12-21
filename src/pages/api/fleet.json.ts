import type { APIRoute } from "astro";
import api from "../../prismic/api";
import type { Vehicle } from "../../types/fleet";

export const prerender = false;

export const GET = (async (context) => {
  try {
    const prismicResponse = await api.getFleetSection();

    const vehicles = prismicResponse.map((vehicle, index) => {
      return {
        id: vehicle.id,
        modelName: vehicle.data.vehicle_type,
        seatCount: vehicle.data.seat_count,
        isAvailable: vehicle.data.is_vehicle_available,
        pricePer24HoursInRupees: vehicle.data.rent_per_24h,
        photoUrl: vehicle.data.cab_images.url,
      } as Vehicle;
    });

    const responseBody = JSON.stringify({ fleet: vehicles });

    return new Response(responseBody, {
      status: 200,
      statusText: "Successfull",
      headers: { ["Content-Type"]: "application/json" },
    });
  } catch (e) {
    console.log(e);
    return new Response(JSON.stringify(e), { status: 500 });
  }
}) satisfies APIRoute;
