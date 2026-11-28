import { routes, routeName } from "@/data/routes";
import type { RouteOption } from "@/components/BookingForm";

/** Serializable route list passed to the client-side booking form. */
export const routeOptions: RouteOption[] = routes.map((r) => ({
  slug: r.slug,
  name: routeName(r),
  price: r.pricePerPerson,
  departures: r.departures,
}));
