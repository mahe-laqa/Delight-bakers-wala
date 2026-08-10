import { Product, Category } from "@/types";

export const INITIAL_CATEGORIES: Category[] = [
  { id: "signature", name: "Signature Series", slug: "signature" },
  { id: "arabian", name: "Arabian Sweets", slug: "arabian" },
  { id: "cheesecakes", name: "Cheesecakes", slug: "cheesecakes" },
  { id: "dessert-boxes", name: "Dessert Boxes", slug: "dessert-boxes" },
  { id: "seasonal", name: "Seasonal Specials", slug: "seasonal" },
  { id: "floral", name: "Floral Cakes", slug: "floral" },
  { id: "luxury", name: "Luxury Celebration", slug: "luxury" },
  { 
    id: "custom-studio", 
    name: "Customized Cake Studio", 
    slug: "custom-studio", 
    sub_categories: [
      { id: "all-types", name: "All Types", slug: "all-types" },
      { id: "anniversary", name: "Anniversary", slug: "anniversary" },
      { id: "birthday", name: "Birthday", slug: "birthday" },
      { id: "corporate", name: "Corporate", slug: "corporate" },
      { id: "mermaid", name: "Mermaid Theme", slug: "mermaid" },
      { id: "astronaut", name: "Astronaut Theme", slug: "astronaut" },
      { id: "gamer", name: "Gamer Theme", slug: "gamer" },
      { id: "kids", name: "Kids Collection", slug: "kids" },
      { id: "vacation", name: "Vacation Theme", slug: "vacation" },
    ] 
  },
];

const createProductDetails = (
  id: string,
  name: string,
  slug: string,
  category_id: string,
  price: number,
  images: string[],
  short_description: string,
  full_description: string,
  making_process: string,
  calories: string,
  composition: string,
  ingredients: string,
  flavors: string[],
  sizes: string[],
  subcategory_id?: string
): Product => ({
  id,
  name,
  slug: slug || id,
  category_id,
  subcategory_id,
  price,
  images,
  short_description,
  full_description,
  making_process,
  calories,
  composition,
  ingredients,
  flavors,
  sizes,
  rating: 4.9,
  review_count: 48,
  stock_status: "in_stock",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
});

export const INITIAL_PRODUCTS: Product[] = [
  // SIGNATURE PASTRIES
  createProductDetails(
    "p1", "Noir Absolute Mousse Sphere", "p1", "signature", 850, ["/assets/pastery 1.png"],
    "Velvety 70% dark Belgian chocolate mousse sphere with a warm hazelnut praline center.",
    "Our Noir Absolute Mousse Sphere is crafted for ultimate luxury chocolate connoisseurs. Featuring a silky mousse dome infused with French dark cacao, balanced by a crunchy hazelnut crunch base and a shimmering gold-leaf finish.",
    "Slow-chilled for 12 hours to achieve micro-air cell velvet texture. Hand-poured mirror glaze tempered at 31°C for flawless sheen.",
    "320", "70% Valrhona Dark Mousse, Hazelnut Praline Core, Almond Dacquoise Base",
    "Belgian Dark Chocolate, Hazelnut Paste, Grass-fed Butter, Pure Cream, French Cocoa Powder, Organic Eggs.",
    ["Dark Belgian Chocolate", "Hazelnut Praline", "Espresso Infusion"],
    ["Single Serving", "Set of 2", "Boutique Box of 4"]
  ),
  createProductDetails(
    "p2", "Velvet Crimson Eclair", "p2", "signature", 750, ["/assets/pastery 2.png"],
    "Artisanal choux pastry filled with Tahitian vanilla bean pastry cream and ruby glaze.",
    "Double-baked crisp choux dough piped with velvety Tahitian vanilla bean diplomat cream, finished with vibrant berry ruby glaze and edible rose petal sugar.",
    "Baked in traditional stone-hearth ovens for maximum hollow lift, then hand-filled from both ends for uniform cream distribution.",
    "280", "French Choux Shell, Tahitian Vanilla Custard, Ruby Berry Mirror Glaze",
    "Tahitian Vanilla Beans, French Butter, Organic Flour, Milk, Sugar, Natural Raspberry Extract.",
    ["Tahitian Vanilla", "Wild Berry", "Pistachio Cream"],
    ["Single Eclair", "Duo Box"]
  ),
  createProductDetails(
    "p3", "Golden Citron Tartlet", "p3", "signature", 650, ["/assets/pastery 3.png"],
    "Zesty Meyer lemon curd in a crisp almond sablé shell topped with toasted Italian meringue.",
    "A refreshing explosion of citrus. Fresh Meyer lemons cooked into a silky curd with sweet creamery butter, nested in a golden butter-rich sablé pastry.",
    "Hand-pressed sablé dough blind-baked to golden amber. Curd whipped slowly over double boilers to achieve glossy smooth consistency.",
    "260", "Butter Sablé Crust, Fresh Meyer Lemon Curd, Torched Meringue Peaks",
    "Meyer Lemons, Organic Eggs, Pure Butter, Almond Flour, Cane Sugar, Vanilla.",
    ["Classic Lemon", "Yuzu Lemon", "Lime Basil"],
    ["Single Tart", "Box of 4"]
  ),
  createProductDetails(
    "p4", "Artisan Pistachio Croissant", "p4", "signature", 950, ["/assets/pastery 4.jpg"],
    "Flaky 72-layer laminated butter croissant filled with Iranian pistachio frangipane.",
    "Laminated over 48 hours using high-fat Normandy butter to create feather-light buttery layers filled with authentic pistachio paste and roasted pistachio nibs.",
    "Prepared using cold-fermentation dough techniques over 2 days. Hand-laminated to exactly 72 wafer-thin butter layers.",
    "410", "72-Layer Charentes Butter Laminate, Roasted Pistachio Creme",
    "Normandy Butter, Sicilian & Iranian Pistachios, Organic Wheat Flour, Sea Salt.",
    ["Pure Pistachio", "Pistachio Chocolate"],
    ["Standard Piece", "Baker's Trio"]
  ),

  // ARABIAN SWEETS
  createProductDetails(
    "as1", "Royal Pistachio Baklava", "as1", "arabian", 1850, ["/assets/arabian_sweets.png"],
    "Paper-thin phyllo layers packed with premium Antep pistachios and orange blossom honey syrup.",
    "Authentic Middle Eastern pastry crafted with over 40 micro-thin layers of hand-rolled phyllo dough, generously stuffed with roasted Gaziantep pistachios and drenched in aromatic orange blossom syrup.",
    "Phyllo sheets brushed individually with clarified butter, baked until crystalline golden, and infused with hot blossom honey syrup straight out of the oven.",
    "450", "40-Layer Hand-Rolled Phyllo, Antep Pistachio Granules, Blossom Honey",
    "Gaziantep Pistachios, Clarified Ghee, Phyllo Pastry, Orange Blossom Water, Pure Honey, Cardamom.",
    ["Royal Honey", "Rose Infused", "Cardamom Spice"],
    ["500g Gift Box", "1kg Royal Tray"]
  ),
  createProductDetails(
    "as2", "Umm Ali Masterpiece", "as2", "arabian", 1450, ["/assets/arabic 1.jfif"],
    "Warm puff pastry pudding soaked in sweet vanilla cream, topped with flaked almonds and raisins.",
    "Traditional Egyptian dessert made with freshly baked buttery pastry flakes submerged in sweet cardamom-scented cream, baked golden with toasted nuts.",
    "Fresh puff pastry crushed hot, soaked in scalded whole milk and heavy cream, baked with broiled clotted cream on top.",
    "520", "Flaky Pastry Crust, Rich Cream Custard, Toasted Almonds & Pistachios",
    "Fresh Cream, Whole Milk, Butter Pastry, Sliced Almonds, Raisins, Cardamom, Vanilla.",
    ["Classic Vanilla", "Rose Water", "Saffron Special"],
    ["Single Portion Bowl", "Family Casserole"]
  ),
  createProductDetails(
    "as3", "Cheese Kunafa Gold", "as3", "arabian", 1600, ["/assets/arabic 2.jfif"],
    "Crispy shredded kataifi dough casing molten Nabulsi cheese, finished with rose syrup.",
    "Iconic Levant sweet featuring crispy buttered kataifi threads surrounding stringy melted sweet cheese, served warm with sugar syrup and crushed pistachios.",
    "Shredded kataifi dough pan-fried with clarified butter over flame until crispy copper, baked with sweet Nabulsi cheese.",
    "480", "Golden Kataifi Threads, Melted Nabulsi Cheese, Rose Water Sugar Syrup",
    "Nabulsi Cheese, Kataifi Dough, Pure Butter Ghee, Rose Syrup, Pistachios.",
    ["Traditional Rose", "Saffron Infused"],
    ["Medium Dish (2-3 Servings)", "Large Feast Dish"]
  ),
  createProductDetails(
    "as4", "Almond Basbousa Diamonds", "as4", "arabian", 1200, ["/assets/arabian_sweets_bright.png"],
    "Moist semolina cake soaked in citrus syrup and studded with whole blanched almonds.",
    "Traditional Egyptian semolina cake baked with clarified ghee and yogurt, cut into diamond shapes and soaked in lemon sugar syrup.",
    "Semolina rested in yogurt and butter for 6 hours to absorb moisture, cut into diamonds before baking to preserve clean edges.",
    "390", "Coarse Semolina Sponge, Ghee Infusion, Whole Blanched Almonds",
    "Semolina, Yogurt, Clarified Butter, Almonds, Lemon Sugar Syrup, Coconut Flakes.",
    ["Classic Almond", "Coconut Infused"],
    ["500g Pack", "1kg Pack"]
  ),

  // CHEESECAKES
  createProductDetails(
    "c1", "Velvet Silk NY Classic", "c1", "cheesecakes", 3200, ["/assets/cheese 1.jfif"],
    "Dense, creamy New York style cheesecake on a buttery Graham cracker base.",
    "Slow-baked New York style cheesecake with a rich, velvety texture made from Philadelphia cream cheese and sour cream, resting on a thick butter graham crust.",
    "Water-bath baked at low temperature for 3 hours to achieve smooth texture without cracks, then chilled for 24 hours.",
    "480", "Philadelphia Cream Cheese, Graham Cracker Crust, Vanilla Cream",
    "Cream Cheese, Sour Cream, Butter, Graham Crackers, Eggs, Madagascar Vanilla.",
    ["Classic NY", "Lemon Zest", "Vanilla Bean"],
    ["2 lbs (Serves 6-8)", "4 lbs (Serves 12-16)"]
  ),
  createProductDetails(
    "c2", "Wild Forest Berry", "c2", "cheesecakes", 3500, ["/assets/cheese 2.jfif"],
    "Classic baked cheesecake crowned with handmade wild blueberry and raspberry compote.",
    "Rich creamy cheesecake infused with lemon zest, layered with fresh berry reduction made from whole blueberries, raspberries, and blackberries.",
    "Hand-reduced forest berries cooked slow with cane sugar until jammy, spooned over chilled cheesecake right before serving.",
    "460", "Vanilla Cream Cheese Body, Wild Berry Compote Top, Digestive Crust",
    "Cream Cheese, Fresh Blueberries, Raspberries, Digestive Biscuits, Butter, Sugar.",
    ["Wild Berry Blend", "Strawberry Rose"],
    ["2 lbs", "4 lbs"]
  ),
  createProductDetails(
    "c3", "Lotus Speculoos Dream", "c3", "cheesecakes", 3800, ["/assets/cheese 3.jfif"],
    "Creamy Lotus Biscoff cheesecake topped with warm Biscoff spread and crushed cookies.",
    "Decadent cheesecake infused with spiced Lotus Biscoff cookie spread, set on a Biscoff cookie crust and finished with melted Biscoff drip.",
    "Lotus cookie base baked crisp, cream cheese infused with smooth Biscoff spread, finished with warm pour-over glaze.",
    "540", "Lotus Biscoff Cream Cheese Layer, Cookie Base, Warm Biscoff Spread Glaze",
    "Lotus Biscoff Spread, Biscoff Cookies, Cream Cheese, Heavy Cream, Butter.",
    ["Original Biscoff", "Double Crunch Biscoff"],
    ["2 lbs", "4 lbs"]
  ),
  createProductDetails(
    "c4", "Salted Caramel Swirl", "c4", "cheesecakes", 3600, ["/assets/cheese 4.jfif"],
    "Creamy cheesecake swirled with homemade sea salt caramel and toasted pecans.",
    "Rich cheesecake laced with hand-burnt caramel sauce enhanced with Maldon sea salt flakes, topped with caramelized toasted pecans.",
    "Caramel cooked to amber 175°C, whisked with sea salt and swirled through batter in marble patterns before slow baking.",
    "510", "Maldon Salted Caramel Swirls, Baked Cheesecake, Pecan Crunch Crust",
    "Cream Cheese, Sugar, Heavy Cream, Sea Salt, Pecans, Butter Crumb.",
    ["Salted Caramel", "Caramel Pecan"],
    ["2 lbs", "4 lbs"]
  ),

  // FLORAL CAKES
  createProductDetails(
    "f1", "Rose Petal Velvet", "f1", "floral", 4500, ["/assets/floral 1.jfif"],
    "Delicate rose-infused red velvet sponge layered with cream cheese frosting and organic rose petals.",
    "Elegant multi-tier red velvet sponge infused with organic Damascus rose water, frosted with velvety white chocolate cream cheese and adorned with edible rose petals.",
    "Organic rose water infused into sponge batter and sugar soak. Fresh edible rose petals hand-placed on textured buttercream icing.",
    "420", "Damascus Rose Red Velvet Sponge, White Chocolate Cream Cheese Frosting",
    "Damascus Rose Water, Organic Flour, Cocoa Powder, Cream Cheese, Butter, Edible Petals.",
    ["Rose Velvet", "Rose Pistachio"],
    ["2 lbs", "4 lbs", "6 lbs Multi-tier"]
  ),
  createProductDetails(
    "f2", "Lavender Honey Bloom", "f2", "floral", 4200, ["/assets/floral 2.jfif"],
    "Light chiffon sponge soaked in lavender wild honey syrup, with whipped honey buttercream.",
    "A fragrant botanical creation featuring airy chiffon cake infused with culinary lavender buds and raw wild blossom honey.",
    "French culinary lavender infused into warm honey syrup used to soak chiffon cake layers, frosted with whipped honey-butter cream.",
    "380", "Lavender Chiffon Sponge, Wild Honey Syrup Soak, Honey Buttercream",
    "Culinary Lavender, Wild Honey, Egg Whites, Cake Flour, Creamery Butter.",
    ["Lavender Honey", "Lavender Lemon"],
    ["2 lbs", "4 lbs"]
  ),
  createProductDetails(
    "f3", "Golden Peony Master", "f3", "floral", 6500, ["/assets/floral 3.jfif"],
    "Bespoke celebration cake featuring handcrafted edible sugar peonies and 24k gold leaf accents.",
    "A true edible sculpture designed for luxury events. Vanilla bean butter sponge layered with raspberry gel and Swiss meringue buttercream.",
    "Sugar peonies petal-sculpted by hand over 14 hours. 24k edible gold leaf applied with delicate gilding brushes.",
    "440", "Madagascar Vanilla Sponge, Raspberry Gelee, Sugar Peony Sculpture, 24K Gold",
    "Pure Vanilla Bean, Raspberry Puree, Swiss Buttercream, Sugar Paste, 24K Gold Leaf.",
    ["Vanilla Raspberry", "Champagne Strawberry"],
    ["4 lbs", "6 lbs", "8 lbs Tiered"]
  ),
  createProductDetails(
    "f4", "Wildflower Meadow", "f4", "floral", 4800, ["/assets/floral 4.jfif"],
    "Rustic floral cake with pressed edible wildflowers and elderflower lemon sponge.",
    "Charming naked-style cake featuring elderflower liqueur-soaked lemon sponge cake, frosted with light vanilla bean cream and decorated with fresh edible blossoms.",
    "Sponge infused with Italian elderflower syrup, decorated with fresh organic pressings of edible blossoms.",
    "390", "Elderflower Lemon Sponge, Light Vanilla Buttercream, Pressed Wildflowers",
    "Elderflower Syrup, Meyer Lemon Zest, Organic Eggs, Edible Flowers, Cream.",
    ["Elderflower Lemon", "Lemon Lavender"],
    ["2 lbs", "4 lbs"]
  ),

  // CUSTOM STUDIO - ALL TYPES
  createProductDetails(
    "st_all1", "Ethereal Cloud Sculpt", "st_all1", "custom-studio", 8500, ["/assets/all 1.jfif"],
    "3D sculpted cloud cake with soft pastel ombre textures and custom sugar art.",
    "Architectural custom cake created in our atelier. Soft vanilla sponge with white chocolate ganache, shaped into organic cloud silhouettes.",
    "Sponge carved by hand, sealed with dark chocolate ganache, and wrapped in velvet-finish soft fondant.",
    "460", "Vanilla Chiffon, White Chocolate Ganache, Fondant Sculpting",
    "Organic Flour, Sugar, Butter, White Chocolate, Food-grade Pastel Colorings.",
    ["Vanilla Bean", "Swiss Chocolate", "Red Velvet"],
    ["4 lbs", "6 lbs", "8 lbs Custom Tier"], "all-types"
  ),
  createProductDetails(
    "st_all2", "Modernist Geometric", "st_all2", "custom-studio", 9200, ["/assets/all 2.jfif"],
    "Sharp clean edges, marble texture fondant, and rose gold metallic geometric accents.",
    "Sleek contemporary cake design featuring hand-marbled sugar paste, sharp buttercream edges, and copper-gold leafing.",
    "Acrylic disc sharp-edge buttercream technique, fondant hand-marbled with charcoal powder and edible copper dust.",
    "470", "Dark Chocolate Fudge Sponge, Salted Caramel Layer, Marble Fondant",
    "Belgian Cacao, Caramel, Cream, Sugar Paste, Edible Rose Gold Dust.",
    ["Chocolate Salted Caramel", "Pistachio Rose"],
    ["4 lbs", "6 lbs"], "all-types"
  ),
  createProductDetails(
    "st_all3", "Watercolor Canvas", "st_all3", "custom-studio", 7800, ["/assets/all 3.jfif"],
    "Hand-painted palette knife buttercream canvas with gold leaf highlights.",
    "Artistic cake decorated using palette knives with edible oil-paint style buttercream hues and shimmering gold flecks.",
    "Hand-painted layer by layer using colored Swiss meringue buttercream with artist palette knives.",
    "430", "Vanilla Almond Sponge, Swiss Meringue Palette Artwork, 24K Accents",
    "Almond Extract, Butter, Egg Whites, Sugar, Edible Gold Pigments.",
    ["Almond Vanilla", "Berry Passionfruit"],
    ["3 lbs", "5 lbs"], "all-types"
  ),
  createProductDetails(
    "st_all4", "Artisan Monolith", "st_all4", "custom-studio", 12000, ["/assets/all 4.jfif"],
    "Grand multi-tiered luxury statement cake with customized theme accents.",
    "Dramatic multi-tiered luxury cake designed for high-profile weddings and corporate galas.",
    "Internal structural doweling engineered for stability. Hand-piped filigree and custom embossed emblems.",
    "500", "Multi-Tiered Rich Velvet & Fudge Sponges, Structural Ganache Shell",
    "Premium Belgian Chocolate, Cream Cheese, Organic Flour, Sugar Paste.",
    ["Signature Chocolate Fudge", "Classic Velvet & Vanilla"],
    ["8 lbs (2-Tier)", "12 lbs (3-Tier)", "16 lbs (4-Tier)"], "all-types"
  ),

  // ANNIVERSARY
  createProductDetails(
    "st_an1", "Infinity Rose Anniversary", "st_an1", "custom-studio", 7500, ["/assets/anniversary 1.jfif"],
    "Heart-shaped red velvet cake adorned with hand-carved sugar roses and pearl sprinkles.",
    "Romantic heart cake crafted for milestone anniversaries. Soft red velvet sponge with tangy cream cheese filling.",
    "Hand-carved heart sponge soaked in vanilla syrup, topped with hand-formed sugar roses.",
    "440", "Heart Red Velvet Sponge, Tangy Cream Cheese Frosting, Sugar Rose Bouquet",
    "Cream Cheese, Cocoa, Flour, Butter, Organic Rose Water, Sugar Pearls.",
    ["Red Velvet Cream Cheese", "Chocolate Fudge"],
    ["3 lbs", "5 lbs"], "anniversary"
  ),
  createProductDetails(
    "st_an2", "Silver Moonlight Tier", "st_an2", "custom-studio", 15000, ["/assets/anniversary 2.jfif"],
    "Two-tiered silver metallic cake featuring cascading white sugar flowers.",
    "Breathtaking 2-tier celebration cake painted in moonlight silver metallic sheen with cascading white orchids.",
    "Airbrushed with edible pearl silver lustre, topped with handcrafted sugar orchids.",
    "480", "Vanilla Bean Sponge, Strawberry Champagne Jam, Silver Lustre Fondant",
    "Champagne Reduction, Strawberries, Sugar Paste, Silver Lustre Dust.",
    ["Champagne Strawberry", "Belgian Dark Chocolate"],
    ["6 lbs (2 Tiers)", "10 lbs (3 Tiers)"], "anniversary"
  ),
  createProductDetails(
    "st_an3", "Golden Heart Embrace", "st_an3", "custom-studio", 6800, ["/assets/anniversary 3.jfif"],
    "Minimalist white buttercream heart cake with 24k gold leaf rim and custom text.",
    "Modern chic anniversary heart cake featuring smooth white buttercream, gold rim details, and hand-piped customized message.",
    "Smooth acrylic scraper finish with hand-gilded 24k gold leaf around top crest.",
    "420", "Vanilla Chiffon Cake, Salted Caramel Filling, White Buttercream",
    "Butter, Vanilla Beans, Sugar, Caramel, 24K Gold Leaf.",
    ["Vanilla Caramel", "Chocolate Hazelnut"],
    ["2.5 lbs", "4 lbs"], "anniversary"
  ),
  createProductDetails(
    "st_an4", "Vintage Romance Lace", "st_an4", "custom-studio", 12000, ["/assets/anniversary 4.jfif"],
    "Victorian lambeth piped style cake with intricate lace icing and satin ribbon.",
    "Ornate vintage Lambeth style piping with delicate overpanting, shell borders, and romantic lace ribbons.",
    "Piped using traditional Victorian multi-layer royal icing drop line techniques.",
    "450", "Classic Sponge, Raspberry Preserve, Intricate Lambeth Royal Icing",
    "Flour, Butter, Royal Icing, Raspberry Jam, Vanilla, Satin Ribbon.",
    ["Classic Vanilla Raspberry", "Red Velvet"],
    ["4 lbs", "6 lbs"], "anniversary"
  ),

  // BIRTHDAY
  createProductDetails(
    "st_bd1", "Stardust Birthday Gala", "st_bd1", "custom-studio", 5500, ["/assets/birthday 1.jfif"],
    "Vibrant birthday cake topped with edible glitter, macarons, and custom name topper.",
    "Festive birthday masterpiece crowned with pastel macarons, meringue kisses, and shiny gold candles.",
    "Sponge layered with funfetti sprinkles, frosted in pastel ombré buttercream, crowned with hand-baked macarons.",
    "430", "Funfetti Vanilla Sponge, White Chocolate Drip, French Macarons",
    "Flour, Sprinkles, White Chocolate, Almond Flour, Macaron Shells, Butter.",
    ["Funfetti Vanilla", "Chocolate Fudge"],
    ["3 lbs", "5 lbs"], "birthday"
  ),
  createProductDetails(
    "st_bd2", "Pastel Dreamland", "st_bd2", "custom-studio", 4800, ["/assets/birthday 2.jfif"],
    "Soft pastel pink & purple watercolor cake with cloud toppers and gold stars.",
    "Whimsical birthday cake with soft watercolor swirls, marshmallow clouds, and golden stars.",
    "Blended pastel buttercream textured with palette knives, topped with handmade fondant stars.",
    "410", "Vanilla Strawberry Sponge, Fluffy Buttercream, Fondant Cloud Accents",
    "Strawberry Puree, Buttercream, Sugar, Flour, Eggs, Food Color.",
    ["Strawberry Vanilla", "Chocolate Milkshake"],
    ["2.5 lbs", "4 lbs"], "birthday"
  ),
  createProductDetails(
    "st_bd3", "Golden Confetti Joy", "st_bd3", "custom-studio", 6200, ["/assets/birthday 3.jfif"],
    "Tall tier cake featuring golden balloon arch, chocolate sails, and gold confetti.",
    "Showstopping tall birthday cake featuring translucent isomalt sails, golden mini balloon topper, and metallic confetti.",
    "Hand-pulled isomalt sugar sails shaped over custom molds, brushed with gold dust.",
    "460", "Rich Chocolate Cake, Nutella Cream, Isomalt Sugar Sails",
    "Nutella, Cocoa, Isomalt Sugar, Gold Dust, Eggs, Flour.",
    ["Nutella Fudge", "Ferrero Rocher"],
    ["4 lbs", "6 lbs"], "birthday"
  ),
  createProductDetails(
    "st_bd4", "Royal Velvet Sovereign", "st_bd4", "custom-studio", 5800, ["/assets/birthday 4.jfif"],
    "Deep royal blue buttercream with gold crown accent and dark chocolate ganache.",
    "Regal birthday cake styled in deep sapphire blue with hand-sculpted gold royal crown.",
    "Deep blue cocoa-butter sprayed finish topped with edible 3D gold-painted fondant crown.",
    "470", "Dark Chocolate Cake, Salted Caramel, Gold Fondant Crown",
    "Belgian Dark Chocolate, Cream, Fondant, Edible Metallic Gold.",
    ["Dark Chocolate Caramel", "Mocha Espresso"],
    ["3 lbs", "5 lbs"], "birthday"
  ),

  // CORPORATE
  createProductDetails(
    "st_co1", "Executive Noir Suite", "st_co1", "custom-studio", 9500, ["/assets/corporate 1.jfif"],
    "Sleek matte black cake with sharp gold lines and corporate logo emblem.",
    "Professional corporate celebration cake featuring matte black cocoa finish and 24k gold geometric foil accents.",
    "Matte black velvet cocoa butter sprayed over dark chocolate ganache cake.",
    "450", "70% Dark Chocolate Fudge, Espresso Buttercream, Black Cocoa Velvet Finish",
    "Dark Cocoa, Espresso, Butter, Gold Leaf, Sugar Paste Emblem.",
    ["Belgian Dark Chocolate", "Espresso Mocha"],
    ["5 lbs", "8 lbs"], "corporate"
  ),
  createProductDetails(
    "st_co2", "Boardroom Professional", "st_co2", "custom-studio", 8200, ["/assets/corporate 2.jfif"],
    "Clean navy and white modern cake with custom edible company logo printing.",
    "Elegant corporate brand cake designed for product launches and annual achievements.",
    "Crisp sharp edge buttercream with high-definition edible wafer paper logo printing.",
    "420", "Vanilla Bean Sponge, Salted Caramel Cream, Edible Logo Print",
    "Vanilla Beans, Butter, Sugar, Edible Wafer Ink, Flour.",
    ["Vanilla Salted Caramel", "Red Velvet"],
    ["4 lbs", "6 lbs"], "corporate"
  ),
  createProductDetails(
    "st_co3", "Milestone Achievement", "st_co3", "custom-studio", 11000, ["/assets/corporate 3.jfif"],
    "2-tiered milestone anniversary cake with silver leafing and milestone numbers.",
    "Grand corporate celebration tier celebrating company milestones, years of service, or IPO launches.",
    "Multi-tiered structural engineering with reinforced dowel support and metallic leafing.",
    "480", "Dual Flavor Tiers (Chocolate & Red Velvet), Metallic Silver Leaf",
    "Cocoa, Cream Cheese, Flour, Silver Leaf, Butter, Eggs.",
    ["Dual Tier Combo (Chocolate + Red Velvet)"],
    ["8 lbs (2 Tiers)", "12 lbs (3 Tiers)"], "corporate"
  ),
  createProductDetails(
    "st_co4", "Visionary Founder", "st_co4", "custom-studio", 15000, ["/assets/corporate  4.jfif"],
    "Architectural 3-tier corporate masterpiece with geometric gold framing.",
    "Ultra-luxurious corporate masterpiece crafted for executive galas and founder honors.",
    "Custom acrylic spacers separating tiers, illuminated with internal micro-LED accents.",
    "510", "Triple Tier Gourmet Cake, Gold Geometric Metal-look Frame",
    "Belgian Chocolate, Hazelnut Praline, Edible Metallic Gold, Structure Rods.",
    ["Gourmet Chocolate Praline & Vanilla"],
    ["10 lbs (3 Tiers)", "15 lbs (4 Tiers)"], "corporate"
  ),

  // MERMAID
  createProductDetails(
    "st_me1", "Azure Marine Fantasy", "st_me1", "custom-studio", 6500, ["/assets/marine 1.jfif"],
    "Ocean wave buttercream cake topped with iridescent mermaid tail and sugar sea shells.",
    "Enchanting ocean theme cake featuring turquoise wave piping, chocolate mermaid tails, and edible sugar pearls.",
    "Hand-piped multi-tone ocean waves with white chocolate pearlized tails.",
    "430", "Vanilla Sponge, Coconut Cream, White Chocolate Mermaid Accessories",
    "Vanilla, Coconut Cream, White Chocolate, Sugar Pearls, Blue Spirulina.",
    ["Vanilla Coconut", "Blueberry Lemon"],
    ["3 lbs", "5 lbs"], "mermaid"
  ),
  createProductDetails(
    "st_me2", "Pearl of the Deep", "st_me2", "custom-studio", 5800, ["/assets/marine 2.jfif"],
    "Pastel teal cake featuring open sugar oyster shell with large glowing sugar pearl.",
    "Undersea themed cake centered around an edible open sugar oyster shell containing a shimmering pearl.",
    "Sugar shell molded and hand-dusted with iridescent oyster mother-of-pearl shimmer.",
    "410", "Lemon Blueberry Sponge, Cream Cheese, Iridescent Sugar Oyster Shell",
    "Meyer Lemons, Blueberries, Cream Cheese, Iridescent Pearl Dust.",
    ["Lemon Blueberry", "Vanilla Bean"],
    ["3 lbs", "5 lbs"], "mermaid"
  ),
  createProductDetails(
    "st_me3", "Enchanted Coral Reef", "st_me3", "custom-studio", 7200, ["/assets/marine 3.jfif"],
    "Vibrant coral reef cake with sugar sea flora, seahorses, and golden sand crust.",
    "Intricate marine life creation with isomalt coral structures, sugar seahorses, and crushed biscuit sand.",
    "Poured isomalt coral branches paired with hand-sculpted sugar sea creatures.",
    "450", "Red Velvet Sponge, White Chocolate Ganache, Isomalt Coral",
    "Red Velvet, Cocoa, White Chocolate, Isomalt Sugar, Biscuit Crumb.",
    ["Red Velvet", "Chocolate Raspberry"],
    ["4 lbs", "6 lbs"], "mermaid"
  ),
  createProductDetails(
    "st_me4", "Siren Song Moonlight", "st_me4", "custom-studio", 6900, ["/assets/marine 4.jfif"],
    "Deep ocean blue cake with silver fish scales pattern and shimmering moon topper.",
    "Mystical deep sea creation decorated with silver metallic fish scales and moon topper.",
    "Stenciled silver luster scale patterns around midnight blue buttercream body.",
    "440", "Dark Chocolate Fudge Cake, Blackberry Compote, Silver Lustre Scales",
    "Dark Chocolate, Blackberries, Cream, Silver Luster, Flour.",
    ["Chocolate Blackberry", "Nutella Cream"],
    ["3.5 lbs", "5.5 lbs"], "mermaid"
  ),

  // ASTRONAUT
  createProductDetails(
    "st_as1", "Cosmic Voyager Odyssey", "st_as1", "custom-studio", 7500, ["/assets/astraunaut 1.jfif"],
    "Galaxy airbrushed space cake with 3D astronaut topper and chocolate planet spheres.",
    "Out of this world space cake painted with galaxy nebula colors, chocolate planet spheres, and astronaut figurine.",
    "Galaxy nebula airbrushed with edible color layers, hand-molded chocolate sphere planets.",
    "460", "Chocolate Sponge, Salted Caramel, Galaxy Cocoa Butter Airbrushing",
    "Belgian Cacao, Caramel, Chocolate Spheres, Edible Stars, Flour.",
    ["Chocolate Galaxy", "Cookies & Cream"],
    ["3.5 lbs", "5.5 lbs"], "astronaut"
  ),
  createProductDetails(
    "st_as2", "Galactic Starwalker", "st_as2", "custom-studio", 6800, ["/assets/astraunaut 2.jfif"],
    "Deep space black velvet cake with constellation gold piping and moon surface texture.",
    "Sophisticated galaxy cake with textured moon crater surface and gold constellations.",
    "Textured grey buttercream moon craters accented with hand-piped 24k gold constellations.",
    "430", "Black Velvet Sponge, Oreo Cream, Gold Constellation Piping",
    "Black Cocoa, Oreo Crumb, Cream Cheese, Gold Leaf, Sugar.",
    ["Black Velvet Oreo", "Vanilla Bean"],
    ["3 lbs", "5 lbs"], "astronaut"
  ),
  createProductDetails(
    "st_as3", "Solar System Odyssey", "st_as3", "custom-studio", 8200, ["/assets/astraunaut 3.jfif"],
    "Floating planetary cake with ringed Saturn chocolate sphere and rocket ship.",
    "Interactive solar system cake featuring Saturn's isomalt rings and flying rocket sugar sculpture.",
    "Sugar-blown Saturn rings with hand-painted planet spheres suspended on hidden wires.",
    "480", "Chocolate Fudge Cake, Hazelnut Praline, Isomalt Saturn Rings",
    "Chocolate, Hazelnuts, Isomalt, Edible Paint, Flour, Eggs.",
    ["Chocolate Praline", "Nutella Crunch"],
    ["4 lbs", "6 lbs"], "astronaut"
  ),
  createProductDetails(
    "st_as4", "Midnight Nebula Dream", "st_as4", "custom-studio", 7900, ["/assets/astraunaut 4.jfif"],
    "Deep indigo purple cake with glowing sugar crystals and silver meteorite rocks.",
    "Cosmic nebula creation decorated with rock candy sugar crystals and metallic meteorites.",
    "Hand-grown sugar rock crystals painted with indigo edible dyes.",
    "450", "Vanilla Berry Sponge, White Chocolate Ganache, Sugar Rock Crystals",
    "Vanilla, Raspberries, White Chocolate, Sugar Crystals, Edible Glitter.",
    ["Vanilla Berry", "Blueberry Lemon"],
    ["4 lbs", "6 lbs"], "astronaut"
  ),

  // KIDS
  createProductDetails(
    "st_ki1", "Safari Adventure Jungle", "st_ki1", "custom-studio", 5200, ["/assets/kids 1.jfif"],
    "Playful jungle themed cake with cute hand-modeled fondant lion, giraffe, and elephant.",
    "Delightful kids jungle safari cake featuring adorable sugar lion, elephant, and giraffe figures amidst palm leaves.",
    "Hand-sculpted edible animal figurines crafted from non-GMO sugar paste.",
    "400", "Vanilla Funfetti Sponge, Strawberry Buttercream, Fondant Animals",
    "Flour, Butter, Strawberries, Sugar Paste, Sprinkles, Vanilla.",
    ["Vanilla Funfetti", "Milk Chocolate"],
    ["3 lbs", "5 lbs"], "kids"
  ),
  createProductDetails(
    "st_ki2", "Magic Castle Fairytale", "st_ki2", "custom-studio", 6500, ["/assets/kids 2.jfif"],
    "Fairytale castle cake with pink turrets, gold glitter roofs, and princess doorway.",
    "Magical princess castle cake complete with ice-cone turrets, gold glitter roofs, and fairytale doorway.",
    "Sugar-cone turrets dipped in chocolate and dusted with food-grade gold glitter.",
    "420", "Strawberry Vanilla Sponge, Marshmallow Filling, Fondant Castle Turrets",
    "Strawberries, Marshmallows, Buttercream, Sugar Cones, Gold Glitter.",
    ["Strawberry Marshmallow", "Vanilla Caramel"],
    ["4 lbs", "6 lbs"], "kids"
  ),
  createProductDetails(
    "st_ki3", "Little Captain Voyage", "st_ki3", "custom-studio", 4800, ["/assets/kids 3.jfif"],
    "Nautical sailor cake with anchor topper, sailboat, and blue-and-white stripes.",
    "Charming nautical theme cake decorated with classic navy blue stripes, red anchor, and wooden sailboat topper.",
    "Smooth blue and white striped buttercream scraper technique with fondant anchor.",
    "390", "Chocolate Sponge, Caramel Cream, Fondant Nautical Anchor",
    "Cocoa, Milk, Caramel, Sugar Paste, Butter, Eggs.",
    ["Chocolate Caramel", "Vanilla Funfetti"],
    ["2.5 lbs", "4 lbs"], "kids"
  ),
  createProductDetails(
    "st_ki4", "Dino-Land Volcano Blast", "st_ki4", "custom-studio", 5900, ["/assets/kids 4.jfif"],
    "Prehistoric dinosaur cake with chocolate soil, cookie rocks, and fondant T-Rex.",
    "Exciting dinosaur adventure cake with crushed cookie soil, strawberry lava waterfall, and sugar dinosaurs.",
    "Crushed Oreo earth with warm strawberry jam volcano drip and fondant dinos.",
    "440", "Chocolate Fudge Sponge, Oreo Crumble Soil, Strawberry Lava Drip",
    "Chocolate, Oreos, Strawberry Jam, Fondant Dinosaurs, Butter.",
    ["Chocolate Oreo", "Double Chocolate"],
    ["3.5 lbs", "5.5 lbs"], "kids"
  ),

  // VACATION
  createProductDetails(
    "st_va1", "Tropical Island Escape", "st_va1", "custom-studio", 5900, ["/assets/vacation 1.jfif"],
    "Beach theme cake with graham cracker sand, turquoise jelly sea, and coconut palm trees.",
    "Relaxing tropical beach cake featuring translucent jelly sea water, graham cookie sand, and fondant palm trees.",
    "Clear gel ocean water set over blue cake base with crushed biscuit beach sand.",
    "420", "Mango Passionfruit Sponge, Coconut Buttercream, Jelly Sea Water",
    "Mango Puree, Passionfruit, Coconut, Biscuit Crumb, Edible Gel.",
    ["Mango Passionfruit", "Coconut Pineapple"],
    ["3 lbs", "5 lbs"], "vacation"
  ),
  createProductDetails(
    "st_va2", "Mediterranean Coast", "st_va2", "custom-studio", 6400, ["/assets/vacation 2.jfif"],
    "Santorini blue & white tiled cake with olive branch accents and fresh lemons.",
    "Picturesque Mediterranean inspired cake with blue tile pattern icing and fresh candied lemons.",
    "Hand-stenciled Mediterranean tile pattern with candied Meyer lemon slices.",
    "430", "Lemon Olive Oil Sponge, Vanilla Cream, Candied Citrus",
    "Meyer Lemons, Extra Virgin Olive Oil, Flour, Cream, Sugar.",
    ["Lemon Olive Oil", "Citrus Vanilla"],
    ["3 lbs", "5 lbs"], "vacation"
  ),
  createProductDetails(
    "st_va3", "Sunset Desert Bloom", "st_va3", "custom-studio", 5600, ["/assets/vacation 3.jfif"],
    "Warm sunset gradient cake with sugar succulents, cactus piping, and terracotta tones.",
    "Boho desert theme cake featuring warm terracotta sunset ombré frosting and piping buttercream cacti.",
    "Hand-piped buttercream succulents and cacti dusted with cocoa powder soil.",
    "400", "Spiced Carrot Pecan Cake, Cream Cheese Frosting, Buttercream Cacti",
    "Carrots, Pecans, Cinnamon, Cream Cheese, Butter, Sugar.",
    ["Spiced Carrot Pecan", "Vanilla Bean"],
    ["3 lbs", "5 lbs"], "vacation"
  ),
  createProductDetails(
    "st_va4", "European Heritage Voyage", "st_va4", "custom-studio", 8500, ["/assets/vacation 4.jfif"],
    "Postcard style travel cake with vintage luggage tiers and stamp details.",
    "Sophisticated travel theme cake modeled after vintage leather luggage trunks with international travel stamps.",
    "Hand-embossed leather texture on brown fondant trunks with edible travel stamps.",
    "470", "Rich Chocolate Fudge, Espresso Ganache, Fondant Luggage Sculpting",
    "Dark Chocolate, Espresso, Fondant, Wafer Paper Stamps, Butter.",
    ["Chocolate Espresso", "Hazelnut Praline"],
    ["4 lbs", "6 lbs"], "vacation"
  ),

  // GAMER
  createProductDetails(
    "st_ga1", "Level Up Ultimate Console", "st_ga1", "custom-studio", 7500, ["/assets/game1.jfif"],
    "3D sculpted gaming controller cake with LED style glow accents and button details.",
    "Awesome custom gaming cake shaped like a modern controller with neon sugar buttons.",
    "Hand-sculpted controller cake body covered in smooth fondant with button details.",
    "450", "Chocolate Mud Sponge, Nutella Buttercream, Fondant Controller",
    "Cocoa, Nutella, Butter, Fondant, Sugar, Food Coloring.",
    ["Chocolate Nutella", "Cookies & Cream"],
    ["3.5 lbs", "5.5 lbs"], "gamer"
  ),
  createProductDetails(
    "st_ga2", "Cyberpunk Glitch Fantasy", "st_ga2", "custom-studio", 6800, ["/assets/game 2.jfif"],
    "Futuristic cyberpunk cake with neon pink/cyan drip, glitch pattern, and circuit lines.",
    "High-energy gaming cake styled in neon cyberpunk aesthetic with glowing circuit lines.",
    "Fluorescent food-safe neon color drip over charcoal black cocoa buttercream.",
    "440", "Black Velvet Sponge, Electric Raspberry Drip, Circuit Piping",
    "Black Cocoa, Raspberries, White Chocolate Drip, Sugar, Flour.",
    ["Black Velvet Raspberry", "Chocolate Fudge"],
    ["3 lbs", "5 lbs"], "gamer"
  ),
  createProductDetails(
    "st_ga3", "Retro Arcade Quest", "st_ga3", "custom-studio", 8200, ["/assets/game 3.jfif"],
    "Classic 8-bit arcade machine cake with pixel art characters and joystick.",
    "Nostalgic 8-bit arcade cabinet cake with pixel art sugar characters and joystick.",
    "Sculpted vertical arcade cabinet structure doweled for stability.",
    "480", "Double Chocolate Fudge, Vanilla Cream, Pixel Art Fondant",
    "Belgian Cacao, Vanilla, Fondant Tiles, Eggs, Butter.",
    ["Double Chocolate Fudge", "Vanilla Berry"],
    ["4 lbs", "6 lbs"], "gamer"
  ),
  createProductDetails(
    "st_ga4", "Virtual Reality Peak", "st_ga4", "custom-studio", 9500, ["/assets/game1.jfif"],
    "Sleek VR headset cake with futuristic matrix grid lines and glass visor look.",
    "Cutting edge virtual reality theme cake with glossy black visor finish and digital matrix grid.",
    "Glossy gelatin visor overlay with stenciled laser grid lines.",
    "460", "Chocolate Espresso Cake, Salted Caramel, Matrix Grid Icing",
    "Dark Chocolate, Espresso, Gelatin Visor, Caramel, Butter.",
    ["Chocolate Espresso", "Salted Caramel"],
    ["4 lbs", "6 lbs"], "gamer"
  ),

  // SEASONAL SPECIALS
  createProductDetails(
    "sea1", "Winter Solstice Mousse", "sea1", "seasonal", 3500, ["/assets/seasonal 1.jfif"],
    "Chestnut and dark chocolate mousse with spiced cranberry compote and snowflake sugar.",
    "Warming winter dessert combining roasted chestnut mousse with tart spiced cranberry reduction.",
    "Slow-cooked roasted chestnut puree folded into dark chocolate mousse.",
    "360", "Roasted Chestnut Mousse, Spiced Cranberry Core, Dark Cocoa Crust",
    "Chestnuts, Dark Chocolate, Cranberries, Cinnamon, Cream, Eggs.",
    ["Chestnut Chocolate", "Spiced Berry"],
    ["Serves 4-6", "Serves 8-10"]
  ),
  createProductDetails(
    "sea2", "Spring Bloom Tart", "sea2", "seasonal", 2800, ["/assets/seasonal 2.jfif"],
    "Fresh rhubarb and pistachio tart in an almond crust with edible viola flowers.",
    "Vibrant spring tart featuring poached ruby rhubarb ribbons and pistachio frangipane.",
    "Rhubarb poached in vanilla syrup and arranged in rose ribbon geometry.",
    "310", "Almond Sablé Shell, Pistachio Frangipane, Poached Rhubarb Ribbons",
    "Rhubarb, Pistachios, Almond Flour, Butter, Sugar, Violas.",
    ["Pistachio Rhubarb", "Strawberry Almond"],
    ["Single Tart (8 inch)", "Large Tart (10 inch)"]
  ),
  createProductDetails(
    "sea3", "Autumn Spice Delight", "sea3", "seasonal", 3200, ["/assets/seasonal 3.jfif"],
    "Spiced pumpkin pecan cake with maple brown butter cream cheese frosting.",
    "Cozy autumn centerpiece cake made with real pumpkin puree, toasted pecans, and warm spices.",
    "Fresh pumpkin roasted with nutmeg and cinnamon, layered with brown butter frosting.",
    "420", "Roasted Pumpkin Sponge, Toasted Pecans, Maple Brown Butter Frosting",
    "Pumpkin Puree, Pecans, Maple Syrup, Butter, Cinnamon, Nutmeg.",
    ["Pumpkin Maple Pecan", "Apple Cinnamon"],
    ["2 lbs", "4 lbs"]
  ),
  createProductDetails(
    "sea4", "Summer Zen Parfait", "sea4", "seasonal", 2900, ["/assets/seasonal 4.jfif"],
    "Refreshing yuzu and matcha green tea layered parfait cake with coconut jelly.",
    "Light refreshing summer dessert combining Japanese Uji matcha sponge, tangy yuzu mousse, and coconut water jelly.",
    "Stone-ground Uji matcha whisked into light sponge, topped with yuzu citrus gel.",
    "290", "Uji Matcha Sponge, Yuzu Mousse, Coconut Water Jelly Layer",
    "Uji Matcha, Yuzu Juice, Coconut Water, Gelatin, Cream, Sugar.",
    ["Matcha Yuzu", "Matcha Coconut"],
    ["2 lbs", "4 lbs"]
  ),

  // DESSERT BOXES
  createProductDetails(
    "db1", "The Grand Celebration Box", "db1", "dessert-boxes", 4500, ["/assets/desesrt 1.jfif"],
    "Luxury curation of macarons, petit fours, chocolate truffles, and mini tartlets.",
    "An opulent tasting box designed for luxury gifting and high-end tea parties.",
    "Each mini piece individually crafted by our pastry chef team.",
    "350", "Assorted French Macarons, Mini Tarts, Belgian Truffles, Petit Fours",
    "Belgian Chocolate, Almond Powder, Butter, Berries, Cream, Eggs.",
    ["Assorted Chef Selection"],
    ["Boutique Box (12 pcs)", "Grand Box (24 pcs)"]
  ),
  createProductDetails(
    "db2", "Petit Fours Selection", "db2", "dessert-boxes", 3800, ["/assets/desert 2.jfif"],
    "Twelve delicate bite-sized layered sponge cakes glazed in pastel fondant.",
    "Classic French petit fours featuring almond sponge soaked in liqueur, raspberry jam, and fondant glaze.",
    "Layered cake cut into exact 1-inch cubes and dip-glazed in tempered fondant.",
    "220", "Almond Marzipan Sponge, Raspberry Preserve, Fondant Dipping",
    "Almond Paste, Raspberry Jam, Fondant, Butter, Eggs, Vanilla.",
    ["Classic Fondant Selection"],
    ["Box of 12", "Box of 24"]
  ),
  createProductDetails(
    "db3", "Macaron Dream Box", "db3", "dessert-boxes", 4200, ["/assets/desert 3.jfif"],
    "Fifteen Parisian macarons in rose, pistachio, salted caramel, and chocolate.",
    "Authentic Parisian macaron box with crisp almond shells and velvety ganache centers.",
    "Aged egg whites whipped into French meringue, baked with zero feet crackle.",
    "180", "French Almond Shells, Chocolate & Pistachio Ganache Fillings",
    "Almond Flour, Egg Whites, Sugar, Valrhona Chocolate, Pistachio Paste.",
    ["Classic Parisian Mix", "Berry & Floral Mix"],
    ["Box of 12", "Box of 18"]
  ),
  createProductDetails(
    "db4", "Artisan Chocolate Flight", "db4", "dessert-boxes", 5500, ["/assets/desert 4.jfif"],
    "Eighteen handcrafted single-origin dark chocolate bonbons with exotic fillings.",
    "A chocolate lover's journey featuring single-origin chocolates from Ecuador, Madagascar, and Ghana.",
    "Hand-painted polycarbonate molds filled with single-origin ganache.",
    "160", "Single-Origin Dark Chocolate Shells, Passionfruit & Caramel Ganache",
    "Valrhona Cacao, Passionfruit Puree, Salted Caramel, Heavy Cream.",
    ["Exotic Origin Flight"],
    ["Gift Box of 16 Bonbons", "Royal Box of 32 Bonbons"]
  ),

  // LUXURY CELEBRATION
  createProductDetails(
    "lux1", "Diamond Jubilee Tier", "lux1", "luxury", 25000, ["/assets/luxury 1.jfif"],
    "Four-tiered wedding masterpiece with edible sugar crystal geode and gold leafing.",
    "Our crowning achievement for royal weddings and milestone celebrations. Features a shimmering quartz geode cavity carved into four cake tiers.",
    "Carved cake cavity lined with hand-grown rock sugar crystals, illuminated with metallic leafing.",
    "520", "4-Tiered Gourmet Sponges, Edible Rock Quartz Geode, 24K Gold",
    "Belgian Chocolate, Sugar Crystals, 24K Gold Leaf, Organic Flour, Eggs, Butter.",
    ["Royal Chocolate & Velvet Combo"],
    ["15 lbs (4 Tiers)", "25 lbs (5 Tiers)"]
  ),
  createProductDetails(
    "lux2", "Golden Gala Masterpiece", "lux2", "luxury", 18000, ["/assets/luxury 2.jfif"],
    "Three-tiered gold leaf metallic cake with handcrafted white sugar cascading roses.",
    "A breathtaking luxury wedding tier fully gilded in 24k gold leaf with cascading white roses.",
    "Hand-gilded tier by tier using over 100 sheets of 24k edible gold leaf.",
    "490", "3-Tiered Madagascar Vanilla & Salted Caramel Cake, 24K Gold Gilding",
    "24K Gold Leaf, Madagascar Vanilla, Salted Caramel, Sugar Roses, Butter.",
    ["Vanilla Salted Caramel", "Chocolate Hazelnut"],
    ["10 lbs (3 Tiers)", "16 lbs (4 Tiers)"]
  ),
  createProductDetails(
    "lux3", "Imperial Silk Celebration", "lux3", "luxury", 22000, ["/assets/luxury 3.jfif"],
    "Three-tiered silk fabric effect fondant cake with pearl garlands and orchid bloom.",
    "Sculpted fondant styled like draped royal silk fabric, accented with pearl ropes and sugar orchids.",
    "Fondant draped and pleated by hand to replicate silk satin fabric folds.",
    "480", "3-Tiered Red Velvet & White Chocolate Ganache, Draped Fondant Silk",
    "Red Velvet, Cream Cheese, Fondant, Sugar Pearls, White Chocolate.",
    ["Red Velvet & White Chocolate"],
    ["12 lbs (3 Tiers)", "18 lbs (4 Tiers)"]
  ),
  createProductDetails(
    "lux4", "Royal Sovereign Splendor", "lux4", "luxury", 30000, ["/assets/luxury 4.jfif"],
    "Five-tiered grand wedding cake with intricate hand-piped filigree and crystal chandelier base.",
    "The ultimate luxury statement. Five magnificent tiers resting on a crystal chandelier base.",
    "Engineered internal steel support tower wrapped in five grand tiers with over 40 hours of royal icing filigree.",
    "540", "5-Tiered Masterpiece, Chandelier Pedestal Base, Hand-Piped Royal Filigree",
    "Belgian Cacao, Madagascar Vanilla, Royal Icing, Edible Crystals, Flour.",
    ["Royal Signature Selection (Multi-Flavor Tiers)"],
    ["20 lbs (5 Tiers)", "30 lbs (5 Tiers Grand)"]
  )
];
