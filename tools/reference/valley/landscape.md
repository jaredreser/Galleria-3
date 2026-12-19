# Visiting the Valley in the 1880s

The four periods use the same compressed map. To compare a spot, pick an era while standing there. Movement establishes a new location. The separate **Return to trail** command goes to the general store clearing.

## What was here?

- **Los Encinos.** [California State Parks](https://www.parks.ca.gov/?page_id=619) dates Eugene Garnier’s pond to 1874. Its source, the spring at Siutcanga, has a much longer history. The [Fernandeño Tataviam Band of Mission Indians](https://www.tataviam-nsn.us/community/places-to-visit/los-encinos-state-historic-park/) describes the travel corridor through the area. The game keeps the spring-fed pond, the adobe and the Garnier building. The new sheep pasture sits just east of the grounds on the north side of the trail.
- **The floodplain.** [William Hammond Hall’s 1880 map](https://commons.wikimedia.org/wiki/File:San_Fernando_Valley_all_Hall_Map_1880.png) shows the river and its tributaries. In the 1880s view, a small seasonal channel threads through sandbars and shallow pools to the Los Angeles River near the site of the future recreation lake. Look for willows, cattails and egrets. The [Sepulveda Basin Wildlife Reserve history](https://www.sepulvedabasinwildlife.org/) describes the South Reserve pond in 1979, the planned recreation lake in 1981 and the separate North Reserve wildlife lake in 1988. Lake Balboa and the wildlife lake both belong to the later landscape.
- **Wheat and livestock.** The [Water and Power Associates Valley collection](https://waterandpower.org/museum/Early_Views_of_the_San_Fernando_Valley_Page_1.html) includes photographs of Rancho Los Encinos, plowing teams and crop wagons from the 1880s. Later grain harvests on the Van Nuys and Lankershim lands show how extensive the fields became. From the store, head east along the dirt trail for the farmyard, wooden water pump, horses, loaded wagon and sheaves. There are longer strips of wheat farther north near the future Van Nuys.
- **Pumping water.** The [National Park Service account of American windmills](https://www.nps.gov/articles/windmills.htm) describes the self-regulating pump developed in the mid-19th century. The model has slatted sails on a timber frame, a stave tank and a stock trough. The wheel turns when viewed nearby with motion enabled.

The game interprets a working landscape. The exact course and seasonal water level of the small wash, species placements, fences, farmyard and individual fields are artistic choices. The archive photographs and maps informed the models. The game loads no external imagery.

## Checks

Run `node tools/check-wilderness-ranch.mjs` to check access through the gates, the open trail, the connection to the river, the geometry and the wheel. `node tools/check-era-arrival.mjs` tries arrivals on the livestock, rails, wagon, tower and willow trunks as well as the mall and regional landmarks. `node tools/check-time-travel-flow.mjs` exercises the controls and the return to a remembered position.
