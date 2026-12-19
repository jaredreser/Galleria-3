# Comparing a location across four eras

## Try these places

Enter the DeLorean once to unlock the 1880s and unlimited travel. Both the era buttons and the Historical era menu use the same landing code. The separate Maps, bookmark and Return to trail commands still take you to their named destinations.

| Starting point | What changes |
| --- | --- |
| Ventura & Sepulveda | The camera keeps its position, direction and field of view. The 1880s trail crosses fields near the future intersection. |
| Elevator court | Look at the tiled 1980s lift, the 1990s teal cab, then a stepped pendant over the entrance to the Courtyard building. The 2000s plaza is 1.2 m higher. |
| Glass elevator | The 2000s passage looks through the south doors. Walk through the lobby to reach the public plaza. |
| Food court | The third floor gives way to the Courtyard building’s garden. Return before moving to recover the original floor. |
| Lake Balboa | Stand at the dock and select the 1880s to see a shallow seasonal wash. See the [landscape notes](valley/landscape.md). |
| Los Encinos | Walk north from the trail toward the spring-fed pond. The site and its interpretive markers remain accessible in all four eras. |

## Where the office comes from

Page 4 of the [Sherman Oaks Galleria leasing package](https://mayrealtyadvisors.com/wp-content/uploads/2016/08/Sherman-Oaks-Galleria-Marketing-Package.pdf#page=4) labels the first office floor, two open courts, service circulation, and an office lobby beside the coffee shop. It is a later leasing drawing. It provides evidence for the building layout, with limited information about earlier finishes or visitor access.

The map uses the same coordinate transform and footprints as `modern-footprints.mjs`. The larger courtyard lies under the old food court. The 2000s model opens its ground floor, with a short route through the lobby to the plaza immediately south of the existing Starbucks sign. The north light well remains closed. A small shopfront setback under the cinema overhang gives walkers room at the original lift’s call position. The desk, planting, pendant, doors, inlaid arrows and office partitions are interpretations. These decisions keep the original roads, upper floors, roof outlines and sign locations.

`office-court-plan.mjs` provides the openings, interior walls and furniture for rendering and walking. `modern-galleria.mjs` cuts the ground-floor panels on both sides of the passage. `office-court.mjs` uses the existing material batches plus brass and one small repeating tile. The new space is pedestrian only.

## Landing behavior

- Test the original plan coordinates first. Try supported floor heights and check for a walking route. The enclosed mall favors a sidestep on the same floor if a tenant has moved its walls. In the 1880s the old ground replaces the upper floors.
- When a wall or other obstruction blocks arrival, search outward and refine a local clear point. The next switch uses the original comparison position until the visitor actually moves. Turning the camera alone does not count as movement. Selecting the current era on foot rechecks the position without consuming a trip.
- Vehicle arrivals check the body, room to move or get out, and the complete airborne footprint. A DeLorean can hover above a newly appeared building. On a walking return, the parked time machine yields to the walker. A failed landing cancels the change without using a switch or removing an existing ramp.
- A comparison is session state. The address bar still uses the closest applicable directory bookmark. Static daytime images cover Elevator court, Glass elevator, the court overlook and both food court directions in the 2000s. They use the original camera and the new floor height. The 1880s unlock and free movement require WebGL.

## Verification

Run `node tools/check-time-travel-flow.mjs` for the actual controller bindings, movement, round trips, all twelve directions of travel between eras, clearance recovery and the flight cases. `node tools/check-era-arrival.mjs` probes the map with the production height and collision functions, including purposely obstructed positions. `node tools/check-office-court.mjs` checks walking paths against the visible meshes, doors, garden and roofs. `node tools/check-sky-fallback.mjs` checks the still viewer. The `modern-match-` cameras in `tools/native-review/cameras.mjs` use each original viewpoint, including the separate food court directions.
