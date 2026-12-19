# The glass elevator and Robinson’s

The original court has **two rounded piers faced with narrow, upright gray tiles**. At floor level a **single dark red course** runs horizontally around the exposed part of each pier. On the opposite side the landing has an unbanded gray tile wall, a red door surround and a light-colored cap. These features can look quite different depending on which side of the car is in view.

## What the photographs show

The comparison uses the four supplied views and the [Calisphere set from the Wayne Thom collection](https://calisphere.org/search/?q=%22sherman+oaks+galleria%22). The set includes nine views dated September 1981 and six dated June 1993. The dates identify the two appearances. They do not establish a construction schedule.

| View | Detail used in the reconstruction |
| --- | --- |
| [1981, court](https://calisphere.org/item/8be4ab96f0b0538745a587b48bd3aebc/) | The white observation car projects between tall gray piers. The dark courses on both piers line up with the walking surfaces. |
| [1981, side](https://calisphere.org/item/fb90d97b3aef9d693bd0e14bc02beb58/) | The band ends where the curved nose meets the long flat wall. The white trim continues vertically. |
| [1993, ground floor](https://calisphere.org/item/0295d4ebd117d8914190e9eded537053/) and [balcony](https://calisphere.org/item/068b2f37b08037eebbf008fa97ca2a67/) | Mirror cladding, green glass, a low curved information counter and a polygonal glass barrier surround the base. |
| [1993, upper court](https://calisphere.org/item/be001bf626b8bd23dd47f39826e4d8ef/) and [side](https://calisphere.org/item/d6090daedc8eb8c5c5f7d5b4b3c4be6f/) | A deep green car frame sits against a light shaft with exposed guides and a hanging cable. The court side has square mirrored edges. |
| [1993, landing](https://calisphere.org/item/7e25baa02130d509303a670e36c0bace/) | Pale wall panels with dark horizontal joints flank the recessed entry. |

The supplied close-ups resolve details that are hard to see in the wide views. The last image shows the wine-red glaze and vertical joints particularly well. The first shows the splayed recess on the upper landing. The second shows the central stile, angled glass, white upper and lower panels and dark underside. The third shows the later teal and chrome treatment from above.

[Observed Impulse’s reconstruction archive](https://www.observedimpulse.com/2025/05/lets-digitally-recreate-original.html) provides additional angles, including the night view of the planted court and the close views of the door and car. [LA Architect, February 1981, p. 6](https://www.usmodernist.org/AIALAX/AIALAX-1981-02.pdf#page=6) describes the pipe railings, pavers and carpet. The framing, tile count, gray and red shades, and mechanical details are estimates from photographs. The visible surface looks like glazed tile. Its substrate and exact specification are unknown.

## Robinson’s

The mall entrance in the [reconstruction archive](https://www.observedimpulse.com/2025/05/lets-digitally-recreate-original.html) informed the wood fascia, red carpet, display windows and globe lighting. The existing [1983 lettering](anchor-store-signs-124.md) and separate identities for Robinson’s and May Company remain in both enclosed eras.

[The Department Store Museum’s J.W. Robinson Co. collection](https://departmentstoremuseum.blogspot.com/2010/05/jw-robinson-co-los-angeles.html) includes Sherman Oaks and a directory of the Los Angeles flagship. Names such as The Pink Room, Shoe Salon, Young World and Toyland come from that wider chain history. The in-game departments and fixture positions interpret those references within the Sherman Oaks model. No branch floor directory was available to establish exact locations. The display art and fixtures are drawn and built in the game.

| Level | What to look for |
| --- | --- |
| 1 | Handbags, accessories, cosmetics, gifts, cologne and electronics, with an open route to Ventura Boulevard |
| 2 | Clothing, dresses, shoe displays and The Pink Room |
| 3 | Children’s clothing, Young World, Toyland and baby merchandise |

## Taking a ride

Choose **Central atrium** on the mall map and walk around to the doors, or open the `#glass-lift` bookmark in either enclosed era. The car starts on Level 2. At the landing select **Call elevator** and wait for the doors. Walk through or select **Step inside**. Choose a level, then turn around and leave through the open doors. The `#elevator-court` bookmark faces the observation bay and `#court-overlook` looks down from Level 3.

The new local frame in `dist/glass-lift-plan.mjs` places the bay toward the open court. The opposite side joins two angled bridges. The guard, bridge limits, moving cabin and controller use the same frame. The register of red tiles stays fixed as the car moves. The 1980s glass retains its skylight treatment. The 1990s observation bay uses plain, transparent teal panes and satin metal piers. You can see the actual court and interior through the glass as the car moves. The game draws nearby store fixtures in batches and omits distant floors.

For regression coverage run the following from the project root.

```sh
node tools/check-glass-lift.mjs
node tools/check-exploration-actions.mjs
node tools/check-robinsons-stairs.mjs
node tools/check-food-court-renovation.mjs
node tools/check-time-travel-flow.mjs
node tools/check-sky-fallback.mjs
```

See [native review](../native-review/README.md) for capturing other landings or seasons. Refresh model views only. Preserve the paired archival photos.
