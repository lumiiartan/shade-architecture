/**
 * Albanian (standard) for every piece of content that lives in projects.ts and studio.ts.
 * Keyed by the English text, so a new or edited English line simply falls back to English
 * until its translation is added here. Register: formal ("ju"), standard literary Albanian.
 */
const sq: Record<string, string> = {
  // ---------- Places and countries ----------
  Kosovo: "Kosovë",
  Germany: "Gjermani",

  // ---------- Project names ----------
  "House 01": "Shtëpia 01",
  "House 02": "Shtëpia 02",
  "House 03": "Shtëpia 03",
  "House 04": "Shtëpia 04",
  "House 05": "Shtëpia 05",
  "House 06": "Shtëpia 06",
  "House 07": "Shtëpia 07",
  "House 08": "Shtëpia 08",
  "House 09": "Shtëpia 09",
  "House 10": "Shtëpia 10",
  "House 11": "Shtëpia 11",
  "Elderly Care Home": "Shtëpia për të moshuar",
  "Apartment, Prishtinë": "Banesë, Prishtinë",
  "Apartments, Endingen": "Banesa, Endingen",
  "House, Endingen": "Shtëpi, Endingen",
  "Mountain Villa": "Vila malore",

  // ---------- Official names ----------
  "Single-family house 01": "Shtëpi njëfamiljare 01",
  "Single-family house 02": "Shtëpi njëfamiljare 02",
  "Single-family house 03": "Shtëpi njëfamiljare 03",
  "Single-family house 04": "Shtëpi njëfamiljare 04",
  "Single-family house 05": "Shtëpi njëfamiljare 05",
  "Single-family house 06": "Shtëpi njëfamiljare 06",
  "Single-family house 07": "Shtëpi njëfamiljare 07",
  "Single-family house 08": "Shtëpi njëfamiljare 08",
  "Single-family house 09": "Shtëpi njëfamiljare 09",
  "Single-family house 10": "Shtëpi njëfamiljare 10",
  "Single-family house 11": "Shtëpi njëfamiljare 11",
  "Single-family house 12": "Shtëpi njëfamiljare 12",
  "Elderly care home, competition entry": "Shtëpi për të moshuar, propozim për konkurs",
  "Interior design 01": "Dizajn enterieri 01",
  "Interior design 02": "Dizajn enterieri 02",
  "Interior design 03": "Dizajn enterieri 03",
  "Visualization project 01": "Projekt vizualizimi 01",
  "Visualization project 02": "Projekt vizualizimi 02",
  "Mountain villa 01": "Vilë malore 01",

  // ---------- Types ----------
  "Single-family house": "Shtëpi njëfamiljare",
  "Care home": "Shtëpi për të moshuar",
  "Couture showroom": "Sallon mode",
  Apartment: "Banesë",
  "Short-stay apartments": "Apartamente me qira ditore",
  "Apartment building": "Ndërtesë banimi",
  House: "Shtëpi",
  Villa: "Vilë",

  // ---------- Categories ----------
  Houses: "Shtëpi",
  Interiors: "Enterierë",
  "Public & housing": "Publike dhe banimi",

  // ---------- Status, scope, credits ----------
  "Competition, 2nd place": "Konkurs, vendi i dytë",
  Completed: "I përfunduar",
  "Under construction when photographed": "Në ndërtim e sipër gjatë fotografimit",
  "Exterior design": "Dizajn i eksterierit",
  "Interior design": "Dizajn i enterierit",
  Visualization: "Vizualizim",
  "Architectural design": "Projektim arkitektonik",
  Supervision: "Mbikëqyrje",
  "Project proposal": "Propozim projekti",
  With: "Në bashkëpunim me",
  "In collaboration with": "Në bashkëpunim me",
  Client: "Klienti",
  Photography: "Fotografia",

  // ---------- Areas (thousands separator) ----------
  "3,500 m²": "3.500 m²",

  // ---------- Materials ----------
  "White render": "Suva e bardhë",
  "Pale stone": "Gur i çelët",
  "Dark timber": "Dru i errët",
  "Black metal": "Metal i zi",
  "Dark brick": "Tullë e errët",
  "Full-height glazing": "Xhami në lartësi të plotë",
  "Timber panels": "Panele druri",
  "Dark metal": "Metal i errët",
  Glass: "Xham",
  "Sculpted plaster": "Suva e skalitur",
  "Heavy drapery": "Perde të rënda",
  "Herringbone floor": "Dysheme me model kurriz peshku",
  "Dark louvres": "Grila të errëta",
  "Timber deck": "Platformë druri",
  "Split stone": "Gur i çarë",
  "Timber ceiling": "Tavan druri",
  Brick: "Tullë",
  "Dark metal canopy": "Strehë prej metali të errët",
  "Brown brick": "Tullë kafe",
  "Dark metal columns": "Kolona prej metali të errët",
  "Cream panels": "Panele krem",
  "Veined stone": "Gur me damarë",
  "Red lacquer": "Llak i kuq",
  "Pale blue fronts": "Fronte blu të zbehta",
  "Terrazzo splashback": "Veshje muri me teraco",
  "Oak floor": "Dysheme lisi",
  "Concrete frame": "Skelet betoni",
  "Climbing plants": "Bimë kacavjerrëse",
  "Dark stone": "Gur i errët",
  "Glass balustrade": "Parmak xhami",
  "Timber soffit": "Nënçati druri",
  Wood: "Dru",
  "Exposed roof structure": "Konstruksion i dukshëm i çatisë",
  "White panels": "Panele të bardha",
  Stone: "Gur",
  "Sheet metal": "Llamarinë",

  // ---------- BA House ----------
  "One floor, one long roof, and daylight brought in from above.": "Një kat, një çati e gjatë dhe drita e ditës që hyn nga lart.",
  "BA House stays low. A single white roof line runs the full width of the plot and gathers the garage, the entrance and the pool terrace beneath it.":
    "BA House mbetet e ulët. Një vijë e vetme e bardhë çatie shtrihet në gjithë gjerësinë e parcelës dhe mbledh nën vete garazhin, hyrjen dhe tarracën e pishinës.",
  "Inside, skylights run over the kitchen and living room, so the middle of the plan is as bright as its edges. Dark timber, pale stone and soft curtains carry through from the living spaces to the bedrooms.":
    "Brenda, dritaret në çati shtrihen mbi kuzhinën dhe dhomën e ndenjjes, kështu që mesi i planimetrisë është po aq i ndritshëm sa skajet. Druri i errët, guri i çelët dhe perdet e buta vazhdojnë nga hapësirat e ndenjjes deri te dhomat e gjumit.",
  "Light from above": "Dritë nga lart",
  "The living room, kitchen and dining table share one room. The skylights mark each zone without a single dividing wall.":
    "Dhoma e ndenjjes, kuzhina dhe tavolina e ngrënies ndajnë një hapësirë të vetme. Dritaret në çati e shënojnë secilën zonë pa asnjë mur ndarës.",

  // ---------- House 11 ----------
  "A white frame folded around a double-height room of glass.": "Një kornizë e bardhë e palosur rreth një hapësire xhami me lartësi të dyfishtë.",
  "The tallest space in the house takes the corner that faces the garden. Dark brick piers hold the glass, and a white frame wraps wall and roof into one continuous line.":
    "Hapësira më e lartë e shtëpisë zë këndin që sheh nga kopshti. Shtyllat prej tulle të errët mbajnë xhamin, ndërsa një kornizë e bardhë e bashkon murin dhe çatinë në një vijë të vetme të pandërprerë.",
  "On the street side the volume steps down to a wide canopy at the entrance, with a roof terrace above the garage.":
    "Nga ana e rrugës, vëllimi zbret shkallë-shkallë deri te një strehë e gjerë mbi hyrje, me një tarracë në çati mbi garazh.",
  "A room as tall as the house": "Një dhomë sa lartësia e shtëpisë",
  "Seen from the pool, the living room is a single window two storeys high. At dusk it becomes the lamp of the garden.":
    "Parë nga pishina, dhoma e ndenjjes është një dritare e vetme dykatëshe. Në muzg ajo bëhet llamba e kopshtit.",

  // ---------- Elderly Care Home ----------
  "A large building that greets people at the scale of a porch.": "Një ndërtesë e madhe që i pret njerëzit në shkallën e një hajati.",
  "The proposal for an elderly care home in Pejë took second place in competition, in collaboration with AS Studio.":
    "Propozimi për një shtëpi për të moshuar në Pejë zuri vendin e dytë në konkurs, në bashkëpunim me AS Studio.",
  "Three floors of rooms are broken into projecting white window boxes and warm timber panels, so each room reads as its own place. At ground level a deep timber canopy shelters the terrace, and a gentle ramp brings everyone in through the same front door.":
    "Tri katet me dhoma ndahen në kuti të bardha dritaresh që dalin nga fasada dhe në panele të ngrohta druri, kështu që çdo dhomë lexohet si vend më vete. Në përdhese, një strehë e thellë druri mbulon tarracën, ndërsa një rampë e butë i fut të gjithë nga e njëjta derë kryesore.",
  "One door for everyone": "Një derë për të gjithë",
  "The ramp is part of the main entrance rather than an addition beside it. The canopy above it keeps the whole route dry.":
    "Rampa është pjesë e hyrjes kryesore, jo një shtesë anash saj. Streha sipër e mban gjithë kalimin të thatë.",

  // ---------- Anna Veseli Couture ----------
  "A room built the way a dress is: folds, relief and one soft light.": "Një hapësirë e ndërtuar si një fustan: palime, reliev dhe një dritë e butë.",
  "This completed showroom in Suharekë sets couture on low round plinths, under circles of light. The reception desk and wall are worked in deep plaster relief, close in texture to the lace beside them.":
    "Ky sallon i përfunduar në Suharekë i vendos krijimet e modës mbi piedestale të ulëta e të rrumbullakëta, nën rrathë drite. Banaku i pritjes dhe muri janë punuar me reliev të thellë suvaje, me teksturë të ngjashme me dantellën pranë tyre.",
  "Heavy curtains and curved, backlit mirrors replace hard partitions, so the fitting area opens and closes like a stage.":
    "Perdet e rënda dhe pasqyrat e lakuara me ndriçim nga pas zënë vendin e ndarjeve të ngurta, kështu që zona e provës hapet dhe mbyllet si një skenë.",
  "Drawn, then built": "E vizatuar, pastaj e ndërtuar",
  "The showroom is complete. Every image on this page is a photograph of the real space, not a render.":
    "Salloni është i përfunduar. Çdo imazh në këtë faqe është fotografi e hapësirës reale, jo vizualizim.",

  // ---------- House 06 ----------
  "A hillside turned into terraces, then into rooms.": "Një shpat kodre i kthyer në tarraca, e pastaj në dhoma.",
  "At 750 m² this is the largest house in the archive. It is set into a slope in three stepped levels, each one giving the level above it a terrace.":
    "Me 750 m², kjo është shtëpia më e madhe në arkiv. Ajo ulet në shpat në tri nivele të shkallëzuara, ku secili nivel i jep një tarracë nivelit sipër tij.",
  "The street sees a garage, a gate and a wall of pale stone. Behind them the house opens to a louvred court and a long pool.":
    "Nga rruga duken një garazh, një portë dhe një mur prej guri të çelët. Pas tyre shtëpia hapet drejt një oborri me grila dhe një pishine të gjatë.",
  "On site": "Në kantier",
  "As designed": "Sipas projektit",
  "Taking shape": "Duke marrë formë",
  "The same house from almost the same spot, first in concrete and brick and then as designed. The two cameras are close but not identical.":
    "E njëjta shtëpi, pothuajse nga i njëjti vend: fillimisht në beton dhe tullë, pastaj ashtu siç është projektuar. Dy kamerat janë afër, por jo identike.",

  // ---------- House 07 ----------
  "Rough stone above, open air below.": "Gur i ashpër sipër, ajër i hapur poshtë.",
  "The upper floor is clad in split stone and dark metal and rests on a ground floor that is mostly open. A timber ceiling runs from the living room out over the terrace, so inside and outside share one surface.":
    "Kati i sipërm është veshur me gur të çarë dhe metal të errët dhe mbështetet mbi një përdhese kryesisht të hapur. Një tavan druri shtrihet nga dhoma e ndenjjes deri mbi tarracë, kështu që brendia dhe jashtja ndajnë të njëjtën sipërfaqe.",
  "The pool sits close enough to catch the whole facade in reflection.": "Pishina është aq afër sa e pasqyron gjithë fasadën.",
  "One ceiling, two rooms": "Një tavan, dy hapësira",
  "The timber ceiling does not stop at the glass. It continues over the terrace and makes the outdoor room feel as settled as the one inside.":
    "Tavani prej druri nuk ndalet te xhami. Ai vazhdon mbi tarracë dhe e bën hapësirën e jashtme po aq të qetë sa atë të brendshme.",

  // ---------- House 10 ----------
  "A brick pavilion for living, set in front of a white house for sleeping.": "Një pavijon prej tulle për ndenjje, përpara një shtëpie të bardhë për gjumë.",
  "The living room is pulled forward as its own small building in brick and dark metal, glazed on three sides and shaded by a deep flat canopy.":
    "Dhoma e ndenjjes del përpara si një ndërtesë e vogël më vete, prej tulle dhe metali të errët, me xham në tri anë dhe në hijen e një strehe të thellë e të sheshtë.",
  "Behind it the white two-storey volume stays quiet, cut only by tall dark window bands.":
    "Pas saj, vëllimi i bardhë dykatësh mbetet i qetë, i prerë vetëm nga breza të lartë dritaresh të errëta.",

  // ---------- House 09 ----------
  "A long, low base with a garden on its roof.": "Një bazë e gjatë dhe e ulët, me kopsht mbi çati.",
  "Garage, entrance and living spaces share one stretched ground floor in brown brick and white. Its roof becomes a terrace for the bedrooms above, planted with full-size shrubs.":
    "Garazhi, hyrja dhe hapësirat e ndenjjes ndajnë një përdhese të vetme të zgjatur, në tullë kafe dhe në të bardhë. Çatia e saj bëhet tarracë për dhomat e gjumit sipër, e mbjellë me shkurre të rritura.",

  // ---------- Apartment, Prishtinë ----------
  "Dark timber to the waist, light above it.": "Dru i errët deri në bel, dritë mbi të.",
  "A single line of dark timber runs around the apartment at table height. Below it sit seats, storage and surfaces. Above it the walls stay pale and carry the light.":
    "Një vijë e vetme druri të errët e përshkon banesën përreth, në lartësinë e tavolinës. Poshtë saj janë ulëset, hapësirat për ruajtje dhe sipërfaqet. Sipër saj muret mbeten të çelëta dhe e bartin dritën.",
  "Open metal shelving screens the kitchen from the dining table without closing either one.":
    "Raftet e hapura metalike e ndajnë kuzhinën nga tavolina e ngrënies pa e mbyllur asnjërën.",

  // ---------- PrishtinaStays ----------
  "Two short-stay apartments, one unforgettable red.": "Dy apartamente me qira ditore, një e kuqe e paharrueshme.",
  "Guests stay for a night or two, so the rooms make their point quickly: red lacquer, pale blue, a striped rug and a wall of mirrored discs.":
    "Mysafirët qëndrojnë një a dy net, ndaj hapësirat e thonë fjalën e tyre shpejt: llak i kuq, blu e zbehtë, një qilim me vija dhe një mur me disqe pasqyre.",
  "Both apartments share the same colours and furniture, which makes them recognisable as one place.":
    "Të dy apartamentet kanë të njëjtat ngjyra dhe mobilie, gjë që i bën të njihen si një vend i vetëm.",

  // ---------- House 08 ----------
  "Symmetry, softened by climbing plants.": "Simetri, e zbutur nga bimët kacavjerrëse.",
  "Two equal wings meet at a tall concrete portico, where glass rises the full height of the house. Timber panels warm the wings, and green climbs the columns.":
    "Dy krahë të barabartë takohen te një portik i lartë betoni, ku xhami ngrihet në gjithë lartësinë e shtëpisë. Panelet e drurit i ngrohin krahët, ndërsa gjelbërimi ngjitet nëpër kolona.",

  // ---------- Apartments, Endingen ----------
  "A German apartment building, shown at two hours of the same day.": "Një ndërtesë banimi në Gjermani, e paraqitur në dy orë të së njëjtës ditë.",
  "SHADE produced the visualization for this project. Each view was rendered twice from one fixed camera, in full daylight and again after the lights come on.":
    "SHADE realizoi vizualizimin për këtë projekt. Çdo pamje u përpunua dy herë nga e njëjta kamerë e palëvizshme: në dritë të plotë dite dhe sërish pasi ndizen dritat.",

  // ---------- House 05 ----------
  "White volumes, held in place by one stone tower.": "Vëllime të bardha, të mbajtura në vend nga një kullë guri.",
  "Horizontal white volumes slide past each other to make a balcony, a canopy and a corner window. A single vertical of dark stone and glass pins them together.":
    "Vëllimet horizontale të bardha rrëshqasin pranë njëri-tjetrit dhe krijojnë një ballkon, një strehë dhe një dritare këndore. Një vertikale e vetme prej guri të errët dhe xhami i mban të lidhura.",

  // ---------- House 04 ----------
  "A wide roof and a balcony deep enough to live on.": "Një çati e gjerë dhe një ballkon aq i thellë sa të jetohet në të.",
  "The most compact house in the archive. A thin overhanging roof shades the upper floor, and a corner balcony doubles as the roof of the entrance terrace.":
    "Shtëpia më kompakte në arkiv. Një çati e hollë e dalë i bën hije katit të sipërm, ndërsa një ballkon këndor shërben njëkohësisht si mbulesë e tarracës së hyrjes.",

  // ---------- House, Endingen ----------
  "The first of two visualizations for projects in Germany.": "I pari nga dy vizualizimet për projekte në Gjermani.",
  "A pitched-roof house in brick and white render, shown from the garden, the lawn and the entrance court.":
    "Një shtëpi me çati të pjerrët, në tullë dhe suva të bardhë, e paraqitur nga kopshti, nga lëndina dhe nga oborri i hyrjes.",

  // ---------- House 03 ----------
  "A dynamic silhouette on quiet, sloping ground.": "Një siluetë dinamike mbi një terren të qetë e të pjerrët.",
  "The concept grew from the terrain and the client's requirements. An asymmetrical sloping roof gives the house its character and settles it among its neighbours.":
    "Koncepti lindi nga terreni dhe nga kërkesat e klientit. Një çati asimetrike e pjerrët i jep shtëpisë karakterin e saj dhe e vendos natyrshëm mes fqinjëve.",
  "The house is arranged on two floors. The basement sits level with the street and holds the garage, the gaming zone and the service rooms. Living and sleeping are on the ground floor above.":
    "Shtëpia është organizuar në dy kate. Bodrumi është në nivel me rrugën dhe përfshin garazhin, zonën e lojërave dhe hapësirat ndihmëse. Ndenjja dhe gjumi janë në përdhesen sipër tij.",
  "The ground-floor spaces stay open to each other and to the roof structure. Wood runs through every part of the house, from the facade, where it links the openings, to the interior, where the visible structure brings warmth.":
    "Hapësirat e përdheses mbeten të hapura ndaj njëra-tjetrës dhe ndaj konstruksionit të çatisë. Druri e përshkon çdo pjesë të shtëpisë, nga fasada, ku i lidh hapjet, deri te enterieri, ku konstruksioni i dukshëm sjell ngrohtësi.",

  // ---------- House 02 ----------
  "A panelled white box floating over warm brick.": "Një kuti e bardhë me panele, pezull mbi tullën e ngrohtë.",
  "Large white panels wrap the upper floor. Below, brick and glass step back to make a covered entrance on the street and a terrace on the garden.":
    "Panele të mëdha të bardha e mbështjellin katin e sipërm. Poshtë, tulla dhe xhami tërhiqen pas për të krijuar një hyrje të mbuluar nga rruga dhe një tarracë nga kopshti.",

  // ---------- House 01 ----------
  "Two storeys for a family of up to eight, inside the city.": "Dy kate për një familje deri në tetë anëtarë, brenda qytetit.",
  "On the ground floor, the living room and open kitchen lead straight to the terrace and the pool in the yard. A bedroom, the garage with its accented entrance and the service rooms share the same level.":
    "Në përdhese, dhoma e ndenjjes dhe kuzhina e hapur dalin drejtpërdrejt në tarracë dhe te pishina në oborr. Në të njëjtin nivel ndodhen një dhomë gjumi, garazhi me hyrjen e theksuar dhe hapësirat ndihmëse.",
  "Four more bedrooms are on the first floor.": "Katër dhoma të tjera gjumi ndodhen në katin e parë.",

  // ---------- Mountain Villa ----------
  "A villa in the Sharr mountains, looking down on the village of Delloc.": "Një vilë në malet e Sharrit, me pamje nga fshati Delloc.",
  "The materials tie the house to the land around it. Wood, inside and out, reflects warmth. Stone shows the foundations. Sheet metal closes and protects the house, and glass stands for transparency.":
    "Materialet e lidhin shtëpinë me tokën përreth. Druri, brenda dhe jashtë, përcjell ngrohtësi. Guri tregon themelet. Llamarina e mbyll dhe e mbron shtëpinë, ndërsa xhami simbolizon transparencën.",
  "The view could not be neglected. Large openings in the front facade let the interior become one with the outside.":
    "Pamja nuk mund të anashkalohej. Hapjet e mëdha në fasadën kryesore e bëjnë enterierin një me ambientin e jashtëm.",

  // ---------- Services ----------
  "Homes and commercial spaces, shaped by their site.": "Shtëpi dhe hapësira komerciale, të formësuara nga vendi ku ngrihen.",
  "A building starts with the ground it stands on and the people who will use it.": "Një ndërtesë nis nga trualli ku qëndron dhe nga njerëzit që do ta përdorin.",
  "SHADE designs residential and commercial buildings. The archive runs from a 220 m² family house to a 3,500 m² care home, most of it in Kosovo.":
    "SHADE projekton ndërtesa banimi dhe komerciale. Arkivi shtrihet nga një shtëpi familjare prej 220 m² deri te një shtëpi për të moshuar prej 3.500 m², shumica në Kosovë.",
  "Each project begins with the terrain, the light and your requirements. From there the volume, the plan and the materials are developed together, so the finished house looks the way it does for a reason.":
    "Çdo projekt nis me terrenin, dritën dhe kërkesat tuaja. Prej aty vëllimi, planimetria dhe materialet zhvillohen së bashku, që shtëpia e përfunduar të duket ashtu siç duket me arsye.",
  "A new family house or villa": "Një shtëpi e re familjare ose vilë",
  "A commercial or public building": "Një ndërtesë komerciale ose publike",
  "A competition proposal": "Një propozim për konkurs",
  "The location of your plot": "Vendndodhjen e parcelës suaj",
  "The approximate size you need": "Sipërfaqen e përafërt që ju nevojitet",
  "How many people will use it": "Sa njerëz do ta përdorin",
  "Any drawings or surveys you already have": "Vizatimet ose matjet që keni tashmë",

  "Rooms composed from material, furniture and light.": "Hapësira të kompozuara me material, mobilie dhe dritë.",
  "The interior is where a building is actually lived in.": "Enterieri është vendi ku një ndërtesë jetohet vërtet.",
  "SHADE designs homes, apartments, showrooms and short-stay rentals. Joinery, stone, textiles, furniture and lighting are resolved as one composition.":
    "SHADE projekton shtëpi, banesa, sallone ekspozite dhe apartamente me qira ditore. Zdrukthtaria, guri, tekstilet, mobiliet dhe ndriçimi zgjidhen si një kompozim i vetëm.",
  "For BA House the studio designed both the building and its interior. For Anna Veseli Couture the result is a finished showroom you can walk into.":
    "Për BA House studioja projektoi si ndërtesën, ashtu edhe enterierin e saj. Për Anna Veseli Couture rezultati është një sallon i përfunduar, ku mund të hyni.",
  "The interior of a new house": "Enterieri i një shtëpie të re",
  "An apartment": "Një banesë",
  "A shop, showroom or rental": "Një dyqan, sallon ekspozite ose apartament me qira",
  "A floor plan or rough measurements": "Një planimetri ose matje të përafërta",
  "Photographs of the space today": "Fotografi të hapësirës në gjendjen e sotme",
  "Images of rooms you like": "Imazhe të hapësirave që ju pëlqejnë",
  "What has to stay": "Çfarë duhet të mbetet",

  "See the building before it exists, at noon and at dusk.": "Shiheni ndërtesën para se të ekzistojë, në mesditë dhe në muzg.",
  "A good image answers the question a floor plan cannot: what will it feel like?": "Një imazh i mirë i përgjigjet pyetjes që planimetria nuk mund t’i përgjigjet: si do të ndihet?",
  "SHADE models and renders its own projects, and works on visualization alone for others, including two projects in Endingen, Germany.":
    "SHADE i modelon dhe i vizualizon projektet e veta, ndërsa për të tjerë realizon edhe vetëm vizualizime, përfshirë dy projekte në Endingen të Gjermanisë.",
  "Key views are often made twice from one fixed camera, by day and in evening light. The switch on this site moves between those two hours.":
    "Pamjet kryesore shpesh realizohen dy herë nga e njëjta kamerë e palëvizshme, ditën dhe në dritën e mbrëmjes. Çelësi në këtë faqe kalon mes këtyre dy orëve.",
  "Images of a project designed elsewhere": "Imazhe për një projekt të hartuar diku tjetër",
  "Material for sales or approval": "Materiale për shitje ose për miratim",
  "Interior views before you order": "Pamje të enterierit para se të porositni",
  "Plans, sections and elevations": "Planimetri, prerje dhe pamje fasadash",
  "A 3D model, if there is one": "Një model 3D, nëse ekziston",
  "Material and colour choices": "Zgjedhjet e materialeve dhe të ngjyrave",
  "Which views matter most": "Cilat pamje kanë më shumë rëndësi",

  "From drawing to site, with the architect present.": "Nga vizatimi te kantieri, me praninë e arkitektit.",
  "Between the drawing and the building there are hundreds of small decisions.": "Mes vizatimit dhe ndërtesës ka qindra vendime të vogla.",
  "SHADE offers supervision during construction, so that what is built stays true to what was designed.":
    "SHADE ofron mbikëqyrje gjatë ndërtimit, që ajo që ndërtohet t’i mbetet besnike asaj që është projektuar.",
  "House 06 in Prizren was photographed as its concrete frame went up. Its page lets you compare the site with the design.":
    "Shtëpia 06 në Prizren u fotografua ndërsa ngrihej skeleti i saj prej betoni. Në faqen e saj mund ta krahasoni kantierin me projektin.",
  "A project designed by SHADE going to site": "Një projekt i SHADE që po kalon në ndërtim",
  "A build that needs an architect's eye": "Një ndërtim që ka nevojë për syrin e arkitektit",
  "The current drawings": "Vizatimet aktuale",
  "Where construction stands today": "Në cilën fazë është ndërtimi sot",
  "Your building schedule": "Afatet e ndërtimit tuaj",

  // ---------- Image descriptions (alt text) ----------
  "A cloud-pruned pine between the terrace and the pool":
    "Një pishë e krasitur në formë resh, mes tarracës dhe pishinës",
  "A curved, backlit mirror edge in front of the relief wall":
    "Skaji i lakuar i një pasqyre me ndriçim nga pas, përpara murit me reliev",
  "A planted bed runs beneath the canopy at the front door":
    "Një shtrat me bimë shtrihet nën strehën e derës kryesore",
  "A single gown centred under a round light":
    "Një fustan i vetëm në qendër, nën një dritë të rrumbullakët",
  "Apartment 01 from above with the red dining set and blue media wall":
    "Apartamenti 01 nga lart, me tavolinën e kuqe të ngrënies dhe murin blu të televizorit",
  "Apartment 01: curved cream sofa, red shelving and a black-and-white striped rug":
    "Apartamenti 01: divan i lakuar krem, rafte të kuqe dhe një qilim me vija bardhë e zi",
  "Apartment 02: bed, painting and striped rug in one room":
    "Apartamenti 02: shtrat, pikturë dhe qilim me vija në një hapësirë të vetme",
  "BA House from the driveway: a long, low white roof over the garage, planted entrance and terrace":
    "BA House nga rruga e hyrjes: një çati e gjatë, e ulët dhe e bardhë mbi garazhin, hyrjen me gjelbërim dhe tarracën",
  "Backlit arched mirror at the end of the showroom":
    "Pasqyrë me hark dhe ndriçim nga pas, në fund të sallonit",
  "Bar stools at the timber-clad kitchen with the living room beyond":
    "Karrige bari te kuzhina e veshur me dru, me dhomën e ndenjjes përtej",
  "Bathroom with a stone basin and dark textured wall":
    "Banjë me lavaman guri dhe mur të errët me teksturë",
  "Bathroom with deep green stone and a round of daylight from above":
    "Banjë me gur të gjelbër të thellë dhe një rreth drite dite nga lart",
  "Bedroom with a pale blue headboard and red painting":
    "Dhomë gjumi me kokë shtrati blu të zbehtë dhe pikturë të kuqe",
  "Bedroom with timber panelling, indoor tree and globe light":
    "Dhomë gjumi me veshje druri, pemë të brendshme dhe llambë sferike",
  "Brick gable and garden terrace of the house in Endingen":
    "Frontoni prej tulle dhe tarraca e kopshtit të shtëpisë në Endingen",
  "Clustered slim columns under the entrance porch":
    "Kolona të holla të grupuara nën hajatin e hyrjes",
  "Concrete frame of House 06 on site":
    "Skeleti i betonit i Shtëpisë 06 në kantier",
  "Corner of the building with timber panels and a lit terrace":
    "Këndi i ndërtesës me panele druri dhe tarracë të ndriçuar",
  "Corridor in dark timber leading to daylight":
    "Korridor me dru të errët që të çon drejt dritës së ditës",
  "Corridor of an apartment in Prishtinë, dark timber leading to daylight":
    "Korridori i një banese në Prishtinë, me dru të errët që të çon drejt dritës së ditës",
  "Covered entrance beneath the timber ceiling":
    "Hyrje e mbuluar nën tavanin prej druri",
  "Dining and living area with dark timber panelling and a round ceiling light":
    "Zona e ngrënies dhe e ndenjjes me veshje druri të errët dhe një dritë të rrumbullakët në tavan",
  "Dining table under the round light, seen from the sofa":
    "Tavolina e ngrënies nën dritën e rrumbullakët, parë nga divani",
  "Dressing table and mirror opening to the bathroom":
    "Tavolinë tualeti dhe pasqyrë që hapen drejt banjës",
  "Entrance canopy of House 11":
    "Streha e hyrjes së Shtëpisë 11",
  "Entrance court framed by dark louvres and two cloud-pruned trees":
    "Oborri i hyrjes, i kornizuar nga grila të errëta dhe dy pemë të krasitura në formë resh",
  "Entrance court of House 06, with light falling through dark louvres":
    "Oborri i hyrjes së Shtëpisë 06, me dritë që bie përmes grilave të errëta",
  "Entrance court with a covered passage and paved drive":
    "Oborri i hyrjes me një kalim të mbuluar dhe rrugë të shtruar",
  "Entrance front with brick base and planted terrace":
    "Fasada e hyrjes me bazë prej tulle dhe tarracë me gjelbërim",
  "Entrance hall of BA House":
    "Holli i hyrjes së BA House",
  "Entrance hall with a built-in seat and tall window":
    "Holli i hyrjes me ulëse të integruar dhe dritare të lartë",
  "Fitting room with a round mirror and herringbone floor":
    "Kabina e provës me pasqyrë të rrumbullakët dhe dysheme me model kurriz peshku",
  "Garden front with a large corner window above brick":
    "Fasada nga kopshti me një dritare të madhe këndore mbi tullë",
  "Garden front with the double-height window reflected in the pool":
    "Fasada nga kopshti, me dritaren me lartësi të dyfishtë të pasqyruar në pishinë",
  "Garden side of the Endingen apartments with stacked balconies and a dark pitched roof":
    "Ana e kopshtit e banesave në Endingen, me ballkone njëra mbi tjetrën dhe çati të errët të pjerrët",
  "Garden side with a glazed living room and covered terrace":
    "Ana e kopshtit me dhomë ndenjjeje me xham dhe tarracë të mbuluar",
  "Garden side with stacked terraces facing the lawn":
    "Ana e kopshtit me tarraca njëra mbi tjetrën, me pamje nga lëndina",
  "Garden side with the pool, loggia and terrace":
    "Ana e kopshtit me pishinën, lozhën dhe tarracën",
  "Glazed entrance between dark brick walls":
    "Hyrje me xham mes mureve prej tulle të errët",
  "Gowns on a round plinth beneath a ring of light":
    "Fustane mbi një piedestal të rrumbullakët, nën një unazë drite",
  "Gowns on a round plinth beneath a ring of warm light in the finished showroom":
    "Fustane mbi një piedestal të rrumbullakët, nën një unazë drite të ngrohtë, në sallonin e përfunduar",
  "Guest washbasin in pale stone, framed by timber":
    "Lavamani i mysafirëve prej guri të çelët, i kornizuar me dru",
  "House 01 from the garden with its terrace and pool":
    "Shtëpia 01 nga kopshti, me tarracën dhe pishinën",
  "House 02 from the street: a white panelled upper floor over a recessed brick base":
    "Shtëpia 02 nga rruga: kati i sipërm me panele të bardha mbi një bazë prej tulle të tërhequr pas",
  "House 03 at dusk with its asymmetrical roof and timber window surrounds":
    "Shtëpia 03 në muzg, me çatinë asimetrike dhe kornizat prej druri rreth dritareve",
  "House 04 at dusk with a family on the entrance terrace beneath the balcony":
    "Shtëpia 04 në muzg, me një familje në tarracën e hyrjes nën ballkon",
  "House 05 from the garden: stacked white volumes with a long glass balcony":
    "Shtëpia 05 nga kopshti: vëllime të bardha njëri mbi tjetrin, me një ballkon të gjatë me xham",
  "House 06 in Prizren at dusk":
    "Shtëpia 06 në Prizren, në muzg",
  "House 06 on its hillside: three stepped terraces above a stone base":
    "Shtëpia 06 në shpatin e saj: tri tarraca të shkallëzuara mbi një bazë guri",
  "House 07 across the pool: split stone and dark metal above an open terrace":
    "Shtëpia 07 përtej pishinës: gur i çarë dhe metal i errët mbi një tarracë të hapur",
  "House 07 at dusk":
    "Shtëpia 07 në muzg",
  "House 07 at dusk, its terrace lit beneath a timber ceiling":
    "Shtëpia 07 në muzg, me tarracën e ndriçuar nën një tavan druri",
  "House 07 at dusk, rendered by the studio":
    "Shtëpia 07 në muzg, e vizualizuar nga studioja",
  "House 08 straight on: two timber-panelled wings around a tall glazed portico":
    "Shtëpia 08 ballazi: dy krahë me panele druri rreth një portiku të lartë me xham",
  "House 09 from the street: a low base with a planted roof terrace and white upper floor":
    "Shtëpia 09 nga rruga: një bazë e ulët me tarracë të gjelbëruar në çati dhe kat të sipërm të bardhë",
  "House 10 from the pool: a glazed brick pavilion in front of a white volume":
    "Shtëpia 10 nga pishina: një pavijon prej tulle me xham përpara një vëllimi të bardhë",
  "House 11 from the drive: a double-height glazed corner held in a white frame":
    "Shtëpia 11 nga rruga e hyrjes: një kënd me xham me lartësi të dyfishtë, brenda një kornize të bardhë",
  "Kitchen island and living room under two long skylights and an oval ring light":
    "Ishulli i kuzhinës dhe dhoma e ndenjjes nën dy dritare të gjata në çati dhe një unazë drite ovale",
  "Lace gown beside the street window":
    "Fustan me dantellë pranë dritares nga rruga",
  "Lace gown on the plinth beside the street window":
    "Fustan me dantellë mbi piedestal, pranë dritares nga rruga",
  "Lit pedestrian gate beside a row of cypress":
    "Portë e ndriçuar për këmbësorë pranë një rreshti selvish",
  "Living pavilion at dusk with a lit garden and cloud-pruned tree":
    "Pavijoni i ndenjjes në muzg, me kopsht të ndriçuar dhe një pemë të krasitur në formë resh",
  "Living room with a low curved sofa and an indoor tree":
    "Dhomë ndenjjeje me një divan të ulët e të lakuar dhe një pemë të brendshme",
  "Long garden side with a covered timber terrace":
    "Ana e gjatë e kopshtit me një tarracë druri të mbuluar",
  "Long pool between a stone garden wall and the timber deck":
    "Pishinë e gjatë mes murit prej guri të kopshtit dhe platformës prej druri",
  "Looking up at the planted roof terrace and its railing":
    "Pamje nga poshtë drejt tarracës së gjelbëruar në çati dhe parmakut të saj",
  "Louvred facade and stone wall lit from the roof edge":
    "Fasada me grila dhe muri prej guri, të ndriçuar nga skaji i çatisë",
  "Main bedroom with a carved stone wall behind the bed and a high strip window":
    "Dhoma kryesore e gjumit me një mur guri të gdhendur pas shtratit dhe një dritare të lartë në formë brezi",
  "Mannequins stepping around the curved plinth":
    "Manekinë të vendosur shkallë-shkallë rreth piedestalit të lakuar",
  "Mountain Villa on its stone base among tall pines":
    "Vila malore mbi bazën e saj prej guri, mes pishave të larta",
  "Mountain Villa on its stone base among tall pines, with a glazed timber gable":
    "Vila malore mbi bazën e saj prej guri, mes pishave të larta, me një fronton druri me xham",
  "Narrow kitchen in cream and dark timber":
    "Kuzhinë e ngushtë në krem dhe dru të errët",
  "Outdoor kitchen with a masonry grill and long stone worktop":
    "Kuzhinë e jashtme me skarë të muruar dhe një sipërfaqe pune të gjatë prej guri",
  "Pale blue kitchen with a terrazzo splashback":
    "Kuzhinë blu e zbehtë me veshje muri prej teracoje",
  "Pale stone washbasin framed by timber":
    "Lavaman prej guri të çelët, i kornizuar me dru",
  "Paved path beneath the canopy to a table in the garden":
    "Shteg i shtruar nën strehë deri te një tavolinë në kopsht",
  "Plaster relief desk and round sculpted panel":
    "Banak me reliev suvaje dhe panel i rrumbullakët i skalitur",
  "Plaster relief desk and round sculpted panel with the client's monogram":
    "Banak me reliev suvaje dhe panel i rrumbullakët i skalitur me monogramin e klientes",
  "Pool terrace with two loungers under the deep roof overhang":
    "Tarraca e pishinës me dy shezlongë nën strehën e thellë të çatisë",
  "Pool, stepping stones and terrace seen from above":
    "Pishina, gurët e shtegut dhe tarraca, parë nga lart",
  "Projecting window boxes along the garden path at dusk":
    "Kuti dritaresh që dalin nga fasada përgjatë shtegut të kopshtit, në muzg",
  "Rear of the house with the roof terrace above the garage":
    "Pjesa e pasme e shtëpisë me tarracën në çati mbi garazh",
  "Rear of the villa with timber cladding under a dark metal roof":
    "Pjesa e pasme e vilës me veshje druri nën një çati prej metali të errët",
  "Red lounge chair in front of the blue painting":
    "Kolltuk i kuq përpara pikturës blu",
  "Red shelving unit by the window":
    "Raft i kuq pranë dritares",
  "Red table and chairs beside a wall of mirrored discs":
    "Tavolinë dhe karrige të kuqe pranë një muri me disqe pasqyre",
  "Residents on the ramp beneath the timber canopy":
    "Banorë në rampë nën strehën prej druri",
  "Residents on the ramp beneath the timber ceiling of the canopy":
    "Banorë në rampë nën tavanin prej druri të strehës",
  "Round dining table beside a full-height timber cabinet":
    "Tavolinë e rrumbullakët ngrënieje pranë një dollapi druri në lartësi të plotë",
  "Sculpted plaster reception desk with a visitor passing":
    "Banaku i pritjes prej suvaje të skalitur, me një vizitore që kalon",
  "Seating area with a cream sofa facing the bright street window":
    "Zona e ndenjjes me një divan krem përballë dritares së ndritshme nga rruga",
  "Side view with the overhanging roof and corner balcony":
    "Pamje anësore me çatinë e dalë dhe ballkonin këndor",
  "Small red table with a painting above":
    "Tavolinë e vogël e kuqe me një pikturë sipër",
  "Stepping stones lead to a lit entrance recess in pale stone":
    "Gurët e shtegut të çojnë te një hyrje e ndriçuar e futur brenda, prej guri të çelët",
  "Stone steps rising from the street to the timber-framed entrance":
    "Shkallë guri që ngjiten nga rruga te hyrja me kornizë druri",
  "Street corner with stone wall and planted path":
    "Këndi nga rruga me mur guri dhe shteg me gjelbërim",
  "Street front with the brick pavilion on the left and garage on the right":
    "Fasada nga rruga, me pavijonin prej tulle majtas dhe garazhin djathtas",
  "Street front with the garage and accented entrance steps":
    "Fasada nga rruga, me garazhin dhe shkallët e theksuara të hyrjes",
  "Street side of the Endingen apartments with dormers and parked cars":
    "Ana nga rruga e banesave në Endingen, me baxha dhe makina të parkuara",
  "Street side with the garage and projecting corner window":
    "Ana nga rruga, me garazhin dhe dritaren këndore që del nga fasada",
  "The building from across the street, with the canopy at its corner":
    "Ndërtesa nga ana tjetër e rrugës, me strehën në këndin e saj",
  "The canopy seen from the path at eye level":
    "Streha e parë nga shtegu, në lartësinë e syrit",
  "The entrance axis at eye level":
    "Aksi i hyrjes në lartësinë e syrit",
  "The entrance canopy reaching out from the brick volume":
    "Streha e hyrjes që zgjatet nga vëllimi prej tulle",
  "The formal garden and parking court from the air":
    "Kopshti formal dhe oborri i parkimit nga ajri",
  "The full street front: three floors of white boxes and timber above a glazed ground floor":
    "E gjithë fasada nga rruga: tri kate me kuti të bardha dhe dru, mbi një përdhese me xham",
  "The gable from the street with the garage below":
    "Frontoni nga rruga, me garazhin poshtë",
  "The garden from above: pool, paved terrace, cypress row and pergola":
    "Kopshti nga lart: pishina, tarraca e shtruar, rreshti i selvive dhe pergola",
  "The glazed front gable from below":
    "Frontoni kryesor me xham, parë nga poshtë",
  "The glowing curve of a mirror against dark timber":
    "Lakesa e ndriçuar e një pasqyre përballë drurit të errët",
  "The glowing curve of the mirror against dark timber":
    "Lakesa e ndriçuar e pasqyrës përballë drurit të errët",
  "The house from above with its planted roof and drive":
    "Shtëpia nga lart, me çatinë e gjelbëruar dhe rrugën e hyrjes",
  "The house from the lawn in afternoon light":
    "Shtëpia nga lëndina, në dritën e pasdites",
  "The house from the lawn, with hedges and a stone gable":
    "Shtëpia nga lëndina, me gardhe të gjelbra dhe një fronton prej guri",
  "The long timber-lined canopy of the care home, carried on a V-shaped column":
    "Streha e gjatë e veshur me dru e shtëpisë për të moshuar, e mbajtur nga një kolonë në formë V-je",
  "The pavilion straight on, with its full-height window":
    "Pavijoni ballazi, me dritaren në lartësi të plotë",
  "The portico from below, with climbing plants on its columns":
    "Portiku nga poshtë, me bimë kacavjerrëse nëpër kolona",
  "The projecting dark metal window above the lit terrace at dusk":
    "Dritarja prej metali të errët që del nga fasada, mbi tarracën e ndriçuar në muzg",
  "The sculpted plaster reception desk with a visitor passing":
    "Banaku i pritjes prej suvaje të skalitur, me një vizitore që kalon",
  "The stone and glass tower beside the covered terrace":
    "Kulla prej guri dhe xhami pranë tarracës së mbuluar",
  "The villa seen across the clearing at the edge of the forest":
    "Vila e parë përtej lëndinës, në skaj të pyllit",
  "Timber-clad kitchen and living room of BA House under its skylights":
    "Kuzhina e veshur me dru dhe dhoma e ndenjjes së BA House, nën dritaret në çati",
  "Upper terrace railing and chimney in stone":
    "Parmaku i tarracës së sipërme dhe oxhaku prej guri",
  "View from above over the entrance court and parasol":
    "Pamje nga lart mbi oborrin e hyrjes dhe çadrën",
  "Walk-in wardrobe with lit glass fronts on both sides":
    "Dhomë veshjesh me fronte xhami të ndriçuara në të dyja anët",
  "White facade with climbing plants and tall dark windows":
    "Fasadë e bardhë me bimë kacavjerrëse dhe dritare të larta të errëta",
  "White upper floor on a brick base, with a covered terrace":
    "Kat i sipërm i bardhë mbi një bazë prej tulle, me tarracë të mbuluar",
  "Window boxes seen from below through the garden planting":
    "Kutitë e dritareve parë nga poshtë, përmes gjelbërimit të kopshtit",
};

/** The Albanian for an English content string, or the English itself if there is none yet. */
export const tr = (en: string) => sq[en] ?? en;
/** Translates each part and joins them, for lines like "Single-family house, Suharekë, 320 m²". */
export const trJoin = (parts: (string | number | undefined | null | false)[], sep = ", ") => ({
  en: parts.filter(Boolean).join(sep),
  sq: parts.filter(Boolean).map((p) => tr(String(p))).join(sep),
});
