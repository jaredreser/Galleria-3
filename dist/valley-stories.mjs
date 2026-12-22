import {forEachNearbySight} from './valley-discoveries.mjs';

// Street histories are public. The separate tribute guide still requires
// looking closely at the actual props, and keeps its own discovery list.
const stories=new Map();
function add(id,title,connection,body,...links){
 const sources=links.map(([label,url])=>({label,url}));
 stories.set(id,{id,title,connection,body,sources,source:sources[0],landmark:true});
}
add('can-am','Can-Am Recording Studios','Tarzana · Death Row Records',
 'Behind those clay-tile awnings was one of the busiest rooms in West Coast hip-hop. Before Tupac Shakur’s death in September 1996, Tupac, Snoop Doggy Dogg and Tha Dogg Pound (Daz Dillinger and Kurupt) recorded much of their music at Can-Am in Tarzana.\n\nIn October 1995, Tupac and Snoop recorded “2 of Amerikaz Most Wanted” here. It appeared on Tupac’s double album All Eyez on Me. The studio also turns up in the credits for Tha Dogg Pound’s Dogg Food and Snoop’s Tha Doggfather. On this condensed map, look for the studio near the west end of Victory.',
 ['The Tupac and Snoop session','https://en.wikipedia.org/wiki/2_of_Amerikaz_Most_Wanted'],
 ['All Eyez on Me','https://en.wikipedia.org/wiki/All_Eyez_on_Me'],
 ['Dogg Food','https://en.wikipedia.org/wiki/Dogg_Food'],
 ['Tha Doggfather','https://en.wikipedia.org/wiki/Tha_Doggfather']);
add('birmingham-high','Birmingham High School','Victory at Balboa · 1953',
 'How did a Valley high school get the name Birmingham? During World War II, this land held Birmingham General Hospital, an Army hospital that opened in 1943. Veterans received care here after the war. The hospital closed in 1950, and the high school opened in 1953. The name stayed on campus.\n\nFrom the corner, follow the lawn west along Victory to the entrance. Look for the blue and gold crest on the gate.',
 ['Birmingham school history','https://en.wikipedia.org/wiki/Birmingham_Community_Charter_High_School'],
 ['Photograph of the Victory entrance','https://commons.wikimedia.org/wiki/File:Birmingham_High_School_Victory_Blvd_entrance.jpg']);
add('pink-cadillac','Pink Cadillac Building','Fleetwood Square · 19611 Ventura',
 'Count the four round headlights on the second floor. The dark windows between them make a grille, and the pink corners rise into fins. The little gold crest above the grille is the hood ornament.\n\nArchitect Lee Oakes designed this Tarzana shopping strip in 1986 to look like a pink Cadillac from the 1970s. Even the name Fleetwood Square nods to a Cadillac model. Across Ventura, the rooftop sign at Corbin Bowl makes a good landmark for finding it.',
 ['Fleetwood Square photographs and history','https://www.roadsideamerica.com/tip/2457']);
add('corbin-bowl','Corbin Bowl','Tarzana · 19616 Ventura',
 'Look above the lane entrance. First comes the tilted blue panel with a ball and a bowling pin. Below it, four separate circles spell out BOWL. The city’s SurveyLA team dated this rooftop sign to 1958.\n\nThe sign was already up for nearly three decades when a pink Cadillac appeared on the other side of Ventura. You can see both buildings from the road closure at the western edge of the map.',
 ['SurveyLA · Corbin Bowl sign, page 40','https://planning.lacity.gov/odocument/ec00f76d-9f9c-424f-b6d8-17cfdde67786/Encino-Tarzana_Individual_Resources.pdf#page=40'],
 ['Corbin Bowl','https://www.corbinbowl.net/']);
add('sepulveda-recreation','Sepulveda Dam Recreation Area','Balboa at Burbank · the basin',
 'Two agencies share this sign. The City of Los Angeles runs recreation programs here. The U.S. Army Corps of Engineers manages the dam and the flood-control basin. When winter storms swell the Los Angeles River, some of the same open land that makes room for sports can temporarily hold floodwater.\n\nFollow the arrow along Burbank to the Balboa and Encino golf courses. The two courses share a clubhouse.',
 ['Balboa Golf Course · City of Los Angeles','https://golf.lacity.gov/course_balboa/'],
 ['Army Corps maps of the basin','https://www.sepulvedabasinwildlife.org/pdf/Final%20Sepulveda%20Maps%2043.pdf']);
add('sound-city','Sound City Studios','Van Nuys · 15464 Cabrito Road',
 'A truck passage cuts through this unassuming industrial building. Inside, musicians came to Sound City for the sound of a band playing together, especially the drums. Listen to the opening of Nirvana’s “Smells Like Teen Spirit” and you can hear why.\n\nNirvana recorded much of Nevermind here with producer Butch Vig in 1991. For another chapter of Valley recording history, take Victory west to Can-Am Studios.',
 ['Sound City recording history','https://en.wikipedia.org/wiki/Sound_City_Studios'],
 ['SurveyLA · Cabrito Road, page 5','https://planning.lacity.gov/odocument/6e6481c1-aec7-48d1-956f-ba42960bc829/Reseda_West_Van_Nuys_Individual_Resources.pdf#page=5']);
add('great-wall','The Great Wall of Los Angeles','Valley Glen · Tujunga Wash',
 'Along the concrete wall of a flood channel, artist Judith F. Baca and a team that included more than 400 young people painted half a mile of California history. The original sequence starts in prehistoric times and carries the story through the 1950s.\n\nLook east across the wash from the college side. The six scenes here condense that long walk into a short stretch you can follow on foot.',
 ['SPARC · The Great Wall of Los Angeles','https://sparcinla.org/programs/the-great-wall-of-los-angeles/']);
add('beeps','Beeps','Sherman Way at Woodley · 1960',
 'There’s a reason you can pick out the name from a moving car. Each letter gets a bright panel of its own, high above the low roof. The pink fascia and turquoise sign make the corner just as easy to spot on the way back.\n\nBeeps has served the Valley here since 1960. Look at the city survey photograph and see if you can spot the difference in the way the last letter hangs.',
 ['SurveyLA · Beeps, page 62','https://planning.lacity.gov/odocument/8fa0da16-5b84-4419-8850-dcf9883215c7/Van_Nuys-North_Sherman_Oaks_Individual_Resources.pdf#page=62']);
add('sherman-tunnel','Sherman Way runway tunnel','Van Nuys Airport · 1959',
 'Sherman Way once stood in the way of a longer runway. In 1959 the city finished the underpass, sending traffic beneath the airport and making room for the main runway to reach 8,001 feet.\n\nDrive east through the dip. At the bottom, the pavement overhead belongs to airplanes. Back in daylight, look north for the FlyAway terminal.',
 ['Van Nuys Airport history','https://en.wikipedia.org/wiki/Van_Nuys_Airport']);
add('flyaway','Van Nuys FlyAway','Woodley Avenue · 1975',
 'The bus outside this airport takes passengers to another airport. The original Van Nuys FlyAway began carrying travelers to LAX in 1975. Passengers could leave their cars here and skip the drive over the Sepulveda Pass.\n\nThe terminal grew from a small station to a much larger facility with a parking structure in 2004.',
 ['FlyAway · Van Nuys route','https://en.wikipedia.org/wiki/FlyAway_(bus)']);
add('van-nuys-assembly','Van Nuys Assembly','Van Nuys Boulevard · General Motors',
 'Look for the long factory windows and the raised sections of roof that let daylight onto the assembly floor. General Motors built cars here until the plant closed in 1992.\n\nTry changing decades without moving. The shopping center that opened on the property in 1999 kept a piece of the old factory in its name, The Plant. In the 2000s you’ll see a movie theater where the assembly building stood.',
 ['Van Nuys Assembly','https://en.wikipedia.org/wiki/Van_Nuys_Assembly'],
 ['Photographs of the Valley','https://waterandpower.org/museum/Early_Views_of_the_San_Fernando_Valley_Page_4.html']);
add('van-nuys-city-hall','Van Nuys City Hall','Sylvan Street · 1932–33',
 'The building locals call Van Nuys City Hall is a branch of Los Angeles city government. Built in 1932 and 1933, the Van Nuys Municipal Building gave residents a place to take care of city business in the Valley.\n\nFind the arched doorway and follow the pale ribs up the eight-story tower. The dark vertical windows make it easy to distinguish from the broad courthouse nearby.',
 ['Pacific Coast Architecture Database · Municipal Building','https://pcad.lib.washington.edu/building/4425/']);

add('tillman','Donald C. Tillman Water Reclamation Plant','Victory Boulevard · 1984 and 1991',
 'The letters on the north wall give away what’s behind the Japanese Garden. Four enormous screw pumps lift wastewater into the plant. Each pump is eight feet across. Screens catch trash, and grit settles out before the next round of treatment.\n\nLos Angeles built Tillman in two stages, completed in 1984 and 1991. Treating water here in the Valley took pressure off the sewers running all the way to the Hyperion plant in Playa del Rey.',
 ['SuihoEn · How the Tillman plant works','https://thejapanesegarden.com/about-us/the-tillman-plant/']);
add('thrifty','Thrifty Drug Store','Southern California · ice cream at the drugstore',
 'Look for the ice cream counter at the end of the windows. Those flat-topped scoops are a Thrifty trademark. The shape let a clerk stack a cylinder of Mint ’N Chip neatly on top of Chocolate Malted Krunch.\n\nThe Borun brothers started making ice cream in 1940. A cheap cone gave customers a reason to linger in their drugstores. Long after the Thrifty name came down from the buildings, it stayed on the ice cream.',
 ['Thrifty Ice Cream · history and flavors','https://en.wikipedia.org/wiki/Thrifty_Ice_Cream']);
add('fotomat','Fotomat','California · drive-through photo finishing',
 'Imagine dropping off a roll of film on your way home. You’d pull up beside the yellow roof, hand the roll through the little window and come back the next day to see how the pictures turned out.\n\nFotomat got its start in San Diego in the 1960s. A kiosk could fit in a shopping center parking lot, with room on both sides for cars. Try a slow lap around the booth just west of Wherehouse Music.',
 ['A Valley Fotomat · Water and Power Associates','https://waterandpower.org/5%20Historic%20Photos%205/Fotomat2.jpg'],
 ['Fotomat · the drive-through chain','https://en.wikipedia.org/wiki/Fotomat']);
add('wherehouse','Wherehouse Music','15232 Sherman Way · records and rentals',
 'The city’s business records put a Wherehouse on this stretch of Sherman Way in 1978. Look west along the record-store windows for the yellow roof of Fotomat. You could pick up a roll of prints before browsing the new arrivals.\n\nIn 1984 the chain began renting movies at 77 stores. Stay here and change decades. The red panels over the windows imagine how a record shop’s offerings changed from tapes to video, software and games.',
 ['City of Los Angeles · 15232 Sherman Way','https://data.lacity.org/resource/r4uk-afju.json?street_address=15232%20SHERMAN%20WAY'],
 ['Wherehouse Entertainment · company history','https://en.wikipedia.org/wiki/Wherehouse_Entertainment']);

// The family menu is a recollection. The location dates come separately
// from the city ledger, where a registration can postdate a shop opening.
const meals=['Observed Impulse · A Mother’s Day tribute','https://www.observedimpulse.com/2024/05/to-mom-on-mothers-day-tribute-to-meals.html'];
const ledger=(address,account)=>['City of Los Angeles · '+address,'https://data.lacity.org/resource/r4uk-afju.json?location_account='+account];
add('tapia-bros','Tapia Brothers Farm','5251 Hayvenhurst Avenue · Encino',
 'Walk between the two rows of produce bins. From the center aisle you can see Hayvenhurst bend west to Balboa just before the dam. Here in Encino you can still buy produce at a farm stand in the middle of the city.\n\nIn October, families come back for the pumpkins, hayrides and corn maze. The little red tractor and rows of corn beside the stand give this corner a bit of that autumn afternoon.',
 ['Tapia Bros. Farm','https://www.facebook.com/TapiaBrosFarm/'],
 ['A visit to the stand','https://www.flickr.com/photos/sjb5/8192758464/'],
 ['MomsLA · Encino pumpkin patch','https://momsla.com/best-pumpkin-patches-in-los-angeles/']);
add('boston-market','Boston Market','14480 Sherman Way · Van Nuys',
 'Look for the red circle above the striped awnings. The banner across it promised “Home Style Meals.” In one Valley family, that meant rotisserie chicken, creamed spinach and steamed vegetables. Market sandwiches made the list, too.\n\nThe city’s record for this branch begins in 2001. On this trip through the Valley you can spot it in the earlier decades too. Head south along Van Nuys Boulevard for the Arby’s hat.',
 ledger('14480 Sherman Way','0000491693-0001-1'),meals);
add('lana-thai','Lannathai Restaurant','4457 Van Nuys Boulevard · Sherman Oaks',
 'Step through the middle doors and look down. The Mekpongsatorn family put a pool right in the dining room. The restaurant served Sherman Oaks from 1977 until a kitchen fire in September 2010. An old matchbook preserves the pointed letters and tiny flower above the i.\n\nThe family menu remembers this place as Lana Thai. Dinner meant pad Thai, tom yum soup, chicken satay skewers and prawn spring rolls.',
 ['The family’s account of Lannathai','https://web.archive.org/web/20130522063054/http://www.noodlestar.info/about-us'],
 ['Lannathai matchbook · Cardboard America','https://www.flickr.com/photos/hollywoodplace/24576326507/'],meals);
add('subway','Subway','16060 Ventura Boulevard · Encino',
 'Mom’s order was a six-inch tuna sub with Fritos. Sometimes the next stop was Yogurt Zone for what the family called “Frogen Yozurt,” with nuts, fudge and the Hershey’s Kisses covered in little candy beads.\n\nThe two shops shared a street number on Ventura. Look back across the boulevard from the sandwich counter and you’ll see the carousel at Encino Place.',
 ['Subway · Encino','https://restaurants.subway.com/united-states/ca/encino/16060-ventura-blvd'],
 ledger('Yogurt Zone, suite 111','0000761201-0001-3'),meals);
add('el-torito','El Torito','16817 Ventura Boulevard · Los Encinos',
 'A combination plate with beef tamales for the family, and cornmeal for the ducks. That last detail in a Mother’s Day memory puts this meal right beside the pond.\n\nLong before there were tables under umbrellas, a natural spring drew travelers to Rancho Los Encinos. Walk west from the patio to the water. Across the lawn, the long white adobe and the two-story stone building tell the story of the people who lived here.',
 ['California State Parks · Los Encinos','https://www.parks.ca.gov/?page_id=619'],
 ledger('16817 Ventura','0000375394-0001-1'),meals);
add('pho-999','Phở 999','6411 Sepulveda Boulevard · Van Nuys',
 'Why are there two signs for one restaurant? Read the small blue line on each. Bò Bảy Món on the left becomes “7 Courses of Beef” on the right. The windows repeat the invitation in neon.\n\nThe city lists Phở 999 at this address in March 1998. On the corner of Victory and Sepulveda, the Vietnamese noodle house sits across the boulevard from 20/20 Video.',
 ['Phở 999 · Van Nuys','https://www.pho999vannuys.com/'],
 ledger('6411 Sepulveda','0000806396-0001-1'));
add('cpk','California Pizza Kitchen','Encino Place · upstairs on the west side',
 'Look up from the carousel for the yellow umbrellas. From the curved balcony, diners could watch the courtyard below. The family’s favorites here paired a barbecue chicken chopped salad with a Thai pizza.\n\nThe city lists California Pizza Kitchen at 16101 Ventura in March 1992. Six months later, another family favorite turns up in the same building. Look for the red awning downstairs across the court.',
 ledger('California Pizza Kitchen','0002170158-0009-6'),
 ['Photograph of the Encino terrace','https://www.flickr.com/photos/target_man_2000/48320224182/'],meals);
add('chin-chin','Chin Chin','Encino Place · downstairs on the east side',
 'Look for a pair of red chopsticks running through two rows of letters. Chin Chin’s city record puts it in suite 160 at 16101 Ventura in September 1992. The restaurant shared an address with California Pizza Kitchen on the other side of the carousel.\n\nThree dishes from this dining room made the Mother’s Day list. Black pepper steak, walnut shrimp and wonton soup were the family picks.',
 ledger('Chin Chin, suite 160','0000038130-0001-5'),meals);

// The simulation folds later changes into its last playable decade. Give
// the real dates and street addresses on the cards where the two differ.
add('first-financial','First Financial Plaza','16830 Ventura Boulevard · Encino',
 'Stand at the Balboa crosswalk and follow the brick bands around the corner. The office floors rise in two folds, with a silver canopy tucked into the notch between them.\n\nPepperdine taught graduate students in Encino for more than three decades. The campus closed in May 2022. The final era borrows the Campbellsville and Equinox signs from the later building.',
 ['Douglas Emmett · First Financial Plaza','https://www.douglasemmett.com/First-Financial-Plaza'],
 ['Pepperdine · the Encino campus','https://www.pepperdine.edu/newsroom/articles/pepperdine-universitys-encino-graduate-campus-close-may-2022.htm']);
add('van-nuys-dmv','Van Nuys DMV','14920 Vanowen Street · Van Nuys',
 'The green curb, pebble-finish wall and flat white canopy belong to the Van Nuys field office. In the real Valley the entrance opens onto Vanowen, a street between Victory and Sherman Way.\n\nHere you can pull in from Victory. Try following the painted arrows past the angled parking stalls, around the back of the building and out the other driveway.',
 ['California DMV · Van Nuys field office','https://www.dmv.ca.gov/portal/field-office/van-nuys/'],
 ['DMV · entrance photograph','https://www.dmv.ca.gov/portal/uploads/2020/03/VanNuys.jpg']);
add('springbok','Springbok Bar & Grill','16153 Victory Boulevard · Van Nuys',
 'Look for the South African flags above the patio. The springbok is an antelope, and the Springboks are South Africa’s national rugby team. Fans gather at this Valley bar to follow the matches.\n\nLocals call it the Bok. The real pub is on Victory Boulevard. On this shorter drive its green terrace faces Burbank, just west of the 405.',
 ['Springbok Bar & Grill · events and rugby','https://springbokla.com/'],
 ['Springbok · photographs','https://www.restaurantji.com/ca/van-nuys/springbok-bar-and-grill-/gallery/']);
add('pep-boys','Manny, Moe and Jack','Pep Boys · Van Nuys Boulevard',
 'The glasses on the face at the left belong to Manny. Moe is in the middle and Jack is on the right. Spot the three faces on the service building below the tall Auto Supply sign.\n\nOld illuminated versions of the trio had one extra detail. Manny smoked a cigar. It disappeared from the logo around 1990, although some of those older heads survive in sign collections.',
 ['The three heads at the Valley Relics Museum','https://www.flickr.com/photos/thomashawk/52874733250/'],
 ['Pep Boys · company history','https://en.wikipedia.org/wiki/Pep_Boys#History']);
add('toys-r-us','Toys “R” Us and Vallarta','16040 Sherman Way · Van Nuys',
 'Look for the rainbow stripes that bend down beside the toy store entrance. In the last era they give way to five arches and a wall of blue and white tile. The sign out by the street still stands on the same two posts.\n\nVallarta Supermarkets opened at the old Toys “R” Us address on April 27, 2022. The game brings that change forward into the 2000s.',
 ['Vallarta · Van Nuys opening','https://vallartasupermarkets.com/en/2022/04/vallarta-supermarkets-opens-newest-store-in-van-nuys-ca/'],
 ledger('Toys “R” Us on Sherman Way','0000817901-0001-8'));
add('blockbuster-video','Blockbuster and Koo Koo Roo','Ventura Boulevard · two Valley memories',
 'Walk between the video shelves and change the year. The center aisle now leads to a rotisserie. The chicken, Chinese chicken salad and pita on the menu come from one family’s memories of eating at Koo Koo Roo.\n\nThe Encino restaurant was at 17136 Ventura Boulevard. This storefront pairs two stops from the same boulevard so you can visit both on one short walk.',
 ledger('Koo Koo Roo in Encino','0000842535-0001-7'),ledger('Blockbuster in Sherman Oaks','0000834381-0001-9'),meals);

export const valleyStories=Object.freeze([...stories.values()]);
export const valleyStory=id=>stories.get(id);
export function nearbyValleyStory(x,z,height,era){
 let nearest=null,best=Infinity;
 forEachNearbySight(x,z,height,era,(id,d2)=>{
  if(d2<best&&stories.has(id)){best=d2;nearest=stories.get(id)}
 });
 return nearest;
}
