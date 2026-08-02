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

export const INITIAL_PRODUCTS: Product[] = [
  // --- MAIN CATEGORIES (4-Product Sets) ---

  // SIGNATURE PASTRIES
  { id: "p1", name: "Noir Absolute Mousse Sphere", slug: "p1", category_id: "signature", price: 850, images: ["/assets/pastery 1.png"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p2", name: "Velvet Crimson Eclair", slug: "p2", category_id: "signature", price: 750, images: ["/assets/pastery 2.png"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p3", name: "Golden Citron Tartlet", slug: "p3", category_id: "signature", price: 650, images: ["/assets/pastery 3.png"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "p4", name: "Artisan Pistachio Croissant", slug: "p4", category_id: "signature", price: 950, images: ["/assets/pastery 4.jpg"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // ARABIAN SWEETS (8 Products)
  { id: "as1", name: "Royal Pistachio Baklava", slug: "as1", category_id: "arabian", price: 1850, images: ["/assets/arabian_sweets.png"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "as2", name: "Umm Ali Masterpiece", slug: "as2", category_id: "arabian", price: 1450, images: ["/assets/arabic 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "as3", name: "Cheese Kunafa Gold", slug: "as3", category_id: "arabian", price: 1600, images: ["/assets/arabic 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "as4", name: "Almond Basbousa Diamonds", slug: "as4", category_id: "arabian", price: 1200, images: ["/assets/arabian_sweets_bright.png"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "as5", name: "Maamoul Selection", slug: "as5", category_id: "arabian", price: 1550, images: ["/assets/arabian_sweets.png"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "as6", name: "Saffron Luqaimat", slug: "as6", category_id: "arabian", price: 950, images: ["/assets/arabic 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "as7", name: "Halawet Al Jibn", slug: "as7", category_id: "arabian", price: 1750, images: ["/assets/arabic 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "as8", name: "Pistachio Rolls", slug: "as8", category_id: "arabian", price: 2100, images: ["/assets/arabian_sweets_bright.png"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // CHEESECAKES
  { id: "c1", name: "Velvet Silk NY Classic", slug: "c1", category_id: "cheesecakes", price: 3200, images: ["/assets/cheese 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "c2", name: "Wild Forest Berry", slug: "c2", category_id: "cheesecakes", price: 3500, images: ["/assets/cheese 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "c3", name: "Lotus Speculoos Dream", slug: "c3", category_id: "cheesecakes", price: 3800, images: ["/assets/cheese 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "c4", name: "Salted Caramel Swirl", slug: "c4", category_id: "cheesecakes", price: 3600, images: ["/assets/cheese 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // FLORAL CAKES
  { id: "f1", name: "Rose Petal Velvet", slug: "f1", category_id: "floral", price: 4500, images: ["/assets/floral 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "f2", name: "Lavender Honey Bloom", slug: "f2", category_id: "floral", price: 4200, images: ["/assets/floral 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "f3", name: "Golden Peony Master", slug: "f3", category_id: "floral", price: 6500, images: ["/assets/floral 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "f4", name: "Wildflower Meadow", slug: "f4", category_id: "floral", price: 4800, images: ["/assets/floral 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // --- CUSTOM STUDIO (Fully Populated 4-Product Sets) ---

  // ALL TYPES
  { id: "st_all1", name: "Ethereal Cloud Sculpt", slug: "st_all1", category_id: "custom-studio", subcategory_id: "all-types", price: 8500, images: ["/assets/all 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_all2", name: "Modernist Geometric", slug: "st_all2", category_id: "custom-studio", subcategory_id: "all-types", price: 9200, images: ["/assets/all 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_all3", name: "Watercolor Canvas", slug: "st_all3", category_id: "custom-studio", subcategory_id: "all-types", price: 7800, images: ["/assets/all 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_all4", name: "Artisan Monolith", slug: "st_all4", category_id: "custom-studio", subcategory_id: "all-types", price: 12000, images: ["/assets/all 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // ANNIVERSARY
  { id: "st_an1", name: "Infinity Rose Anniversary", slug: "st_an1", category_id: "custom-studio", subcategory_id: "anniversary", price: 7500, images: ["/assets/anniversary 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_an2", name: "Silver Moonlight Tier", slug: "st_an2", category_id: "custom-studio", subcategory_id: "anniversary", price: 15000, images: ["/assets/anniversary 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_an3", name: "Golden Heart Embrace", slug: "st_an3", category_id: "custom-studio", subcategory_id: "anniversary", price: 6800, images: ["/assets/anniversary 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_an4", name: "Vintage Romance Lace", slug: "st_an4", category_id: "custom-studio", subcategory_id: "anniversary", price: 12000, images: ["/assets/anniversary 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // BIRTHDAY
  { id: "st_bd1", name: "Stardust Birthday Gala", slug: "st_bd1", category_id: "custom-studio", subcategory_id: "birthday", price: 5500, images: ["/assets/birthday 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_bd2", name: "Pastel Dreamland", slug: "st_bd2", category_id: "custom-studio", subcategory_id: "birthday", price: 4800, images: ["/assets/birthday 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_bd3", name: "Golden Confetti Joy", slug: "st_bd3", category_id: "custom-studio", subcategory_id: "birthday", price: 6200, images: ["/assets/birthday 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_bd4", name: "Royal Velvet Sovereign", slug: "st_bd4", category_id: "custom-studio", subcategory_id: "birthday", price: 5800, images: ["/assets/birthday 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // CORPORATE
  { id: "st_co1", name: "Executive Noir Suite", slug: "st_co1", category_id: "custom-studio", subcategory_id: "corporate", price: 9500, images: ["/assets/corporate 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_co2", name: "Boardroom Professional", slug: "st_co2", category_id: "custom-studio", subcategory_id: "corporate", price: 8200, images: ["/assets/corporate 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_co3", name: "Milestone Achievement", slug: "st_co3", category_id: "custom-studio", subcategory_id: "corporate", price: 11000, images: ["/assets/corporate 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_co4", name: "Visionary Founder", slug: "st_co4", category_id: "custom-studio", subcategory_id: "corporate", price: 15000, images: ["/assets/corporate  4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // MERMAID
  { id: "st_me1", name: "Azure Marine Fantasy", slug: "st_me1", category_id: "custom-studio", subcategory_id: "mermaid", price: 6500, images: ["/assets/marine 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_me2", name: "Pearl of the Deep", slug: "st_me2", category_id: "custom-studio", subcategory_id: "mermaid", price: 5800, images: ["/assets/marine 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_me3", name: "Enchanted Coral Reef", slug: "st_me3", category_id: "custom-studio", subcategory_id: "mermaid", price: 7200, images: ["/assets/marine 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_me4", name: "Siren Song Moonlight", slug: "st_me4", category_id: "custom-studio", subcategory_id: "mermaid", price: 6900, images: ["/assets/marine 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // ASTRONAUT
  { id: "st_as1", name: "Cosmic Voyager Odyssey", slug: "st_as1", category_id: "custom-studio", subcategory_id: "astronaut", price: 7500, images: ["/assets/astraunaut 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_as2", name: "Galactic Starwalker", slug: "st_as2", category_id: "custom-studio", subcategory_id: "astronaut", price: 6800, images: ["/assets/astraunaut 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_as3", name: "Solar System Odyssey", slug: "st_as3", category_id: "custom-studio", subcategory_id: "astronaut", price: 8200, images: ["/assets/astraunaut 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_as4", name: "Midnight Nebula Dream", slug: "st_as4", category_id: "custom-studio", subcategory_id: "astronaut", price: 7900, images: ["/assets/astraunaut 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // KIDS
  { id: "st_ki1", name: "Safari Adventure Jungle", slug: "st_ki1", category_id: "custom-studio", subcategory_id: "kids", price: 5200, images: ["/assets/kids 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_ki2", name: "Magic Castle Fairytale", slug: "st_ki2", category_id: "custom-studio", subcategory_id: "kids", price: 6500, images: ["/assets/kids 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_ki3", name: "Little Captain Voyage", slug: "st_ki3", category_id: "custom-studio", subcategory_id: "kids", price: 4800, images: ["/assets/kids 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_ki4", name: "Dino-Land Volcano Blast", slug: "st_ki4", category_id: "custom-studio", subcategory_id: "kids", price: 5900, images: ["/assets/kids 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // VACATION
  { id: "st_va1", name: "Tropical Island Escape", slug: "st_va1", category_id: "custom-studio", subcategory_id: "vacation", price: 5900, images: ["/assets/vacation 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_va2", name: "Mediterranean Coast", slug: "st_va2", category_id: "custom-studio", subcategory_id: "vacation", price: 6400, images: ["/assets/vacation 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_va3", name: "Sunset Desert Bloom", slug: "st_va3", category_id: "custom-studio", subcategory_id: "vacation", price: 5600, images: ["/assets/vacation 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_va4", name: "European Heritage Voyage", slug: "st_va4", category_id: "custom-studio", subcategory_id: "vacation", price: 8500, images: ["/assets/vacation 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // GAMER
  { id: "st_ga1", name: "Level Up Ultimate Console", slug: "st_ga1", category_id: "custom-studio", subcategory_id: "gamer", price: 7500, images: ["/assets/game1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_ga2", name: "Cyberpunk Glitch Fantasy", slug: "st_ga2", category_id: "custom-studio", subcategory_id: "gamer", price: 6800, images: ["/assets/game 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_ga3", name: "Retro Arcade Quest", slug: "st_ga3", category_id: "custom-studio", subcategory_id: "gamer", price: 8200, images: ["/assets/game 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "st_ga4", name: "Virtual Reality Peak", slug: "st_ga4", category_id: "custom-studio", subcategory_id: "gamer", price: 9500, images: ["/assets/game1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // SEASONAL SPECIALS
  { id: "sea1", name: "Winter Solstice Mousse", slug: "sea1", category_id: "seasonal", price: 3500, images: ["/assets/seasonal 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "sea2", name: "Spring Bloom Tart", slug: "sea2", category_id: "seasonal", price: 2800, images: ["/assets/seasonal 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "sea3", name: "Autumn Spice Delight", slug: "sea3", category_id: "seasonal", price: 3200, images: ["/assets/seasonal 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "sea4", name: "Summer Zen Parfait", slug: "sea4", category_id: "seasonal", price: 2900, images: ["/assets/seasonal 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // DESSERT BOXES
  { id: "db1", name: "The Grand Celebration Box", slug: "db1", category_id: "dessert-boxes", price: 4500, images: ["/assets/desesrt 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "db2", name: "Petit Fours Selection", slug: "db2", category_id: "dessert-boxes", price: 3800, images: ["/assets/desert 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "db3", name: "Macaron Dream Box", slug: "db3", category_id: "dessert-boxes", price: 4200, images: ["/assets/desert 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "db4", name: "Artisan Chocolate Flight", slug: "db4", category_id: "dessert-boxes", price: 5500, images: ["/assets/desert 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },

  // LUXURY CELEBRATION
  { id: "lux1", name: "Diamond Jubilee Tier", slug: "lux1", category_id: "luxury", price: 25000, images: ["/assets/luxury 1.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "lux2", name: "Golden Gala Masterpiece", slug: "lux2", category_id: "luxury", price: 18000, images: ["/assets/luxury 2.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "lux3", name: "Imperial Silk Celebration", slug: "lux3", category_id: "luxury", price: 22000, images: ["/assets/luxury 3.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "lux4", name: "Royal Sovereign Splendor", slug: "lux4", category_id: "luxury", price: 30000, images: ["/assets/luxury 4.jfif"], created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
];
