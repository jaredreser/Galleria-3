# Galleria 3 project status

## Release target

Keep all development and publication in **jaredreser/Galleria-3**, branch **main**, and the separate **Galleria 3** Site named in [AGENTS.md](AGENTS.md). The release starts owner-private. Keep the Site's current audience on later updates. Check for changes in both repositories first. Compare the file trees, including `dist/`, tools and docs. The Site has a separate Git history and an additional `.openai/hosting.json` that serves `dist/` directly.

The source snapshot was imported from release 181, commit `a2995f689361ddc9422230c5d62c482654316b55`. The predecessor and its Site are separate projects. Archived handoff files preserve historical technical information only.

## Layout

- `dist/valley-grid.mjs` defines the world boundary, main coordinates and Sherman Way grades. Coordinates are in the existing tracing grid, 0.31 metres per unit. X increases east and Z increases south. Y and vertical clearances are in metres.
- `road-grid.mjs`, `regional-access-plan.mjs`, `surface-streets-plan.mjs`, `regional-roads-plan.mjs` and `freeway-plan.mjs` define the major corridors, shorter links, pavement, crossings and ramps. `sherman-underpass.mjs` draws the lower road. A height probe under the runway must preserve its previous elevation.
- `valley-places-plan.mjs` holds visitor stops, occupied lots and collision queries. `valley-blocks.mjs` supplies secondary facades. `valley-recreation-plan.mjs` defines the velodrome and garden bridge. Named sites, traffic signals, yards, parks and shops use a shared indexed mesh builder and one sign atlas. Fine detail draws near the camera. Check the packed index range, atlas capacity, mobile texture sizes and camera visibility before adding scenery.
- `valley-directory.mjs`, `valley-guide.mjs`, `valley-map.mjs` and `valley-guide.css` provide the regional guide. A pin may sit on the building while its visit starts across the street. Keep landmark names and addresses separate from reward and discovery identifiers. The mall directory and roof rules still come from `curated-directory.mjs` and `walk.mjs`.
- Changes to an existing location may also require moving its rigid model, parking, route, collision geometry, viewpoints, bookmarks, exploration hints, nearby poles and screenshots. Keep saved IDs stable. The damage grid migrates earlier extents in world coordinates.
- `street-geometry.mjs` clips pavement in a west-to-east sweep. Individual rings still determine whether points are inside an excluded region. Keep the paint exclusion rings static once passed to the line clipper. The bounds cache uses their identity.

## Startup and rendering

The entry page requests the main scene modules early. The small sunset drawing in `valley-horizon.svg` appears while the scene loads. The first render hides it and the still-view controller removes the title styling. The scene uses the original animation loop. Distant palms switch to simplified meshes and enclosed shop details drop out of exterior views when walls are intact.

In the initial release the 1980s geometry check counts about 122 MiB of unique buffers, roughly 17 MiB above the imported game. The compact texture check estimates 143 MiB. Those figures describe different test workloads. They exclude some browser and graphics driver costs. Check actual navigation on a phone when changing draw distance or adding a texture atlas.

## Visitor guide

Run `node tools/print-valley-guide.mjs` from the repository root to regenerate the 1980s PDF and PNG included in the README. It requires the same Canvas library and Liberation fonts as the native renderer. The script uses the in-game road projection and directory. Review close pins on Ventura when locations change. The second PDF page uses 12 of the street views and their map numbers. Supply an absolute output prefix outside the checkout followed by an HTTPS site origin to generate a personal PDF with visit links on both pages. Keep private addresses out of the distributed files.

The street guide stills come from the [native review workflow](tools/native-review/README.md). Only a visitor without WebGL who selects a stop requests the corresponding WebP. The street guide does not add the entire set to scene memory. The public stills use starter vehicles and the locked neighborhood. After the mailbox unlock, the wider views at Gelson’s and Encino Car Wash use the revealed photo sheets. Render and check both states separately when changing the surroundings.

## Checks

Run the relevant Node scripts from the repository root. The game is buildless. Tests requiring an installed Canvas implementation use `@napi-rs/canvas`. See [native review](tools/native-review/README.md) for the offline GLES renderer and its lighting limitations.

| Coverage | Command |
| --- | --- |
| Map interaction, search, floor tabs, labels, links and visits | `node tools/check-valley-guide.mjs` |
| All bookmark arrivals, saved discovery IDs and vehicle rewards | `node tools/check-valley-bookmarks.mjs` |
| Opening screen, daylight stills, lighting modes and unlocks | `node tools/check-sky-fallback.mjs` |
| Roadside scenery, signs and travel lane clearance | `node tools/check-valley-clearance.mjs` |
| Continuous rides, parcels, recreation surfaces and parking | `node tools/check-valley-3.mjs` |
| Roads, turns, bridge clearances and truck bodies | `node tools/check-surface-streets.mjs` |
| Bridge decks, underpasses and airport approaches | `node tools/check-regional-access.mjs` |
| 101, 405 and ramps | `node tools/check-regional-roads.mjs` |
| Airport, parked aircraft and runway access | `node tools/check-van-nuys-airport.mjs` |
| Dam, trails and launch physics | `node tools/check-sepulveda-basin-physics.mjs`, `node tools/check-sepulveda-basin-scene.mjs`, `node tools/check-dam-runup.mjs` |
| Vehicle unlocks, exits and the 1880s trails | `node tools/check-hidden-vehicles.mjs`, `node tools/check-wilderness-driving.mjs` |
| Era transitions, fleet and damage migration | `node tools/check-time-travel-flow.mjs`, `node tools/check-vehicle-scenery.mjs`, `node tools/check-world-damage-migration.mjs` |
| Art and buffer allocations | `node tools/check-mobile-scene.mjs --mobile`, `node --expose-gc tools/check-geometry-memory.mjs` |

Historical release checks include frozen counts, coordinates and image hashes from earlier versions of the game. A change to a reference should be supported by a test of the corresponding current behavior. Renderer memory counts and controller tests do not measure a browser's frame rate or physical device stability.

## References

[Geographic inputs](tools/reference/valley/SOURCES.md) include TIGER/Line features, runway data, terrain profiles and coordinate conventions. [Landmark notes](tools/reference/valley/landmarks.md) identify the sources used to design the new models.
