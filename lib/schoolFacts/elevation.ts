import locations from "./campusLocations.json";
import elevations from "./campusElevations.json";
import { getVerifiedSchoolFacts } from "./pilot";

/** Static USGS 3DEP bare-earth terrain samples, queried 2026-12-22.
 * Coordinates matched to each College Scorecard institution locator.
 * Values are approximate ground elevation at one point, not a stadium or
 * whole-campus average, and are rounded to the nearest 10 feet.
 * Existing reviewed pilot references take priority in both views.
 */
export function getCampusElevation(slug: string) {
  const pilot = getVerifiedSchoolFacts(slug)?.location;
  if (pilot) return pilot;
  const point = locations[slug as keyof typeof locations];
  const sample = elevations[slug as keyof typeof elevations];
  if (!point || !sample || point.latitude !== sample.latitude || point.longitude !== sample.longitude) return undefined;
  const elevationFeet = Math.round(sample.meters / .3048 / 10) * 10 || 0;
  return {
    elevationFeet,
    reference: "Campus locator point · USGS 3DEP terrain",
    source: { label: "USGS 3D Elevation Program", href: "https://www.usgs.gov/3d-elevation-program/about-3dep-products-services" },
  };
}
