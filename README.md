# Galleria 3

Explore a compact, playable San Fernando Valley around the Sherman Oaks Galleria. Walk through the original mall in the 1980s or 1990s, switch to the open-air 2000s, or unlock a trip back to the 1880s. The developed eras share a road network and 57 public destinations. The 1880s landscape keeps its own trails.

| Ventura & Sepulveda | Sherman Way at Woodley |
| --- | --- |
| ![The Galleria at the intersection of Ventura and Sepulveda](dist/valley-views/galleria.webp) | ![The neon Beeps sign by the diner at Sherman Way](dist/valley-views/beeps.webp) |
| **Van Nuys City Hall** | **The Japanese Garden** |
| ![The Art Deco tower and palms outside Van Nuys City Hall](dist/valley-views/van-nuys-city-hall.webp) | ![The red arched garden bridge over the pond](dist/valley-views/japanese-garden.webp) |

## Start exploring

Choose **Maps**, then select a place from the list or tap a pin and choose **Visit**. Search by street or landmark, narrow the list to a neighborhood, or use **Find me** to center the map on your position. Drag to pan and pinch, scroll, or use the zoom buttons. **Full map** restores the overview. The blue arrow shows which direction you face. The other tabs open the Galleria floor plans.

Use **W A S D** or the arrow keys to walk. Drag the scene to look around. Stand beside an unlocked car and press **Space** or **Drive**. Use **W** to accelerate, **A** and **D** to steer, and **B** to brake. Stop before getting out. **M** opens the current map. Open **?** for touch controls, flight, the bicycle, films and the exploration journal.

### Two drives to try

- From Ventura and Sepulveda, drive west on Ventura past the shops in Encino. Turn north on Balboa. Watch for Los Encinos on the east side, Fire Station 83 on the west and the green expanse of the basin beyond the freeway. Continue to Victory for Lake Balboa, the Japanese Garden and the velodrome.
- Continue north to Sherman Way and turn east. Follow the road under the airport runway, stop at Beeps by Woodley, then turn south on Van Nuys Boulevard. Pass the Fox, City Hall, Auto Row and the hospitals before returning to Ventura. Casa de Cadillac is just east of the corner.

### Take a map along

The [printable 1980s street guide](docs/valley-guide.pdf) shows every public stop, grouped by neighborhood. The reverse side takes you from the Galleria to Casa de Cadillac in 12 street views. Each number matches a pin on the map. Print on 11 × 17 inch paper or choose **Fit** for letter size. Open Maps in the game and search for a name from the guide. Some signs and stores change when you switch decades.

[![Map of the San Fernando Valley with 57 numbered stops](docs/valley-guide.png)](docs/valley-guide.pdf)

## Geography

The playable area measures about 1.63 by 1.90 km. The Galleria and its interior retain their original scale. Distances between districts shrink by different amounts to keep the drives short. The game follows the order of real streets and uses representative intersections, buildings, parks and flood-control landmarks.

| West to east | North to south |
| --- | --- |
| Balboa Boulevard | Sherman Way |
| Hayvenhurst Avenue | Victory Boulevard |
| Sepulveda Boulevard | Burbank Boulevard |
| Van Nuys Boulevard | Ventura Boulevard |

Hayvenhurst has **two separate sections**. The southern road ends at Burbank, and the airport section resumes at Victory. Use Balboa, Woodley or Sepulveda to cross the basin. Burbank bends through the floodplain, Ventura angles along the foothills, and the river passes under bridges and through the dam. The 101, the 405 and their connecting ramps are drivable.

The map draws on [geographic data](tools/reference/valley/SOURCES.md) and [architectural references](tools/reference/valley/landmarks.md). See the [uncompressed study area](tools/reference/valley/reference.png). These are interpretive models. Some names, secondary links, storefronts and dates are approximate. Most new buildings are exterior landmarks. The 58-vehicle fleet, exploration rewards and hidden finds remain separate from the public map.

## Run locally

Serve the contents of `dist/` from a static HTTP server with JavaScript modules enabled. For example, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory dist` and visit [the local game](http://127.0.0.1:8000/). No build step or external map API is needed. With WebGL disabled, the Valley directory can still show daytime views. These use the game’s models and viewpoints with approximate lighting. They load individually on demand. Full movement requires WebGL. The **Graphics** menu includes a Performance setting.

Progress is stored in the current browser and site origin. A separate Galleria 3 site starts with its own save. The project does not modify a Galleria 2 save or deployment.

## Maintaining the project

See [project status](PROJECT_STATUS.md) for the release target, source layout and tests. The [historical guide](docs/archive/README.md) and [handoff](docs/archive/PROJECT_STATUS.md) preserve earlier design and validation notes.

The repository includes its [MIT license](LICENSE) and the [Apache 2.0 license of the imported project](LICENSE-Galleria-2.0). Existing artwork, trademarks, fonts, audio and other third-party materials retain their respective rights. The new Valley models are built locally from geometry and painted signs. Survey photographs and map tiles are not loaded by the game.
