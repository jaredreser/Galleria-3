# Galleria 3 project status

## Release target

Keep all development and publication in **jaredreser/Galleria-3**, branch **main**, and the separate **Galleria 3** Site named in [AGENTS.md](AGENTS.md). The release starts owner-private. Keep the Site's current audience on later updates. Check for changes in both repositories first. Compare the file trees, including `dist/`, tools and docs. The Site has a separate Git history and an additional `.openai/hosting.json` that serves `dist/` directly.

The source snapshot was imported from release 181, commit `a2995f689361ddc9422230c5d62c482654316b55`. The predecessor and its Site are separate projects. Archived handoff files preserve historical technical information only.

## Time travel

Both era controls now resolve the current player position in the new world. Explicit directory, bookmark, viewpoint and trail commands still navigate. The time circuits and discovery requirements are unchanged. A different light still refreshes the ordinary travel allowance.

The controller in `dist/walk.mjs` holds a comparison position across automatic adjustments. Player movement supersedes it. `era-arrival.mjs` tests the original point, nearby levels, exits and local space using the real walking and vehicle queries. A vehicle in flight checks its full footprint over the new roof. A blocked time machine can hover. The kept coordinates are session state and are separate from directory URLs. See [the 1880s field notes](tools/reference/valley/landscape.md) for sources, scene placement and tests.

The 2000s Courtyard building now has a walkable ground floor at the old Elevator Court and Food Court coordinates. Keep the floor, entrances and facade cuts together. [Four-era notes](tools/reference/four-eras.md) describe the architectural source, artistic choices and covered viewpoints.

## Enclosed mall

The 1980s and 1990s glass elevators share a single set of physical landings with two period finishes. The observation bay faces the open court, and the boarding side faces the bridges. The public `glass-lift` bookmark starts beside the call controls. The car starts at Level 2. The 1990s car uses transparent tinted glass and satin steel in place of painted reflections. The Imperial Bank sign above the studio uses one layer of lettering. See [court photographs, retail references and reconstruction choices](tools/reference/glass-lift-and-robinsons.md).

`glass-lift-plan.mjs` defines the local coordinates, cabin and access limits. `glass-lift.mjs` builds the moving car and fixed architecture. `robinsons-sales-plan.mjs` defines fixture locations for both the visible shop and collisions. `robinsons-sales.mjs` builds and groups the nearby sales floors. Keep the route from the mall to Ventura and the cross aisles to the stairs clear.

## Compact Valley

The playable rectangle is 3,850 × 4,570 tracing units, about 1.19 × 1.42 km. It covers 55% of the initial Galleria 3 area and 135% of the imported mall game area. The 101 and 405 keep their ramps. The eight main surface streets use 14 new junctions and the two detailed Ventura crossings at Hayvenhurst and Sepulveda. Remaining access pavement serves properties, the airfield, parks and the dam jump. The small map follows these same roads.

The 1980s and 1990s guide lists 152 stops. The 2000s guide lists 151, with CVS at the Barnes & Noble address and no Comic Kid. The 137 named sites in `valley-places-plan.mjs` include the two walk-in shops on Balboa. Several sites include more than one storefront. Other landmarks such as the mall and airport have their own plans. Five background buildings each use a distinct model. The prior repeated shop strips and two extra showroom copies are gone. The saved journal, arcade, fleet and unlock identifiers remain independent of the map order.

The yellow house, its pool, carport and bookmark moved east together. Its rear garden ends seven tracing units inside the boundary. Take the last right from Burbank toward Fashion Square. The mailbox comes before the parking sign, which now stands by the north lot. The house stays out of the public list. The Valley tree palettes now use green foliage, and both sides of Beeps use the same five evenly spaced medallions.

The Muffler Man stands at the east end of the auto shop at 15237 Sherman Way. The two street photographs show his dark cap, curled moustache, white work shirt, jeans, boots and opposite hand positions. The red single-bit axe is a requested addition. `muffler-man.mjs` models it and the hands in one tilted coordinate frame. The geometry joins the shop’s existing batches. The shop, Kimberly Woods, Fickett Towers and 20 / 20 Video stills all show him. Maps search keeps the `sherman-muffler` address and journal key.

## The bend at the dam and the 2000s storefronts

- `valley-grid.mjs` sets the inside approach to the Hayvenhurst turn. The 60-unit centreline radius connects to Balboa. The road surface, junction, route signs, map and driving checks follow the same curve. Southern Hayvenhurst ends at Balboa. The airport section still starts at Victory. Tapia Brothers occupies the inside of the bend. Keep both the roadside board and the paths to the stand clear of the freeway piers.
- Stops 148 through 152 are Springbok, a second Subway, the McDonald’s and CVS at Sepulveda and Sherman Way, and First Financial Plaza. The DMV and the range keep their old keys. The original Ventura Subway and both Balboa restaurants remain available. The [location notes](tools/reference/valley/valley-revisited.md) explain the real addresses, period choices and reference images.
- `financial-plaza-plan.mjs` supplies the outline for the facades, map and collisions. Keep its east end clear of the Encino Professional Building. Home Savings lies behind the Encino Oak. The same angled stall coordinates in `corner-fixtures-plan.mjs` drive the parked cars and their collisions at the DMV.
- The Toys “R” Us and Blockbuster addresses keep their IDs, visits and positions. Their 2000s views use Vallarta and Koo Koo Roo. The indoor shelf and counter footprints are shared across eras. Rebuild both columns of the indoor WebP and AVIF when the restaurant changes. Use `photo` then `modern` with `historic-modern` in the page metadata. `check-blockbuster-video.mjs` checks both sets of signs, fixtures, doors, aisles and roof heights.
- `valley-brand-traces.mjs` and `valley-tenant-traces.mjs` supply the new artwork. Keep the folded freeway panels and short lines on the shared atlas. The current compact scene uses 253 of 256 tiles. Verify capacity with `node tools/check-mobile-scene.mjs --mobile`.

## Valley corners

- The [corner notes](tools/reference/valley/corners.md), [street references](tools/reference/valley/streets.md), [storefront photographs](tools/reference/valley/storefronts.md) and [dining references](tools/reference/valley/dining.md) cover 53 corner entries on the same eight roads. `valley-corners-plan.mjs` supplies the buildings, street-facing directions, visitor positions and directory rows. `corner-fixtures-plan.mjs` describes the fuel islands, drive clearances, courtyards, signs and roofs. Keep each model and its solids in the same local coordinates.
- The second In-N-Out at Balboa and Sherman Way reuses the complete restaurant, patio and drive aisle at 88.5% horizontal scale. Both have full-height doors and booths. The 2000s studio is an era override on `david-park`. The location survives a tenant change.
- 20 / 20 Video, its clapperboard and the film clue are at Victory and Sepulveda. Sherman Way has a McDonald’s at Balboa and another at Sepulveda, both on the southwest corners. The retired link still redirects to the first one. The overflow parking lot and hidden vehicle stay by Costco. Genesta Park and Newcastle Towers moved back from Ventura for the diner. Corbin Bowl now faces north at the west end of Ventura.
- `drive-in-artwork.mjs` stores the 1980s restaurant contours. `drive-in-signs.mjs` paints them locally onto the existing 2048 × 2048 texture. `corner-driveins.mjs` wraps the Kentucky Fried Chicken sign around a tapered drum.
- `scattered-house-layout.mjs` retains 28 houses and adds 16 curb-facing lots. The final three drives follow the diagonal of Van Nuys. `scattered-houses.mjs` builds the facades. `valley-yards.mjs` continues their paths and driveways to the curb.
- `valley-corners.mjs` dispatches the storefront builders. Shared art is cached in the street atlas. The large Toys “R” Us lettering, monument and projecting signs have their own artwork.
- Both Gelson’s stores share the script outlines, fourteen grocery meshes and the original stock texture. `van-nuys-market-plan.mjs` aligns the second shop’s cross aisle with its west doors. The grocery group disappears beyond 72 metres. `check-mobile-scene.mjs` verifies the shared buffers and `check-valley-corners.mjs` tests the fixtures and aisle.

## Valley favorites

- The six new parcels and two existing courtyard storefronts are stops 140–147. They share one set of positions in the three developed eras. The game combines years to keep the restaurants together. See the [source notes](tools/reference/valley/dining.md) for registration dates, sign references and approximations.
- `valley-dining-plan.mjs` describes walkable aisles, tables, the pool, the tractor and the patio. `valley-dining.mjs` and `tapia-bros.mjs` draw them. Keep the walkway from the east pond loop clear of the office. The rear bays of Executive Plaza are shorter. The existing Arby’s parcel and its arrival moved 32 units south for Boston Market.
- `encino-court-dining.mjs` builds CPK and Chin Chin in the existing arcade. The public viewpoints stay on the pavement. CPK’s lettering follows the curved second-floor beam. The two new signs, tables and awnings stay fixed when the carousel turns.
- `valley-dining-signs.mjs` draws the traced logos and sign panels on the original street atlas. When changing the artwork, check both 32-pixel label lanes, lights at night, the two Subway eras and the ends of the CPK sign. The game loads no remote art.
- Each new stop adds one sight and one separate reading to the journal. Check the approaches to Gelson’s on Van Nuys and 20/20 Video on Sepulveda so the restaurants across the road do not claim their prompts.

## Storefronts and the Tillman plant

- The Burbank Denny’s uses the original Sherman Way restaurant model, pole and dimensions. Facing north, the restaurant sits across Burbank from Continental Coin. Mobil takes the southeast corner. The original office is back east of the station. The field office in `van-nuys-dmv.mjs` now faces Victory between the 405 and Jack in the Box. The two corner viewpoints follow the slope into Sepulveda.
- `encino-restaurants.mjs` supplies Chevys and Jerry’s. The original print shop and studio moved west together, staying on the playable side of the barricade. The Encino Oak, tablet and route stay in place. A visit to `encino-cleaners` carries over to `chevys` on load.
- `valley-gardens.mjs` keeps the garden side of Tillman and adds the Victory Boulevard lettering on its north side. Both approaches count toward the same visit. `valley-shops.mjs` builds the two drive-through lanes at Fotomat, the Thrifty ice cream counter, period-specific Wherehouse panels and the Pep Boys parts and service building.
- Search Maps for a business or choose Unread street stories for the four new cards. Existing public stop numbers stay fixed. The directory appends these addresses after the Pink Cadillac Building.

## Valley stories, rewards and the western boundary

- [Valley Stories](tools/reference/valley/stories.md) covers the references and the compressed locations. Can-Am sits south of Victory near the west edge, in front of the velodrome bleachers. Birmingham High now occupies the northwest corner at Balboa. The old `#seven-victory` link visits the school.
- `western-ventura.mjs` draws the two landmarks beyond the Road Closed signs and the continuation of the boulevard. Keep both sites in `westScenery` and both cameras inside the playable area. The main Casa de Cadillac landmark is a separate building.
- `taekwondo-seal.mjs` draws the Tony Yoo decal on the window and awning in the 2000s. `encino-books.mjs` adds the Hayvenhurst-facing bookstore sign to both earlier eras. The recreation monument and its collision panels use the same 1.3 scale.
- Only the east house, its landscaping and its four palms are gated by `open-hayvenhurst-mailbox`. The ranch and end house share the normal building, terrain, flight, camera and damage paths. Preserve the existing saved interaction and all three area IDs.
- `valley-stories.mjs` supplies 24 sourced cards through the existing reader. Space reads on foot, I works in a vehicle, and the visible button supports touch. A nearby car keeps Space for boarding. Public stories credit the reading activity without unlocking any hidden tribute.

## Exploration and reward timing

- The journal uses the number of distinct goals completed divided by all 514 goals, rounded down. The 108 area and 146 landmark goals cover the 152 public addresses, each counted once across eras, plus storefronts, interiors, routes and other locations. The other categories cover 66 readings, 20 actions, 16 props, 51 Easter eggs, 58 cars driven, 22 special vehicles found and driven separately, four eras and the theater portal.
- `valley-discoveries.mjs` indexes public viewpoints and storefront approaches. The nearest sight wins each sample, even if it is already checked. Area goals retain their own floor, visibility and entrance requirements. The live map reads the journal to show unvisited stops and unread street stories in the current era. Filtering earns no credit.
- `exploration-catalog.mjs` gives the 30 street stories and 34 tribute cards separate keys, including at Sound City. `walk.mjs` records a reading when the player opens a card or a history display. The v3 journal keeps the local storage key, prior visits, vehicle unlocks and two specific history flags. Earlier saves did not identify the individual street stories that had been opened.
- `vehicle-unlocks.mjs` sets four 90-second intervals followed by twelve 120-second intervals. The cumulative goal threshold increases by two per step. `exploration-activity.mjs` measures active time, including arcade play. Waiting for discoveries can fill the current interval only. The earliest final reward is at 1,800 active seconds and 32 goals. An occupied parking space delays the parked vehicle and its notice. Several notices delayed together share one summary.
- The rewards-only replay in Explored clears the 16 earned vehicles and the reward clock while the player is out of a car. It keeps journal credit, mailbox state and driving records intact. The separate new-game command still resets the whole game.

Run `node tools/check-valley-loop.mjs --explore` for the ten-minute pacing check. The test steers one touring coupe around Ventura, Balboa, Sherman Way and Van Nuys at about 6 m/s. At ten active minutes the 1980s and 1990s journals showed 64 goals, the 2000s showed 63, and each showed 13%, six rewards and no readings. These are observations for this particular route. Other drives earn credit for the places seen along the way.

## Sepulveda between Burbank and Victory

From Burbank, the west side runs north past Continental Coin & Jewelry, Target, LA Fitness, Wendy’s and Jack in the Box. Target and Wendy’s parking positions follow the stalls in `north-retail-plan.mjs`. The 20 / 20 Video building faces west from the northeast corner of Victory, with its clapperboard beside the door. The guide keeps Target at number 19 and 20 / 20 Video at 60. The Hayvenhurst street tree row avoids the dam embankment and its approaches. `check-valley-additions.mjs` checks the street mesh against the road surface.

## Fashion Square and Encino Marketplace

[Plans, period references and photo credits](tools/reference/valley/fashion-square.md) cover both properties. The Valley map, two Fashion Square stops, Ferrari parking, `cvs` discovery key and saved journal goals keep their existing roles.

- `fashion-square-plan.mjs` keeps the outer parking and road grid. `squarePoint` and `squareLocal` convert between that grid and metres measured east and south of the central crossing. The ’80s have 16 storefronts and two open cross walks. The enclosed eras have 40 fronts including six food counters, a gallery 4.8 m above grade, two escalator banks and a covered connection to the south parking deck. Keep slopes, deck openings and rails in the shared plan so walking, vehicle and flight queries agree.
- `fashion-square.mjs` and `fashion-square-galleries.mjs` build the three versions. The mall has its own visibility groups in `architecture.mjs`. `fashion-square-art.mjs` shares a 2048 × 1751 canvas across the signs, window stock and floor. `era-arrival.mjs` considers both levels and the exact slope underfoot when the destination has an upper gallery.
- `encino-marketplace-plan.mjs` describes the rotunda, portico, trees, monument and local roof heights at 16461 Ventura. `encino-books.mjs` reuses two strips of the neighborhood atlas and the Galleria’s coffee emblem. The shared street entrance bookmark is `cvs` in all three developed periods. The address shows Barnes & Noble in the 1980s and 1990s and CVS in the 2000s.

## Balboa, Ventura and new signage

- `balboa-stops-plan.mjs` supplies the arcade banks, counter, comic bins, shelves, spinner and the playable cabinet positions. `balboa-stops.mjs` and `balboa-art.mjs` build both stores. Family Fun Arcade occupies the last west-side lot on Balboa. Heart’s moved 80 tracing units south, including its viewpoint. The map boundary stays fixed.
- Comic Kid faces west on the east side of Balboa, just north of Victory. Remove its shell, fixtures, pavement, solids, sign, directory row, map outline and still together in the 2000s. Its bookmark resolves to the street in that era.
- `balboa-rush.mjs` mounts an original 24-second game only when a visitor uses a RUSH machine. Leaving the game cancels its frame and listeners. The other arcades, journal and vehicle progression retain their existing IDs.
- `iceland.mjs` gives the rink a west-facing reconstruction of two photographed signs, a north entrance and a separate pole sign. `valley-civic.mjs` carries the hospital name across the entrance canopy. [Reference images and placement decisions](tools/reference/valley/icons.md#balboa-and-the-new-signs)

## Layout

- `dist/valley-grid.mjs` defines the world boundary, main coordinates and Sherman Way grades. Coordinates are in the existing tracing grid, 0.31 metres per unit. X increases east and Z increases south. Y and vertical clearances are in metres.
- `road-grid.mjs`, `regional-access-plan.mjs`, `surface-streets-plan.mjs`, `regional-roads-plan.mjs` and `freeway-plan.mjs` define the major corridors, shorter links, pavement, crossings and ramps. `sherman-underpass.mjs` draws the lower road. A height probe under the runway must preserve its previous elevation.
- `valley-places-plan.mjs` holds visitor stops, occupied lots and collision queries. `valley-blocks.mjs` supplies secondary facades. `valley-recreation-plan.mjs` defines the velodrome and garden bridge. Named sites, traffic signals, yards, parks and shops use a shared indexed mesh builder and one sign atlas. Fine detail draws near the camera. The shared 2048 × 2048 atlas uses 252 of 256 cells, with some signs sharing a single cell. Check the packed index range, atlas capacity, mobile texture sizes and camera visibility before adding scenery.
- `valley-ventura.mjs` builds the intersection and theater row. `valley-districts.mjs` and `valley-grounds.mjs` cover the schools, additional commercial and civic buildings, sports and gardens. `valley-edges.mjs` supplies planted edges and turnarounds.
- `valley-additions-plan.mjs` shares the shop fixtures, covered passages, roof profiles and era changes with `valley-music.mjs`, `valley-north.mjs`, `valley-east.mjs` and `valley-ventura-west.mjs`. The 1990s factory represents the early part of the decade. Its public key stays `van-nuys-assembly` when it becomes The Plant.
- The path between Marshalls and IHOP leads to Encino Place. Keep its arcade east of the dam jump approach. The carousel has a fixed fence and four moving batches, including two sets of alternating horses. `advanceCarousel` runs only within 36 metres, below 15 metres and with the court in front or nearby. The existing frame loop skips it while a panel is open or the player is in the wilderness. It is scenery.
- `in-n-out-plan.mjs` places the pedestrian entrances and drive-through on both lots in the three developed eras. At 4444 Van Nuys local u points south and local v points west. The dining room, drive aisle and patio are walkable. The menu and windows are scenery. The cinema and its arrival moved north together. The [placement notes](tools/reference/valley/icons.md#4444-van-nuys) cover the opening date and the 1980s exception.
- `valley-directory.mjs`, `valley-guide.mjs`, `valley-map.mjs` and `valley-guide.css` provide the regional guide. A pin may sit on the building while its visit starts across the street. Keep landmark names and addresses separate from reward and discovery identifiers. The mall directory and roof rules still come from `curated-directory.mjs` and `walk.mjs`.
- Changes to an existing location may also require moving its rigid model, parking, route, collision geometry, viewpoints, bookmarks, exploration hints, nearby poles and screenshots. Keep saved IDs stable. The damage grid migrates earlier extents in world coordinates.
- `street-geometry.mjs` clips pavement in a west-to-east sweep. Individual rings still determine whether points are inside an excluded region. Keep the paint exclusion rings static once passed to the line clipper. The bounds cache uses their identity.

## Startup and rendering

The entry page requests the main scene modules early. The small sunset drawing in `valley-horizon.svg` appears while the scene loads. The first render hides it and the still-view controller removes the title styling. The scene uses the original animation loop. Distant palms switch to simplified meshes and enclosed shop details drop out of exterior views when walls are intact.

The 1980s geometry check reports about 120.8 MiB of unique geometry buffers. The street geometry accounts for 12.71 MiB. Its signs and windows still share one 2048 × 2048 texture, with narrower panels packed across rows and long single lines of type sharing two 32-pixel bands per row. The carousel reuses this sheet. The compact texture check estimates 145.2 MiB for its separate mobile workload. These figures exclude some browser and driver costs.

When a desktop browser offers idle callbacks and Three.js supports early texture upload, `drive-textures.mjs` prepares the existing sign and campus textures one sheet at a time. A pending job yields to movement, input or a busy frame. Performance mode, compact graphics, coarse pointers and devices reporting under 4 GB of memory use normal on-demand uploads. No extra scene is rendered. Check actual navigation on the target device for frame timing.

## Visitor guide

Run `node tools/print-valley-guide.mjs` from the repository root to regenerate the 1980s PDF and PNG included in the README. It requires the same Canvas library and Liberation fonts as the native renderer. The script uses the in-game road projection and directory. Review close pins on Ventura when locations change. Pages two and three show Balboa, Sherman Way and Van Nuys. Page four follows Sepulveda from 20 / 20 Video at number 60 to Ventura. The original loop is on page five, followed by two pages of landmarks and the 1990s history page. The storefront tour on page nine includes stops 131–139. Page ten shows eight food stops in the 1990s at numbers 140–147. Page eleven features eight 2000s locations including the five additions. Can-Am replaces the old corner store at 104 and the Pink Cadillac Building is 130. Jack in the Box takes the vacated 106. LA Fitness, Balboa Tennis Court and 14724 Ventura are numbers 127–129. Append new entries when adding a stop to `valley-directory.mjs` so the printed numbers stay in sync with the recorded tour. The route takes a little over five minutes at the pace used in `check-valley-loop.mjs`. Running that check with `--trace /tmp/valley-drive.json` writes the 1980s vehicle poses to a new file for offline review. Supply an absolute output prefix outside the checkout followed by an HTTPS site origin to generate a personal PDF with visit links on all eleven pages. Two underlined captions lead to the 2000s versions of the martial arts school and bookstore address. Keep private addresses out of the distributed files.

The guide uses 278 small files across 455 daylight views. The street guide stills come from the [native review workflow](tools/native-review/README.md). Only a visitor without WebGL who selects a stop requests the corresponding WebP. The street guide does not add the entire set to scene memory. The public stills use starter vehicles and the neighborhood before the mailbox opens. After the mailbox unlock, the wider views at Gelson’s and Encino Car Wash use the revealed photo sheets. Render and check both states separately when changing the surroundings.

## Checks

Run the relevant Node scripts from the repository root. The game is buildless. Tests requiring an installed Canvas implementation use `@napi-rs/canvas`. See [native review](tools/native-review/README.md) for the offline GLES renderer and its lighting limitations.

| Coverage | Command |
| --- | --- |
| Elevator geometry, bridges, boarding and rides | `node tools/check-glass-lift.mjs`, `node tools/check-exploration-actions.mjs` |
| Robinson’s aisles and the food court | `node tools/check-robinsons-stairs.mjs`, `node tools/check-food-court-renovation.mjs` |
| Map interaction, search, floor tabs, labels, links and visits | `node tools/check-valley-guide.mjs` |
| All bookmark arrivals, saved discovery IDs and vehicle rewards | `node tools/check-valley-bookmarks.mjs` |
| Opening screen, daylight stills, lighting modes and unlocks | `node tools/check-sky-fallback.mjs` |
| Driver and pedestrian access to new sites, era geometry, Beeps letters, foliage and animated carousel | `node tools/check-valley-additions.mjs` |
| Both lanes, Muffler Man framing and axe visibility, store doors, fixtures and time-travel recovery | `node tools/check-valley-shops.mjs` |
| Playable cabinet and controls | `node tools/check-balboa-rush.mjs`, `node tools/check-time-travel-flow.mjs` |
| Fashion Square galleries, through routes, mall parking, sightlines and time travel | `node tools/check-fashion-square.mjs`, `node tools/check-era-arrival.mjs` |
| Ventura storefronts, local roof shapes and flight clearance | `node tools/check-neighborhood-retail.mjs`, `node tools/check-neighborhood-infill.mjs`, `node tools/check-flight-plan-queries.mjs` |
| Farm and dining stops, walking paths, porch clearances, story prompts and the previous 139 addresses | `node tools/check-valley-dining.mjs` |
| Corner placements, signs, walking access and full-size vehicles under eight gas station canopies | `node tools/check-valley-corners.mjs` |
| Parking, getting out, re-entry and reversing at 31 storefronts, including the two beside the runway tunnel | `node tools/check-open-ground.mjs` |
| House fronts, driveway directions, walls, roofs and side yards | `node tools/check-scattered-houses.mjs` |
| Moved drive-through, shop access and the four rental signs | `node tools/check-north-retail.mjs`, `node tools/check-twenty-video.mjs` |
| Nike tower summit and skyline visibility | `node tools/check-distant-landmark.mjs` |
| Both In-N-Out locations, doors, fixture collisions, driver-side service and return to the boulevard | `node tools/check-in-n-out.mjs` |
| Yellow house drive, carport, entry, pool and roof landings | `node tools/check-eastern-house.mjs` |
| Road signs, lane clearance, building footprints and covered entrances | `node tools/check-valley-clearance.mjs` |
| Clockwise guide loop and Iceland to the carport, with the parked fleet in all three eras | `node tools/check-valley-loop.mjs`, `node tools/check-valley-loop.mjs --from-iceland`, `node tools/check-valley-loop.mjs --explore` |
| Continuous rides, parcels, recreation surfaces and parking | `node tools/check-valley-3.mjs` |
| Roads, turns, bridge clearances and truck bodies | `node tools/check-surface-streets.mjs` |
| Bridge decks, underpasses and airport approaches | `node tools/check-regional-access.mjs` |
| 101, 405 and ramps | `node tools/check-regional-roads.mjs` |
| Airport, parked aircraft and runway access | `node tools/check-van-nuys-airport.mjs` |
| Dam, trails and launch physics | `node tools/check-sepulveda-basin-physics.mjs`, `node tools/check-sepulveda-basin-scene.mjs`, `node tools/check-dam-runup.mjs` |
| Required stops, story prompts, saved progress and vehicle milestones | `node tools/check-valley-discoveries.mjs`, `node tools/check-exploration-actions.mjs`, `node tools/check-vehicle-unlocks.mjs`, `node tools/check-vehicle-unlock-flow.mjs` |
| Journal, reading status, replay and delayed notices | `node tools/check-exploration-progress.mjs`, `node tools/check-exploration-observer.mjs`, `node tools/check-exploration-ui.mjs`, `node tools/check-vehicle-unlock-notices.mjs`, `node tools/check-active-play.mjs` |
| Hayvenhurst visibility and mailbox | `node tools/check-hayvenhurst-mailbox.mjs`, `node tools/check-hayvenhurst-reveal-world.mjs` |
| Vehicle unlocks, exits and the 1880s trails | `node tools/check-hidden-vehicles.mjs`, `node tools/check-wilderness-driving.mjs` |
| Office court doors, walking routes and shop signs | `node tools/check-office-court.mjs`, `node tools/check-modern-galleria.mjs`, `node tools/check-modern-store-signs.mjs` |
| Cross-era placement and flight clearances | `node tools/check-era-arrival.mjs`, `node tools/check-wilderness-ranch.mjs` |
| Era transitions, fleet and damage migration | `node tools/check-time-travel-flow.mjs`, `node tools/check-vehicle-scenery.mjs`, `node tools/check-world-damage-migration.mjs` |
| Idle texture uploads and input interruptions | `node tools/check-drive-textures.mjs` |
| Art and buffer allocations | `node tools/check-mobile-scene.mjs --mobile`, `node --expose-gc tools/check-geometry-memory.mjs` |

Historical release checks include frozen counts, coordinates and image hashes from earlier versions of the game. A change to a reference should be supported by a test of the corresponding current behavior. Renderer memory counts and controller tests do not measure a browser's frame rate or physical device stability.

## References

[Geographic inputs](tools/reference/valley/SOURCES.md) include TIGER/Line features, runway data, terrain profiles and coordinate conventions. [Landmark notes](tools/reference/valley/landmarks.md), [street photographs](tools/reference/valley/compact.md) and [roadside landmarks](tools/reference/valley/icons.md) cover the architecture, address checks and geographic compromises.
