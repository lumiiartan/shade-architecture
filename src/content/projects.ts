import type { StaticImageData } from "next/image";
import { images } from "./images";

/**
 * Every fact here (name, place, area, year, credits, status) comes from the studio's own
 * published posts. `text` marked "studio" is the studio's wording, lightly edited for English.
 * `text` marked "observed" was written from the published images and should be reviewed by the studio.
 */

export type Category = "Houses" | "Interiors" | "Public & housing";

/** One slot in a project story. `pair` is the same camera by day and at dusk. */
export type Shot =
  | { image: StaticImageData; alt: string }
  | { pair: { day: StaticImageData; dusk: StaticImageData }; alt: string };

export type Block =
  | { type: "full"; shot: Shot }
  | { type: "duo"; shots: [Shot, Shot]; flip?: boolean }
  | { type: "trio"; shots: [Shot, Shot, Shot] }
  | { type: "single"; shot: Shot; side?: "left" | "right" }
  | { type: "note"; title: string; body: string }
  | { type: "compare"; before: StaticImageData; after: StaticImageData; beforeLabel: string; afterLabel: string; title: string; body: string };

export type Project = {
  slug: string;
  name: string;
  official: string;
  category: Category;
  type: string;
  place: string;
  country: string;
  year: number;
  area?: string;
  status?: string;
  scope: string[];
  credits?: { role: string; name: string; href?: string }[];
  services: string[];
  text: { source: "studio" | "observed"; lead: string; body?: string[] };
  materials?: string[];
  cover: Shot;
  /** Portrait opening for phones, when the landscape cover would crop too hard. */
  coverTall?: Shot;
  blocks: Block[];
  /** Source files are small web copies, so the layout keeps them at modest sizes. */
  small?: boolean;
};

const I = images;
const one = (image: StaticImageData, alt: string): Shot => ({ image, alt });
const both = (day: StaticImageData, dusk: StaticImageData, alt: string): Shot => ({ pair: { day, dusk }, alt });

export const projects: Project[] = [
  {
    slug: "ba-house",
    name: "BA House",
    official: "Single-family house 12",
    category: "Houses",
    type: "Single-family house",
    place: "Suharekë",
    country: "Kosovo",
    year: 2026,
    area: "320 m²",
    scope: ["Exterior design", "Interior design", "Visualization"],
    services: ["architectural-design", "interior-design", "visualization"],
    text: {
      source: "observed",
      lead: "One floor, one long roof, and daylight brought in from above.",
      body: [
        "BA House stays low. A single white roof line runs the full width of the plot and gathers the garage, the entrance and the pool terrace beneath it.",
        "Inside, skylights run over the kitchen and living room, so the middle of the plan is as bright as its edges. Dark timber, pale stone and soft curtains carry through from the living spaces to the bedrooms.",
      ],
    },
    materials: ["White render", "Pale stone", "Dark timber", "Black metal"],
    cover: one(I["ba-house"].street, "BA House from the driveway: a long, low white roof over the garage, planted entrance and terrace"),
    coverTall: one(I["ba-house"]["pool-front"], ""),
    blocks: [
      { type: "duo", shots: [one(I["ba-house"].terrace, "Pool terrace with two loungers under the deep roof overhang"), one(I["ba-house"].entrance, "Stepping stones lead to a lit entrance recess in pale stone")] },
      { type: "full", shot: one(I["ba-house"].island, "Kitchen island and living room under two long skylights and an oval ring light") },
      { type: "note", title: "Light from above", body: "The living room, kitchen and dining table share one room. The skylights mark each zone without a single dividing wall." },
      { type: "duo", flip: true, shots: [one(I["ba-house"].living, "Bar stools at the timber-clad kitchen with the living room beyond"), one(I["ba-house"].hall, "Entrance hall with a built-in seat and tall window")] },
      { type: "full", shot: one(I["ba-house"].master, "Main bedroom with a carved stone wall behind the bed and a high strip window") },
      { type: "trio", shots: [one(I["ba-house"]["guest-bath"], "Guest washbasin in pale stone, framed by timber"), one(I["ba-house"].wardrobe, "Walk-in wardrobe with lit glass fronts on both sides"), one(I["ba-house"]["bath-stone"], "Bathroom with a stone basin and dark textured wall")] },
      { type: "duo", shots: [one(I["ba-house"]["outdoor-kitchen"], "Outdoor kitchen with a masonry grill and long stone worktop"), one(I["ba-house"]["bath-green"], "Bathroom with deep green stone and a round of daylight from above")] },
      { type: "full", shot: one(I["ba-house"]["aerial-garden"], "The garden from above: pool, paved terrace, cypress row and pergola") },
    ],
  },
  {
    slug: "house-11",
    name: "House 11",
    official: "Single-family house 11",
    category: "Houses",
    type: "Single-family house",
    place: "Ferizaj",
    country: "Kosovo",
    year: 2026,
    area: "340 m²",
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "A white frame folded around a double-height room of glass.",
      body: [
        "The tallest space in the house takes the corner that faces the garden. Dark brick piers hold the glass, and a white frame wraps wall and roof into one continuous line.",
        "On the street side the volume steps down to a wide canopy at the entrance, with a roof terrace above the garage.",
      ],
    },
    materials: ["White render", "Dark brick", "Full-height glazing"],
    cover: both(I["house-11"]["corner-day"], I["house-11"]["corner-dusk"], "House 11 from the drive: a double-height glazed corner held in a white frame"),
    coverTall: both(I["house-11"]["pool-day"], I["house-11"]["pool-dusk"], ""),
    blocks: [
      { type: "duo", shots: [both(I["house-11"]["pool-day"], I["house-11"]["pool-dusk"], "Garden front with the double-height window reflected in the pool"), one(I["house-11"].entrance, "The entrance canopy reaching out from the brick volume")] },
      { type: "note", title: "A room as tall as the house", body: "Seen from the pool, the living room is a single window two storeys high. At dusk it becomes the lamp of the garden." },
      { type: "trio", shots: [one(I["house-11"].threshold, "A planted bed runs beneath the canopy at the front door"), one(I["house-11"]["garden-above"], "Pool, stepping stones and terrace seen from above"), one(I["house-11"].canopy, "The canopy seen from the path at eye level")] },
      { type: "duo", flip: true, shots: [one(I["house-11"].rear, "Rear of the house with the roof terrace above the garage"), one(I["house-11"].lobby, "Glazed entrance between dark brick walls")] },
    ],
  },
  {
    slug: "elderly-care-home",
    name: "Elderly Care Home",
    official: "Elderly care home, competition entry",
    category: "Public & housing",
    type: "Care home",
    place: "Pejë",
    country: "Kosovo",
    year: 2024,
    area: "3,500 m²",
    status: "Competition, 2nd place",
    scope: ["Project proposal", "Visualization"],
    credits: [{ role: "In collaboration with", name: "AS Studio" }],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "A large building that greets people at the scale of a porch.",
      body: [
        "The proposal for an elderly care home in Pejë took second place in competition, in collaboration with AS Studio.",
        "Three floors of rooms are broken into projecting white window boxes and warm timber panels, so each room reads as its own place. At ground level a deep timber canopy shelters the terrace, and a gentle ramp brings everyone in through the same front door.",
      ],
    },
    materials: ["White render", "Timber panels", "Dark metal", "Glass"],
    cover: one(I["elderly-care-home"].canopy, "The long timber-lined canopy of the care home, carried on a V-shaped column"),
    coverTall: one(I["elderly-care-home"].bays, ""),
    blocks: [
      { type: "duo", shots: [one(I["elderly-care-home"].boxes, "Projecting window boxes along the garden path at dusk"), one(I["elderly-care-home"].portrait, "Corner of the building with timber panels and a lit terrace")] },
      { type: "note", title: "One door for everyone", body: "The ramp is part of the main entrance rather than an addition beside it. The canopy above it keeps the whole route dry." },
      { type: "full", shot: one(I["elderly-care-home"].front, "The full street front: three floors of white boxes and timber above a glazed ground floor") },
      { type: "duo", flip: true, shots: [one(I["elderly-care-home"].ramp, "Residents on the ramp beneath the timber ceiling of the canopy"), one(I["elderly-care-home"].bays, "Window boxes seen from below through the garden planting")] },
      { type: "single", side: "right", shot: one(I["elderly-care-home"].corner, "The building from across the street, with the canopy at its corner") },
    ],
  },
  {
    slug: "anna-veseli-couture",
    name: "Anna Veseli Couture",
    official: "Interior design 01",
    category: "Interiors",
    type: "Couture showroom",
    place: "Suharekë",
    country: "Kosovo",
    year: 2025,
    status: "Completed",
    scope: ["Interior design", "Visualization"],
    credits: [
      { role: "With", name: "@orkidealoshi", href: "https://www.instagram.com/orkidealoshi/" },
      { role: "Client", name: "@annaveselicouture", href: "https://www.instagram.com/annaveselicouture/" },
      { role: "Photography", name: "@redi.3r", href: "https://www.instagram.com/redi.3r/" },
    ],
    services: ["interior-design"],
    text: {
      source: "observed",
      lead: "A room built the way a dress is: folds, relief and one soft light.",
      body: [
        "This completed showroom in Suharekë sets couture on low round plinths, under circles of light. The reception desk and wall are worked in deep plaster relief, close in texture to the lace beside them.",
        "Heavy curtains and curved, backlit mirrors replace hard partitions, so the fitting area opens and closes like a stage.",
      ],
    },
    materials: ["Sculpted plaster", "Heavy drapery", "Dark timber", "Herringbone floor"],
    cover: one(I["anna-veseli-couture"].podium, "Gowns on a round plinth beneath a ring of warm light in the finished showroom"),
    coverTall: one(I["anna-veseli-couture"].lace, ""),
    blocks: [
      { type: "duo", shots: [one(I["anna-veseli-couture"].reception, "The sculpted plaster reception desk with a visitor passing"), one(I["anna-veseli-couture"].dress, "A single gown centred under a round light")] },
      { type: "full", shot: one(I["anna-veseli-couture"].mirror, "A curved, backlit mirror edge in front of the relief wall") },
      { type: "trio", shots: [one(I["anna-veseli-couture"].lace, "Lace gown on the plinth beside the street window"), one(I["anna-veseli-couture"].glow, "The glowing curve of the mirror against dark timber"), one(I["anna-veseli-couture"].fitting, "Fitting room with a round mirror and herringbone floor")] },
      { type: "note", title: "Drawn, then built", body: "The showroom is complete. Every image on this page is a photograph of the real space, not a render." },
      { type: "duo", flip: true, shots: [one(I["anna-veseli-couture"].salon, "Seating area with a cream sofa facing the bright street window"), one(I["anna-veseli-couture"].plinth, "Mannequins stepping around the curved plinth")] },
      { type: "full", shot: one(I["anna-veseli-couture"].desk, "Plaster relief desk and round sculpted panel with the client's monogram") },
    ],
  },
  {
    slug: "house-06",
    name: "House 06",
    official: "Single-family house 06",
    category: "Houses",
    type: "Single-family house",
    place: "Prizren",
    country: "Kosovo",
    year: 2025,
    area: "750 m²",
    status: "Under construction when photographed",
    scope: ["Architectural design", "Visualization"],
    credits: [{ role: "With", name: "@clirim.alija", href: "https://www.instagram.com/clirim.alija/" }],
    services: ["architectural-design", "visualization", "supervision"],
    text: {
      source: "observed",
      lead: "A hillside turned into terraces, then into rooms.",
      body: [
        "At 750 m² this is the largest house in the archive. It is set into a slope in three stepped levels, each one giving the level above it a terrace.",
        "The street sees a garage, a gate and a wall of pale stone. Behind them the house opens to a louvred court and a long pool.",
      ],
    },
    materials: ["Pale stone", "White render", "Dark louvres", "Timber deck"],
    cover: both(I["house-06"]["hill-day"], I["house-06"]["hill-dusk"], "House 06 on its hillside: three stepped terraces above a stone base"),
    coverTall: both(I["house-06"]["tall-day"], I["house-06"]["tall-dusk"], ""),
    blocks: [
      { type: "compare", before: I["house-06"].site, after: I["house-06"].match, beforeLabel: "On site", afterLabel: "As designed", title: "Taking shape", body: "The same house from almost the same spot, first in concrete and brick and then as designed. The two cameras are close but not identical." },
      { type: "duo", shots: [one(I["house-06"].court, "Entrance court framed by dark louvres and two cloud-pruned trees"), one(I["house-06"]["gate-tall"], "Lit pedestrian gate beside a row of cypress")] },
      { type: "full", shot: one(I["house-06"].pool, "Long pool between a stone garden wall and the timber deck") },
      { type: "duo", flip: true, shots: [one(I["house-06"].above, "The house from above with its planted roof and drive"), one(I["house-06"].louvres, "Louvred facade and stone wall lit from the roof edge")] },
      { type: "single", side: "left", shot: one(I["house-06"].garden, "Garden side with stacked terraces facing the lawn") },
    ],
  },
  {
    slug: "house-07",
    name: "House 07",
    official: "Single-family house 07",
    category: "Houses",
    type: "Single-family house",
    place: "Suharekë",
    country: "Kosovo",
    year: 2025,
    area: "280 m²",
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "Rough stone above, open air below.",
      body: [
        "The upper floor is clad in split stone and dark metal and rests on a ground floor that is mostly open. A timber ceiling runs from the living room out over the terrace, so inside and outside share one surface.",
        "The pool sits close enough to catch the whole facade in reflection.",
      ],
    },
    materials: ["Split stone", "Dark metal", "Timber ceiling", "Glass"],
    cover: both(I["house-07"]["pool-day"], I["house-07"]["pool-dusk"], "House 07 across the pool: split stone and dark metal above an open terrace"),
    coverTall: both(I["house-07"]["tree-day"], I["house-07"]["tree-dusk"], ""),
    blocks: [
      { type: "duo", shots: [one(I["house-07"]["terrace-dusk"], "The projecting dark metal window above the lit terrace at dusk"), both(I["house-07"]["tree-day"], I["house-07"]["tree-dusk"], "A cloud-pruned pine between the terrace and the pool")] },
      { type: "note", title: "One ceiling, two rooms", body: "The timber ceiling does not stop at the glass. It continues over the terrace and makes the outdoor room feel as settled as the one inside." },
      { type: "single", side: "right", shot: one(I["house-07"].entrance, "Covered entrance beneath the timber ceiling") },
      { type: "duo", flip: true, shots: [one(I["house-07"].rear, "Street corner with stone wall and planted path"), one(I["house-07"].loggia, "Upper terrace railing and chimney in stone")] },
    ],
  },
  {
    slug: "house-10",
    name: "House 10",
    official: "Single-family house 10",
    category: "Houses",
    type: "Single-family house",
    place: "Malishevë",
    country: "Kosovo",
    year: 2026,
    area: "320 m²",
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "A brick pavilion for living, set in front of a white house for sleeping.",
      body: [
        "The living room is pulled forward as its own small building in brick and dark metal, glazed on three sides and shaded by a deep flat canopy.",
        "Behind it the white two-storey volume stays quiet, cut only by tall dark window bands.",
      ],
    },
    materials: ["Brick", "White render", "Dark metal canopy"],
    cover: both(I["house-10"]["pool-day"], I["house-10"]["pool-dusk"], "House 10 from the pool: a glazed brick pavilion in front of a white volume"),
    coverTall: both(I["house-10"]["front-day"], I["house-10"]["front-dusk"], ""),
    blocks: [
      { type: "duo", shots: [one(I["house-10"].detail, "Living pavilion at dusk with a lit garden and cloud-pruned tree"), both(I["house-10"]["front-day"], I["house-10"]["front-dusk"], "Street front with the brick pavilion on the left and garage on the right")] },
      { type: "trio", shots: [both(I["house-10"]["pavilion-day"], I["house-10"]["pavilion-dusk"], "The pavilion straight on, with its full-height window"), both(I["house-10"]["path-day"], I["house-10"]["path-dusk"], "Paved path beneath the canopy to a table in the garden"), one(I["house-10"].side, "White facade with climbing plants and tall dark windows")] },
      { type: "full", shot: both(I["house-10"]["garden-day"], I["house-10"]["garden-dusk"], "Garden side with the pool, loggia and terrace") },
    ],
  },
  {
    slug: "house-09",
    name: "House 09",
    official: "Single-family house 09",
    category: "Houses",
    type: "Single-family house",
    place: "Malishevë",
    country: "Kosovo",
    year: 2026,
    area: "360 m²",
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "A long, low base with a garden on its roof.",
      body: [
        "Garage, entrance and living spaces share one stretched ground floor in brown brick and white. Its roof becomes a terrace for the bedrooms above, planted with full-size shrubs.",
      ],
    },
    materials: ["Brown brick", "White render", "Dark metal columns"],
    cover: both(I["house-09"]["street-day"], I["house-09"]["street-dusk"], "House 09 from the street: a low base with a planted roof terrace and white upper floor"),
    coverTall: both(I["house-09"]["corner-day"], I["house-09"]["corner-dusk"], ""),
    blocks: [
      { type: "duo", shots: [both(I["house-09"]["front-day"], I["house-09"]["front-dusk"], "Entrance front with brick base and planted terrace"), one(I["house-09"].porch, "Clustered slim columns under the entrance porch")] },
      { type: "duo", flip: true, shots: [one(I["house-09"].brick, "Garden front with a large corner window above brick"), both(I["house-09"]["corner-day"], I["house-09"]["corner-dusk"], "White upper floor on a brick base, with a covered terrace")] },
      { type: "single", side: "left", shot: one(I["house-09"].terrace, "Looking up at the planted roof terrace and its railing") },
    ],
  },
  {
    slug: "apartment-prishtina",
    name: "Apartment, Prishtinë",
    official: "Interior design 03",
    category: "Interiors",
    type: "Apartment",
    place: "Prishtinë",
    country: "Kosovo",
    year: 2026,
    scope: ["Interior design", "Visualization"],
    services: ["interior-design", "visualization"],
    text: {
      source: "observed",
      lead: "Dark timber to the waist, light above it.",
      body: [
        "A single line of dark timber runs around the apartment at table height. Below it sit seats, storage and surfaces. Above it the walls stay pale and carry the light.",
        "Open metal shelving screens the kitchen from the dining table without closing either one.",
      ],
    },
    materials: ["Dark timber", "Cream panels", "Veined stone", "Black metal"],
    cover: one(I["apartment-prishtina"].salon, "Dining and living area with dark timber panelling and a round ceiling light"),
    coverTall: one(I["apartment-prishtina"].table, ""),
    blocks: [
      { type: "duo", shots: [one(I["apartment-prishtina"].living, "Living room with a low curved sofa and an indoor tree"), one(I["apartment-prishtina"].kitchen, "Narrow kitchen in cream and dark timber")] },
      { type: "duo", flip: true, shots: [one(I["apartment-prishtina"].tree, "Round dining table beside a full-height timber cabinet"), one(I["apartment-prishtina"].corridor, "Corridor in dark timber leading to daylight")] },
      { type: "full", shot: one(I["apartment-prishtina"].bedroom, "Bedroom with timber panelling, indoor tree and globe light") },
      { type: "duo", shots: [one(I["apartment-prishtina"].dressing, "Dressing table and mirror opening to the bathroom"), one(I["apartment-prishtina"].table, "Dining table under the round light, seen from the sofa")] },
    ],
  },
  {
    slug: "prishtinastays",
    name: "PrishtinaStays",
    official: "Interior design 02",
    category: "Interiors",
    type: "Short-stay apartments",
    place: "Prishtinë",
    country: "Kosovo",
    year: 2025,
    scope: ["Interior design", "Visualization"],
    services: ["interior-design", "visualization"],
    text: {
      source: "observed",
      lead: "Two short-stay apartments, one unforgettable red.",
      body: [
        "Guests stay for a night or two, so the rooms make their point quickly: red lacquer, pale blue, a striped rug and a wall of mirrored discs.",
        "Both apartments share the same colours and furniture, which makes them recognisable as one place.",
      ],
    },
    materials: ["Red lacquer", "Pale blue fronts", "Terrazzo splashback", "Oak floor"],
    cover: one(I.prishtinastays.living, "Apartment 01: curved cream sofa, red shelving and a black-and-white striped rug"),
    coverTall: one(I.prishtinastays.shelf, ""),
    blocks: [
      { type: "duo", shots: [one(I.prishtinastays.overview, "Apartment 01 from above with the red dining set and blue media wall"), one(I.prishtinastays.dining, "Red table and chairs beside a wall of mirrored discs")] },
      { type: "trio", shots: [one(I.prishtinastays.armchair, "Red lounge chair in front of the blue painting"), one(I.prishtinastays.shelf, "Red shelving unit by the window"), one(I.prishtinastays.table, "Small red table with a painting above")] },
      { type: "full", shot: one(I.prishtinastays.studio, "Apartment 02: bed, painting and striped rug in one room") },
      { type: "duo", flip: true, shots: [one(I.prishtinastays.kitchen, "Pale blue kitchen with a terrazzo splashback"), one(I.prishtinastays.bedroom, "Bedroom with a pale blue headboard and red painting")] },
    ],
  },
  {
    slug: "house-08",
    name: "House 08",
    official: "Single-family house 08",
    category: "Houses",
    type: "Single-family house",
    place: "Suharekë",
    country: "Kosovo",
    year: 2025,
    area: "360 m²",
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "Symmetry, softened by climbing plants.",
      body: [
        "Two equal wings meet at a tall concrete portico, where glass rises the full height of the house. Timber panels warm the wings, and green climbs the columns.",
      ],
    },
    materials: ["Concrete frame", "Timber panels", "Full-height glazing", "Climbing plants"],
    cover: both(I["house-08"]["front-day"], I["house-08"]["front-dusk"], "House 08 straight on: two timber-panelled wings around a tall glazed portico"),
    coverTall: both(I["house-08"]["portrait-day"], I["house-08"]["portrait-dusk"], ""),
    blocks: [
      { type: "duo", shots: [one(I["house-08"].side, "The house from the lawn, with hedges and a stone gable"), both(I["house-08"]["portico-day"], I["house-08"]["portico-dusk"], "The portico from below, with climbing plants on its columns")] },
      { type: "duo", flip: true, shots: [one(I["house-08"].above, "View from above over the entrance court and parasol"), both(I["house-08"]["portrait-day"], I["house-08"]["portrait-dusk"], "The entrance axis at eye level")] },
      { type: "single", side: "right", shot: one(I["house-08"].garden, "The formal garden and parking court from the air") },
    ],
  },
  {
    slug: "endingen-apartments",
    name: "Apartments, Endingen",
    official: "Visualization project 02",
    category: "Public & housing",
    type: "Apartment building",
    place: "Endingen",
    country: "Germany",
    year: 2025,
    scope: ["Visualization"],
    services: ["visualization"],
    text: {
      source: "observed",
      lead: "A German apartment building, shown at two hours of the same day.",
      body: ["SHADE produced the visualization for this project. Each view was rendered twice from one fixed camera, in full daylight and again after the lights come on."],
    },
    cover: both(I["endingen-apartments"]["garden-day"], I["endingen-apartments"]["garden-dusk"], "Garden side of the Endingen apartments with stacked balconies and a dark pitched roof"),
    blocks: [{ type: "full", shot: both(I["endingen-apartments"]["street-day"], I["endingen-apartments"]["street-dusk"], "Street side of the Endingen apartments with dormers and parked cars") }],
  },
  {
    slug: "house-05",
    name: "House 05",
    official: "Single-family house 05",
    category: "Houses",
    type: "Single-family house",
    place: "Suharekë",
    country: "Kosovo",
    year: 2025,
    area: "350 m²",
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "White volumes, held in place by one stone tower.",
      body: ["Horizontal white volumes slide past each other to make a balcony, a canopy and a corner window. A single vertical of dark stone and glass pins them together."],
    },
    materials: ["White render", "Dark stone", "Glass balustrade"],
    cover: both(I["house-05"]["front-day"], I["house-05"]["front-dusk"], "House 05 from the garden: stacked white volumes with a long glass balcony"),
    blocks: [
      { type: "full", shot: both(I["house-05"]["tower-day"], I["house-05"]["tower-dusk"], "The stone and glass tower beside the covered terrace") },
      { type: "single", side: "left", shot: both(I["house-05"]["street-day"], I["house-05"]["street-dusk"], "Street side with the garage and projecting corner window") },
    ],
  },
  {
    slug: "house-04",
    name: "House 04",
    official: "Single-family house 04",
    category: "Houses",
    type: "Single-family house",
    place: "Suharekë",
    country: "Kosovo",
    year: 2024,
    area: "220 m²",
    scope: ["Architectural design"],
    services: ["architectural-design", "visualization"],
    text: {
      source: "observed",
      lead: "A wide roof and a balcony deep enough to live on.",
      body: ["The most compact house in the archive. A thin overhanging roof shades the upper floor, and a corner balcony doubles as the roof of the entrance terrace."],
    },
    materials: ["White render", "Dark metal", "Timber soffit"],
    cover: one(I["house-04"].entrance, "House 04 at dusk with a family on the entrance terrace beneath the balcony"),
    blocks: [{ type: "full", shot: one(I["house-04"].side, "Side view with the overhanging roof and corner balcony") }],
  },
  {
    slug: "endingen-house",
    name: "House, Endingen",
    official: "Visualization project 01",
    category: "Houses",
    type: "House",
    place: "Endingen",
    country: "Germany",
    year: 2024,
    scope: ["Visualization"],
    services: ["visualization"],
    small: true,
    text: { source: "observed", lead: "The first of two visualizations for projects in Germany.", body: ["A pitched-roof house in brick and white render, shown from the garden, the lawn and the entrance court."] },
    cover: one(I["endingen-house"].garden, "Brick gable and garden terrace of the house in Endingen"),
    blocks: [{ type: "duo", shots: [one(I["endingen-house"].side, "The house from the lawn in afternoon light"), one(I["endingen-house"].entrance, "Entrance court with a covered passage and paved drive")] }],
  },
  {
    slug: "house-03",
    name: "House 03",
    official: "Single-family house 03",
    category: "Houses",
    type: "Single-family house",
    place: "Kosovo",
    country: "",
    year: 2023,
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    small: true,
    text: {
      source: "studio",
      lead: "A dynamic silhouette on quiet, sloping ground.",
      body: [
        "The concept grew from the terrain and the client's requirements. An asymmetrical sloping roof gives the house its character and settles it among its neighbours.",
        "The house is arranged on two floors. The basement sits level with the street and holds the garage, the gaming zone and the service rooms. Living and sleeping are on the ground floor above.",
        "The ground-floor spaces stay open to each other and to the roof structure. Wood runs through every part of the house, from the facade, where it links the openings, to the interior, where the visible structure brings warmth.",
      ],
    },
    materials: ["Wood", "White render", "Exposed roof structure"],
    cover: one(I["house-03"].garden, "House 03 at dusk with its asymmetrical roof and timber window surrounds"),
    blocks: [{ type: "trio", shots: [one(I["house-03"].stair, "Stone steps rising from the street to the timber-framed entrance"), one(I["house-03"].gable, "The gable from the street with the garage below"), one(I["house-03"].rear, "Long garden side with a covered timber terrace")] }],
  },
  {
    slug: "house-02",
    name: "House 02",
    official: "Single-family house 02",
    category: "Houses",
    type: "Single-family house",
    place: "Prizren",
    country: "Kosovo",
    year: 2023,
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    small: true,
    text: { source: "observed", lead: "A panelled white box floating over warm brick.", body: ["Large white panels wrap the upper floor. Below, brick and glass step back to make a covered entrance on the street and a terrace on the garden."] },
    materials: ["White panels", "Brick", "Glass"],
    cover: both(I["house-02"]["street-day"], I["house-02"]["street-dusk"], "House 02 from the street: a white panelled upper floor over a recessed brick base"),
    blocks: [{ type: "single", side: "right", shot: both(I["house-02"]["terrace-day"], I["house-02"]["terrace-dusk"], "Garden side with a glazed living room and covered terrace") }],
  },
  {
    slug: "house-01",
    name: "House 01",
    official: "Single-family house 01",
    category: "Houses",
    type: "Single-family house",
    place: "Suharekë",
    country: "Kosovo",
    year: 2022,
    area: "300 m² (370 m²)",
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    small: true,
    text: {
      source: "studio",
      lead: "Two storeys for a family of up to eight, inside the city.",
      body: [
        "On the ground floor, the living room and open kitchen lead straight to the terrace and the pool in the yard. A bedroom, the garage with its accented entrance and the service rooms share the same level.",
        "Four more bedrooms are on the first floor.",
      ],
    },
    cover: both(I["house-01"]["garden-day"], I["house-01"]["garden-dusk"], "House 01 from the garden with its terrace and pool"),
    blocks: [{ type: "single", side: "left", shot: both(I["house-01"]["street-day"], I["house-01"]["street-dusk"], "Street front with the garage and accented entrance steps") }],
  },
  {
    slug: "mountain-villa",
    name: "Mountain Villa",
    official: "Mountain villa 01",
    category: "Houses",
    type: "Villa",
    place: "Delloc, Suharekë",
    country: "Kosovo",
    year: 2021,
    scope: ["Architectural design", "Visualization"],
    services: ["architectural-design", "visualization"],
    small: true,
    text: {
      source: "studio",
      lead: "A villa in the Sharr mountains, looking down on the village of Delloc.",
      body: [
        "The materials tie the house to the land around it. Wood, inside and out, reflects warmth. Stone shows the foundations. Sheet metal closes and protects the house, and glass stands for transparency.",
        "The view could not be neglected. Large openings in the front facade let the interior become one with the outside.",
      ],
    },
    materials: ["Wood", "Stone", "Sheet metal", "Glass"],
    cover: one(I["mountain-villa"].terrace, "Mountain Villa on its stone base among tall pines, with a glazed timber gable"),
    blocks: [{ type: "trio", shots: [one(I["mountain-villa"].gable, "The glazed front gable from below"), one(I["mountain-villa"].rear, "Rear of the villa with timber cladding under a dark metal roof"), one(I["mountain-villa"].forest, "The villa seen across the clearing at the edge of the forest")] }],
  },
];

export const bySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const placeOf = (p: Project) => [p.place, p.country].filter(Boolean).join(", ");
export const coverImage = (s: Shot) => ("pair" in s ? s.pair.day : s.image);
export const related = (p: Project, n = 3) =>
  projects
    .filter((q) => q.slug !== p.slug)
    .map((q) => ({ q, score: (q.category === p.category ? 2 : 0) + (q.place === p.place ? 1 : 0) + (q.small ? -1 : 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.q);
