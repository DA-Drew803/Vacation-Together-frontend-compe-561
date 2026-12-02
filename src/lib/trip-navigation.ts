import type { Trip } from "@/lib/api/trip";

export function getTripHref(trip: Pick<Trip, "id" | "state">) {
  const destination = ["CLOSED", "FINALIZED"].includes(trip.state.toUpperCase())
    ? "itinerary"
    : "plan";

  return `/trips/${trip.id}/${destination}`;
}
