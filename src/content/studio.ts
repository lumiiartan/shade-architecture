export const studio = {
  name: "SHADE Architecture",
  url: "https://shade-architecture.com",
  tagline: "All shades of architecture",
  description:
    "SHADE Architecture is a studio in Prishtinë, Kosovo, led by architect Shpëtim Lumi. Architectural design, interior design, visualization and supervision.",
  founder: "Shpëtim Lumi",
  founded: 2025,
  city: "Prishtinë",
  country: "Kosovo",
  phone: "+383 49 222 820",
  tel: "+38349222820",
  whatsapp: "38349222820",
  hours: "09:00 to 17:00",
  social: [
    { name: "Instagram", href: "https://www.instagram.com/shadearchitecture/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/shade-architecture" },
    { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61572263407528" },
  ],
} as const;

export type Service = {
  slug: string;
  name: string;
  line: string;
  lead: string;
  body: string[];
  hire: string[];
  bring: string[];
  projects: string[];
};

export const services: Service[] = [
  {
    slug: "architectural-design",
    name: "Architectural design",
    line: "Homes and commercial spaces, shaped by their site.",
    lead: "A building starts with the ground it stands on and the people who will use it.",
    body: [
      "SHADE designs residential and commercial buildings. The archive runs from a 220 m² family house to a 3,500 m² care home, most of it in Kosovo.",
      "Each project begins with the terrain, the light and your requirements. From there the volume, the plan and the materials are developed together, so the finished house looks the way it does for a reason.",
    ],
    hire: ["A new family house or villa", "A commercial or public building", "A competition proposal"],
    bring: ["The location of your plot", "The approximate size you need", "How many people will use it", "Any drawings or surveys you already have"],
    projects: ["house-11", "elderly-care-home", "house-06"],
  },
  {
    slug: "interior-design",
    name: "Interior design",
    line: "Rooms composed from material, furniture and light.",
    lead: "The interior is where a building is actually lived in.",
    body: [
      "SHADE designs homes, apartments, showrooms and short-stay rentals. Joinery, stone, textiles, furniture and lighting are resolved as one composition.",
      "For BA House the studio designed both the building and its interior. For Anna Veseli Couture the result is a finished showroom you can walk into.",
    ],
    hire: ["The interior of a new house", "An apartment", "A shop, showroom or rental"],
    bring: ["A floor plan or rough measurements", "Photographs of the space today", "Images of rooms you like", "What has to stay"],
    projects: ["anna-veseli-couture", "ba-house", "apartment-prishtina"],
  },
  {
    slug: "visualization",
    name: "Visualization",
    line: "See the building before it exists, at noon and at dusk.",
    lead: "A good image answers the question a floor plan cannot: what will it feel like?",
    body: [
      "SHADE models and renders its own projects, and works on visualization alone for others, including two projects in Endingen, Germany.",
      "Key views are often made twice from one fixed camera, by day and in evening light. The switch on this site moves between those two hours.",
    ],
    hire: ["Images of a project designed elsewhere", "Material for sales or approval", "Interior views before you order"],
    bring: ["Plans, sections and elevations", "A 3D model, if there is one", "Material and colour choices", "Which views matter most"],
    projects: ["endingen-apartments", "house-07", "house-10"],
  },
  {
    slug: "supervision",
    name: "Supervision",
    line: "From drawing to site, with the architect present.",
    lead: "Between the drawing and the building there are hundreds of small decisions.",
    body: [
      "SHADE offers supervision during construction, so that what is built stays true to what was designed.",
      "House 06 in Prizren was photographed as its concrete frame went up. Its page lets you compare the site with the design.",
    ],
    hire: ["A project designed by SHADE going to site", "A build that needs an architect's eye"],
    bring: ["The current drawings", "Where construction stands today", "Your building schedule"],
    projects: ["house-06"],
  },
];

/** Albanian names of the four services, for the language switch. */
export const serviceSq: Record<string, string> = {
  "architectural-design": "Projektim arkitektonik",
  "interior-design": "Dizajn i enterierit",
  visualization: "Vizualizim",
  supervision: "Mbikëqyrje",
};

/** The same names in the accusative, for "Më shumë për …" and "Pyesni për …". */
export const serviceSqAcc: Record<string, string> = {
  "architectural-design": "projektimin arkitektonik",
  "interior-design": "dizajnin e enterierit",
  visualization: "vizualizimin",
  supervision: "mbikëqyrjen",
};

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
