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

## Visitor guide

Run `node tools/print-valley-guide.mjs` from the repository root to regenerate the 1980s PDF and PNG included in the README. It requires the same Canvas library and Liberation fonts as the native renderer. The script uses the in-game road projection and directory. Review close pins on Ventura when locations change. Supply an absolute output prefix outside the checkout followed by an HTTPS site origin to generate a personal PDF with visit links. Keep private addresses out of the distributed files.

The street guide stills come from the [native review workflow](tools/native-review/README.md). Only a visitor without WebGL who selects a stop requests the corresponding WebP. The street guide does not add the entire set to scene memory.

## Checks

Run the relevant Node scripts from the repository root. The game is buildless. Tests requiring an installed Canvas implementation use `@napi-rs/canvas`. See [native review](tools/native-review/README.md) for the offline GLES renderer and its lighting limitations.

| Coverage | Command |
| --- | --- |
| Map interaction, search, floor tabs, labels, links and visits | `node tools/check-valley-guide.mjs` |
| Continuous rides, parcels, recreation surfaces and parking | `node tools/check-valley-3.mjs` |
| Roads, turns, bridge clearances and truck bodies | `node tools/check-surface-streets.mjs` |
| 101, 405 and ramps | `node tools/check-regional-roads.mjs` |
| Airport, parked aircraft and runway access | `node tools/check-van-nuys-airport.mjs` |
| Dam, trails and launch physics | `node tools/check-sepulveda-basin-physics.mjs`, `node tools/check-sepulveda-basin-scene.mjs`, `node tools/check-dam-runup.mjs` |
| Vehicle unlocks, exits and the 1880s trails | `node tools/check-hidden-vehicles.mjs`, `node tools/check-wilderness-driving.mjs` |
| Era transitions, fleet and damage migration | `node tools/check-time-travel-flow.mjs`, `node tools/check-vehicle-scenery.mjs`, `node tools/check-world-damage-migration.mjs` |
| Art and buffer allocations | `node tools/check-mobile-scene.mjs --mobile`, `node --expose-gc tools/check-geometry-memory.mjs` |

Historical release checks include frozen counts, coordinates and image hashes from earlier versions of the game. A change to a reference should be supported by a test of the corresponding current behavior. Renderer memory counts and controller tests do not measure a browser's frame rate or physical device stability.

## References

[Geographic inputs](tools/reference/valley/SOURCES.md) include TIGER/Line features, runway data, terrain profiles and coordinate conventions. [Landmark notes](tools/reference/valley/landmarks.md) identify the sources used to design the new models.
