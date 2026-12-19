# Galleria 3 project status

## Release target

Keep all development and publication in **jaredreser/Galleria-3**, branch **main**, and the separate **Galleria 3** Site named in [AGENTS.md](AGENTS.md). The release starts owner-private. Keep the Site's current audience on later updates. Check for changes in both repositories first. Compare the file trees, including `dist/`, tools and docs. The Site has a separate Git history and an additional `.openai/hosting.json` that serves `dist/` directly.

The source snapshot was imported from release 181, commit `a2995f689361ddc9422230c5d62c482654316b55`. The predecessor and its Site are separate projects. Archived handoff files preserve historical technical information only.

## Enclosed mall

The 1980s and 1990s glass elevator now shares a single set of physical landings with two period finishes. The observation bay faces the open court, and the boarding side faces the bridges. The public `glass-lift` bookmark starts beside the call controls. The car starts at Level 2. See [court photographs, retail references and reconstruction choices](tools/reference/glass-lift-and-robinsons.md).

`glass-lift-plan.mjs` defines the local coordinates, cabin and access limits. `glass-lift.mjs` builds the moving car and fixed architecture. `robinsons-sales-plan.mjs` defines fixture locations for both the visible shop and collisions. `robinsons-sales.mjs` builds and groups the nearby sales floors. Keep the route from the mall to Ventura and the cross aisles to the stairs clear.

## Compact Valley

The playable rectangle is 3,850 × 4,570 tracing units, about 1.19 × 1.42 km. It covers 55% of the initial Galleria 3 area and 135% of the imported mall game area. The 101 and 405 keep their ramps. The eight main surface streets use 14 new junctions and the two detailed Ventura crossings at Hayvenhurst and Sepulveda. Remaining access pavement serves properties, the airfield, parks and the dam jump. The small map follows these same roads.

The 75 public stops include the original guide’s 57 destinations. The 66 named sites in `valley-places-plan.mjs` include 40 retained sites from the first Valley release and 26 new ones. Some represent several storefronts. Other landmarks such as the mall and airport have their own plans. Five background buildings each use a distinct model. The prior repeated shop strips and two extra showroom copies are gone. The saved journal, arcade, fleet and unlock identifiers remain independent of the map order.

## Layout

- `dist/valley-grid.mjs` defines the world boundary, main coordinates and Sherman Way grades. Coordinates are in the existing tracing grid, 0.31 metres per unit. X increases east and Z increases south. Y and vertical clearances are in metres.
- `road-grid.mjs`, `regional-access-plan.mjs`, `surface-streets-plan.mjs`, `regional-roads-plan.mjs` and `freeway-plan.mjs` define the major corridors, shorter links, pavement, crossings and ramps. `sherman-underpass.mjs` draws the lower road. A height probe under the runway must preserve its previous elevation.
- `valley-places-plan.mjs` holds visitor stops, occupied lots and collision queries. `valley-blocks.mjs` supplies secondary facades. `valley-recreation-plan.mjs` defines the velodrome and garden bridge. Named sites, traffic signals, yards, parks and shops use a shared indexed mesh builder and one sign atlas. Fine detail draws near the camera. The shared 2048 × 1536 atlas uses 191 of 192 cells, with some signs sharing a single cell. Check the packed index range, atlas capacity, mobile texture sizes and camera visibility before adding scenery.
- `valley-ventura.mjs` builds the intersection and theater row. `valley-districts.mjs` and `valley-grounds.mjs` cover the schools, additional commercial and civic buildings, sports and gardens. `valley-edges.mjs` supplies planted edges and turnarounds.
- `valley-directory.mjs`, `valley-guide.mjs`, `valley-map.mjs` and `valley-guide.css` provide the regional guide. A pin may sit on the building while its visit starts across the street. Keep landmark names and addresses separate from reward and discovery identifiers. The mall directory and roof rules still come from `curated-directory.mjs` and `walk.mjs`.
- Changes to an existing location may also require moving its rigid model, parking, route, collision geometry, viewpoints, bookmarks, exploration hints, nearby poles and screenshots. Keep saved IDs stable. The damage grid migrates earlier extents in world coordinates.
- `street-geometry.mjs` clips pavement in a west-to-east sweep. Individual rings still determine whether points are inside an excluded region. Keep the paint exclusion rings static once passed to the line clipper. The bounds cache uses their identity.

## Startup and rendering

The entry page requests the main scene modules early. The small sunset drawing in `valley-horizon.svg` appears while the scene loads. The first render hides it and the still-view controller removes the title styling. The scene uses the original animation loop. Distant palms switch to simplified meshes and enclosed shop details drop out of exterior views when walls are intact.

The compact 1980s map uses about 112.2 MiB of unique geometry buffers, up from 111.7 MiB before the enclosed-mall changes. The compact texture check estimates 144.5 MiB for its separate mobile workload. These figures exclude some browser and driver costs.

When a desktop browser offers idle callbacks and Three.js supports early texture upload, `drive-textures.mjs` prepares the existing sign and campus textures one sheet at a time. A pending job yields to movement, input or a busy frame. Performance mode, compact graphics, coarse pointers and devices reporting under 4 GB of memory use normal on-demand uploads. No extra scene is rendered. Check actual navigation on the target device for frame timing.

## Visitor guide

Run `node tools/print-valley-guide.mjs` from the repository root to regenerate the 1980s PDF and PNG included in the README. It requires the same Canvas library and Liberation fonts as the native renderer. The script uses the in-game road projection and directory. Review close pins on Ventura when locations change. The second PDF page uses 12 of the street views and their map numbers. The route takes a little over five minutes at the pace used in `check-valley-loop.mjs`. Running that check with `--trace /tmp/valley-drive.json` writes the 1980s vehicle poses to a new file for offline review. Supply an absolute output prefix outside the checkout followed by an HTTPS site origin to generate a personal PDF with visit links on both pages. Keep private addresses out of the distributed files.

The street guide stills come from the [native review workflow](tools/native-review/README.md). Only a visitor without WebGL who selects a stop requests the corresponding WebP. The street guide does not add the entire set to scene memory. The public stills use starter vehicles and the locked neighborhood. After the mailbox unlock, the wider views at Gelson’s and Encino Car Wash use the revealed photo sheets. Render and check both states separately when changing the surroundings.

## Checks

Run the relevant Node scripts from the repository root. The game is buildless. Tests requiring an installed Canvas implementation use `@napi-rs/canvas`. See [native review](tools/native-review/README.md) for the offline GLES renderer and its lighting limitations.

| Coverage | Command |
| --- | --- |
| Elevator geometry, bridges, boarding and rides | `node tools/check-glass-lift.mjs`, `node tools/check-exploration-actions.mjs` |
| Robinson’s aisles and the food court | `node tools/check-robinsons-stairs.mjs`, `node tools/check-food-court-renovation.mjs` |
| Map interaction, search, floor tabs, labels, links and visits | `node tools/check-valley-guide.mjs` |
| All bookmark arrivals, saved discovery IDs and vehicle rewards | `node tools/check-valley-bookmarks.mjs` |
| Opening screen, daylight stills, lighting modes and unlocks | `node tools/check-sky-fallback.mjs` |
| Road signs, lane clearance, building footprints and covered entrances | `node tools/check-valley-clearance.mjs` |
| Clockwise guide loop with the parked fleet in all three eras | `node tools/check-valley-loop.mjs` |
| Continuous rides, parcels, recreation surfaces and parking | `node tools/check-valley-3.mjs` |
| Roads, turns, bridge clearances and truck bodies | `node tools/check-surface-streets.mjs` |
| Bridge decks, underpasses and airport approaches | `node tools/check-regional-access.mjs` |
| 101, 405 and ramps | `node tools/check-regional-roads.mjs` |
| Airport, parked aircraft and runway access | `node tools/check-van-nuys-airport.mjs` |
| Dam, trails and launch physics | `node tools/check-sepulveda-basin-physics.mjs`, `node tools/check-sepulveda-basin-scene.mjs`, `node tools/check-dam-runup.mjs` |
| Vehicle unlocks, exits and the 1880s trails | `node tools/check-hidden-vehicles.mjs`, `node tools/check-wilderness-driving.mjs` |
| Era transitions, fleet and damage migration | `node tools/check-time-travel-flow.mjs`, `node tools/check-vehicle-scenery.mjs`, `node tools/check-world-damage-migration.mjs` |
| Idle texture uploads and input interruptions | `node tools/check-drive-textures.mjs` |
| Art and buffer allocations | `node tools/check-mobile-scene.mjs --mobile`, `node --expose-gc tools/check-geometry-memory.mjs` |

Historical release checks include frozen counts, coordinates and image hashes from earlier versions of the game. A change to a reference should be supported by a test of the corresponding current behavior. Renderer memory counts and controller tests do not measure a browser's frame rate or physical device stability.

## References

[Geographic inputs](tools/reference/valley/SOURCES.md) include TIGER/Line features, runway data, terrain profiles and coordinate conventions. [Landmark notes](tools/reference/valley/landmarks.md) and [street photographs](tools/reference/valley/compact.md) cover the architecture, address checks and geographic compromises.
