# School campus geography — source and maintenance notes
Updated December 22, 2026.

## Coordinates
`lib/schoolFacts/campusLocations.json` contains 361 CTG school slugs matched to the March 16, 2023 College Scorecard/IPEDS coordinates extract (https://github.com/ryan-serpico/us-college-coordinates/blob/main/output/college_coordinates.csv; primary program https://collegescorecard.ed.gov/data/). Match by institution, city, state and UNITID. The five pilot reference points in `pilot.ts` take precedence. Campus points are approximate and are not a venue address or a navigation aid.

## State maps
2024 U.S. Census Bureau cartographic boundary shapefile (1:500,000) from https://www.census.gov/geographies/mapping-files/2024/geo/carto-boundary-file.html.
Input: https://www2.census.gov/geo/tiger/GENZ2024/shp/cb_2024_us_state_500k.zip (SHA-256 3e81cbb6cf5f60d9b01ef3e730afa14d61ce5f784252a0b33a696135e71447bc).
Converted with GDAL ogr2ogr to EPSG:4326, geographic coordinates rounded to 5 decimal places; simplified to 0.06 degrees for 46 states/DC and 0.03 degrees for CA, IL, NJ, NY and TX. Shape simplification was selected by exact even-odd point-in-polygon checks for all 361 matched locations and the five pilot points, not by moving the markers. Kept all polygon rings and all 50 states and DC, excluding territories. These small locator illustrations are not legal boundary or navigation maps.

## Terrain elevation
For 356 previously unverified school elevations, the official USGS 3DEP bare-earth dynamic elevation service was sampled on December 22, 2026; the service metadata reported data published through November 23, 2026. Source: https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer. Source documentation: https://www.usgs.gov/3d-elevation-program/about-3dep-products-services and https://pubs.usgs.gov/tm/11b9/tm11B9.pdf.
The getSamples operation accepted groups of 30 WGS84 multipoints. Responses can be out of order; locationId and returned coordinates were validated before matching values to slugs. Raw values in meters (stored to three decimal places) are converted to feet at 0.3048 m/ft and rounded to the nearest 10 ft for publication. A campus can span a range of elevation; these are estimates of terrain at the locator point, not stadium elevations or whole-campus averages. The existing five independently sourced pilot elevation references retain precedence. No API calls are made while visitors load a profile or print KYO.
