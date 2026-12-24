// Amazon.ca Associates store ID. Every gear link carries it so purchases are credited.
export const AMAZON_TAG = "tifelogs-20";

export const AMAZON_DISCLOSURE = "As an Amazon Associate I earn from qualifying purchases.";

export type GearCategory = "Supplements" | "Gym gear" | "Gym wear";

export type GearItem = {
  name: string;
  note: string;
  category: GearCategory;
  asin: string;
  // true for gear I've bought and use; false for picks I recommend but haven't owned.
  owned: boolean;
  // Unsplash photo ID showing this type of gear (not the exact product), and what the picture shows.
  photo: string;
  alt: string;
  // Optional own photo in /public/gear (e.g. "/gear/creatine.jpg"). Replaces the stock photo; update alt to match.
  image?: string;
};

export const gearCategories: GearCategory[] = ["Supplements", "Gym gear", "Gym wear"];

export const gear: GearItem[] = [
  { name: "Metalife Creatine Monohydrate", note: "1 kg, unflavoured, 200 servings", category: "Supplements", asin: "B0F5B39YZQ", owned: true, photo: "1693996045463-6ea86d10a2e7", alt: "White creatine powder with a small scoop on a black surface" },
  { name: "Jacked Factory Micronized Creatine", note: "425 g, unflavoured", category: "Supplements", asin: "B08DH161T6", owned: true, photo: "1709976142410-9aae3b10e8bc", alt: "Heaped scoop of white creatine powder" },
  { name: "Optimum Nutrition Gold Standard Whey", note: "2.27 kg, Double Rich Chocolate", category: "Supplements", asin: "B08DKZY5F2", owned: true, photo: "1693996046865-19217d179161", alt: "Chocolate protein powder spilling from a black scoop" },
  { name: "Revolution Nutrition High Whey Isolate", note: "2.7 kg, Vanilla Cake", category: "Supplements", asin: "B08NC554X7", owned: true, photo: "1704650311140-aba27da8623d", alt: "Vanilla protein powder with a cream scoop" },
  { name: "PVL Whey Pro+", note: "840 g, Milk Chocolate", category: "Supplements", asin: "B0CL5JSMCW", owned: true, photo: "1774935989989-922da81ad1bc", alt: "Pile of milk chocolate protein powder beside a scoop" },
  { name: "Dymatize ISO100 Whey Isolate", note: "5 lb, Fudge Brownie", category: "Supplements", asin: "B00ITXWNUK", owned: false, photo: "1704650311481-a3cd10c5b3fb", alt: "Dark brownie-coloured protein powder in a black scoop" },

  { name: "PACETAP Jump Rope", note: "Adjustable steel speed rope", category: "Gym gear", asin: "B086BHW99W", owned: true, photo: "1520334298038-4182dac472e8", alt: "Hand holding a coiled steel speed rope with black and white handles" },
  { name: "DMoose Dip Belt", note: "For weighted dips and pull-ups", category: "Gym gear", asin: "B01N5PB7CZ", owned: true, photo: "1591940742878-13aba4b7a34e", alt: "Lifter holding a gym strap with a metal carabiner" },
  { name: "Vulken Tricep Rope", note: "Two lengths in one cable rope", category: "Gym gear", asin: "B08YRL3KH1", owned: true, photo: "1691169667905-038600424849", alt: "Black and red tricep rope hanging from a cable machine" },
  { name: "FITGIRL Ankle Strap", note: "Padded cable strap for kickbacks", category: "Gym gear", asin: "B07F3CXLW6", owned: true, photo: "1790094181064-9782262bab25", alt: "Cable machine weight stack and chain" },
  { name: "ATERCEL Workout Gloves", note: "Breathable lifting gloves", category: "Gym gear", asin: "B07KQP1X5T", owned: true, photo: "1574269909183-f862ca9ae22d", alt: "Hand wearing a black fingerless workout glove" },
  { name: "VELOMIX Shaker Bottles", note: "28 oz, 2-pack with whisks", category: "Gym gear", asin: "B0DJ9HWQKQ", owned: true, photo: "1701428178884-bc82b7037f6f", alt: "Man holding a shaker bottle with a pink protein shake" },
  { name: "adidas Defender 5 Duffel", note: "Medium gym bag", category: "Gym gear", asin: "B0CYTY31MQ", owned: true, photo: "1631844321851-a1a5a7594a92", alt: "Black duffel bag sitting on an armchair" },
  { name: "Ninja BL660C Blender", note: "For protein shakes and smoothies", category: "Gym gear", asin: "B0741VXTPW", owned: true, photo: "1585237672814-8f85a8118bf6", alt: "Blender jug filled with greens and fruit" },
  { name: "Gymreapers Lifting Straps", note: "Padded cotton straps for pulls", category: "Gym gear", asin: "B07BB3Q959", owned: false, photo: "1517964706594-8bf49837d8dc", alt: "Lifter gripping a loaded barbell for a deadlift" },
  { name: "Black Mountain Loop Bands", note: "Set of 3 resistance bands", category: "Gym gear", asin: "B00CS7DFUK", owned: false, photo: "1685633225160-c98468c4b6f6", alt: "Colourful loop resistance bands hanging on a gym wall" },
  { name: "Penn Championship Tennis Balls", note: "2 cans, 6 balls", category: "Gym gear", asin: "B08LYBVK7H", owned: false, photo: "1510697963685-53101e615777", alt: "Yellow tennis ball on a dark court" },

  { name: "Holure Cotton Tank Tops", note: "3-pack, sleeveless gym tanks", category: "Gym wear", asin: "B0H26B4639", owned: true, photo: "1597347316205-36f6c451902a", alt: "Man in a grey tank top doing pull-ups, seen from behind" },
  { name: "Boyzn Dry Fit Shirts", note: "3-pack, moisture-wicking tees", category: "Gym wear", asin: "B097DBDQK3", owned: true, photo: "1759572095317-3a96f9a98e2b", alt: "Two folded t-shirts, one black and one light green" },
  { name: "NY Threads Gym Shorts", note: "2-pack, quick dry with pockets", category: "Gym wear", asin: "B0CSNTYBY1", owned: true, photo: "1695918428487-7934244c19ac", alt: "Runner in grey athletic shorts" },
];

export const amazonLink = (asin: string) => `https://www.amazon.ca/dp/${asin}?tag=${AMAZON_TAG}`;

export const GEAR_PHOTO_NOTE = "Photos show the type of gear, not the exact product. See Amazon for product photos.";

// Free stock photos (Unsplash License), served from Unsplash's own image CDN.
export const gearPhoto = (item: GearItem) =>
  item.image ?? `https://images.unsplash.com/photo-${item.photo}?auto=format&fit=crop&w=600&h=600&q=75`;
