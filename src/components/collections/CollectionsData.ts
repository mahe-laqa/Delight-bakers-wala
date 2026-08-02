export interface SubCategory {
  id: string;
  name: string;
  description: string;
  images: string[];
}

export interface MainCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  subCategories?: SubCategory[];
  isStudio?: boolean;
}

export const COLLECTIONS_DATA: MainCategory[] = [
  {
    id: "signature-pastries",
    name: "Signature Pastries",
    tagline: "Artisanal Mastery in Every Layer",
    description: "Experience the pinnacle of French-inspired pastry work. From glossy chocolate eclairs to delicate fruit tarts, each piece is a handcrafted masterpiece.",
    heroImage: "assets/pastries_bright.png",
    galleryImages: [
      "https://images.unsplash.com/photo-1616692812234-8b631d8c9735?q=80&w=1974&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1565451538215-6b8b3be6803c?q=80&w=1974&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=1932&auto=format&fit=crop",
      "luxury_pastry_set_1_chocolate_mousse_1778245762385.png",
      "luxury_pastry_set_2_fruit_tart_1778245776726.png",
      "luxury_pastry_set_3_caramel_layered_1778245794991.png"
    ]
  },
  {
    id: "arabian-sweets",
    name: "Arabian Sweets",
    tagline: "A Royal Legacy of Sweetness",
    description: "Indulge in the golden heritage of the Middle East. Our Arabian collection features warm Kunafa, syrupy Basbousa, and royal sweet platters.",
    heroImage: "assets/arabian_sweets_bright.png",
    galleryImages: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616031036656-7878347f75f7?q=80&w=2071&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1936&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562233237-10d744990fb6?q=80&w=1974&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1614088685112-0a78ed51d9d3?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1589118949245-7d40cb93a152?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=2074&auto=format&fit=crop"
    ]
  },
  {
    id: "floral-cakes",
    name: "Floral Cakes",
    tagline: "Blooming Elegance for Every Moment",
    description: "Soft, feminine, and utterly breathtaking. Our floral cakes feature handcrafted buttercream blooms and delicate pastel aesthetics.",
    heroImage: "assets/hero_floral_final.png",
    galleryImages: [
      "assets/hero_floral_final.png",
      "assets/hero_floral_v2.png",
      "https://images.unsplash.com/photo-1535254973040-607b474cb80d?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1562233237-10d744990fb6?q=80&w=1974&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1936&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=2070&auto=format&fit=crop",
      "assets/hero_floral.png"
    ]
  },
  {
    id: "custom-studio",
    name: "Customized Cakes Studio",
    tagline: "Your Vision, Our Artisanal Canvas",
    description: "The ultimate destination for bespoke celebrations. From architectural engineering cakes to whimsical galaxy explorations.",
    heroImage: "assets/studio_new.png",
    isStudio: true,
    galleryImages: ["assets/studio_new.png"],
    subCategories: [
      { 
        id: "anniversary", 
        name: "Anniversary Cakes", 
        description: "Elegant romance captured in minimalist single-tier and medium-height designs with soft pearlescent finishes.", 
        images: ["anniversary_luxury_romance_cake_1778245557966.png", "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=2070&auto=format&fit=crop"] 
      },
      { 
        id: "birthday", 
        name: "Birthday Cakes", 
        description: "Artistic single-tier celebration pieces with modern calligraphy and sophisticated, vibrant palettes.", 
        images: ["birthday_vibrant_atelier_cake_1778245575357.png", "https://images.unsplash.com/photo-1562233237-10d744990fb6?q=80&w=1974&auto=format&fit=crop"] 
      },
      { 
        id: "astronaut", 
        name: "Astronaut Theme", 
        description: "Interstellar single-tier galaxy designs with planetary art and handcrafted astronaut motifs.", 
        images: ["astronaut_galaxy_space_cake_1778245590403.png", "assets/aqua.png"] 
      },
      { 
        id: "corporate", 
        name: "Corporate Professional", 
        description: "Sleek, minimalist single-tier designs with sharp edges perfect for professional milestones.", 
        images: ["corporate_minimalist_cake_1778244785401.png", "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=1936&auto=format&fit=crop"] 
      },
      { 
        id: "marine", 
        name: "Marine Theme", 
        description: "Soft, immersive ocean art in a premium teal and seafoam palette. Focused on elegant flat and medium designs.", 
        images: ["marine_atelier_cake_luxury_1778245156759.png", "marine_theme_cake_1778244771117.png"] 
      },
      { 
        id: "vacation", 
        name: "Vacation Theme", 
        description: "Tropical summer luxury in artistic single-tier and medium-height resort-inspired creations.", 
        images: ["vacation_resort_cake_luxury_1778245170578.png", "tropical_summer_travel_cake_1778245189303.png"] 
      },
      { 
        id: "floral-luxury", 
        name: "Floral Luxury", 
        description: "Bespoke elegance featuring handcrafted sugar blooms and blooming romantic single-tier details.", 
        images: ["assets/hero_floral_v2.png", "https://images.unsplash.com/photo-1535254973040-607b474cb80d?q=80&w=2070&auto=format&fit=crop"] 
      },
      { 
        id: "kids", 
        name: "Kids Cartoon Theme", 
        description: "Whimsical, joyful, yet sophisticated single-tier designs for the most precious celebrations.", 
        images: ["kids_luxury_cake_1778244824287.png", "https://images.unsplash.com/photo-1562233237-10d744990fb6?q=80&w=1974&auto=format&fit=crop"] 
      },
      { 
        id: "gaming", 
        name: "Gaming Theme", 
        description: "Sleek, minimalist single-tier neon-inspired designs with a sophisticated charcoal palette.", 
        images: ["gaming_theme_luxury_cake_1778245604209.png", "assets/green.png"] 
      },
      { 
        id: "cinematic", 
        name: "Cinematic & Fantasy", 
        description: "Grand single-tier masterpieces inspired by epic movie magic and architectural textures.", 
        images: ["cinematic_fantasy_masterpiece_cake_1778245620725.png", "assets/cccc.png"] 
      }
    ]
  },
  {
    id: "luxury-celebration",
    name: "Luxury Celebration Cakes",
    tagline: "Grandeur for Grand Moments",
    description: "Statuesque cakes that command attention. Perfect for large-scale royal events and milestones.",
    heroImage: "assets/signature_cakes_new.png",
    galleryImages: ["assets/signature_cakes_new.png", "assets/signature_cakes_bright.png", "assets/my resize final.png"]
  },
  {
    id: "dessert-boxes",
    name: "Dessert Boxes",
    tagline: "Curated Gift Collections",
    description: "Premium assorted boxes featuring macarons, brownies, and mini treats. The perfect gift for any occasion.",
    heroImage: "assets/dessert_boxes.png",
    galleryImages: ["assets/dessert_boxes.png", "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1964&auto=format&fit=crop"]
  },
  {
    id: "cheesecakes",
    name: "Cheesecakes",
    tagline: "Velvety Perfection",
    description: "Rich, creamy, and decadent cheesecakes with artisan toppings and buttery crusts.",
    heroImage: "assets/dessert_boxes.png",
    galleryImages: ["assets/dessert_boxes.png"]
  },
  {
    id: "seasonal",
    name: "Seasonal Specials",
    tagline: "Limited Festive Treasures",
    description: "Seasonal delights for Eid, Ramadan, and festive celebrations. Crafted with tradition and luxury.",
    heroImage: "assets/seasonal_specials.png",
    galleryImages: ["assets/seasonal_specials.png"]
  }
];
