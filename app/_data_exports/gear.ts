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
  // Optional own photo in /public/gear (e.g. "/gear/creatine.jpg"). Without one, Amazon's image link is used.
  image?: string;
};

export const gearCategories: GearCategory[] = ["Supplements", "Gym gear", "Gym wear"];

export const gear: GearItem[] = [
  { name: "Metalife Creatine Monohydrate", note: "1 kg, unflavoured, 200 servings", category: "Supplements", asin: "B0F5B39YZQ", owned: true },
  { name: "Jacked Factory Micronized Creatine", note: "425 g, unflavoured", category: "Supplements", asin: "B08DH161T6", owned: true },
  { name: "Optimum Nutrition Gold Standard Whey", note: "2.27 kg, Double Rich Chocolate", category: "Supplements", asin: "B08DKZY5F2", owned: true },
  { name: "Revolution Nutrition High Whey Isolate", note: "2.7 kg, Vanilla Cake", category: "Supplements", asin: "B08NC554X7", owned: true },
  { name: "PVL Whey Pro+", note: "840 g, Milk Chocolate", category: "Supplements", asin: "B0CL5JSMCW", owned: true },
  { name: "Dymatize ISO100 Whey Isolate", note: "5 lb, Fudge Brownie", category: "Supplements", asin: "B00ITXWNUK", owned: false },

  { name: "PACETAP Jump Rope", note: "Adjustable steel speed rope", category: "Gym gear", asin: "B086BHW99W", owned: true },
  { name: "DMoose Dip Belt", note: "For weighted dips and pull-ups", category: "Gym gear", asin: "B01N5PB7CZ", owned: true },
  { name: "Vulken Tricep Rope", note: "Two lengths in one cable rope", category: "Gym gear", asin: "B08YRL3KH1", owned: true },
  { name: "FITGIRL Ankle Strap", note: "Padded cable strap for kickbacks", category: "Gym gear", asin: "B07F3CXLW6", owned: true },
  { name: "ATERCEL Workout Gloves", note: "Breathable lifting gloves", category: "Gym gear", asin: "B07KQP1X5T", owned: true },
  { name: "VELOMIX Shaker Bottles", note: "28 oz, 2-pack with whisks", category: "Gym gear", asin: "B0DJ9HWQKQ", owned: true },
  { name: "adidas Defender 5 Duffel", note: "Medium gym bag", category: "Gym gear", asin: "B0CYTY31MQ", owned: true },
  { name: "Ninja BL660C Blender", note: "For protein shakes and smoothies", category: "Gym gear", asin: "B0741VXTPW", owned: true },
  { name: "Gymreapers Lifting Straps", note: "Padded cotton straps for pulls", category: "Gym gear", asin: "B07BB3Q959", owned: false },
  { name: "Black Mountain Loop Bands", note: "Set of 3 resistance bands", category: "Gym gear", asin: "B00CS7DFUK", owned: false },
  { name: "Penn Championship Tennis Balls", note: "2 cans, 6 balls", category: "Gym gear", asin: "B08LYBVK7H", owned: false },

  { name: "Holure Cotton Tank Tops", note: "3-pack, sleeveless gym tanks", category: "Gym wear", asin: "B0H26B4639", owned: true },
  { name: "Boyzn Dry Fit Shirts", note: "3-pack, moisture-wicking tees", category: "Gym wear", asin: "B097DBDQK3", owned: true },
  { name: "NY Threads Gym Shorts", note: "2-pack, quick dry with pockets", category: "Gym wear", asin: "B0CSNTYBY1", owned: true },
];

export const amazonLink = (asin: string) => `https://www.amazon.ca/dp/${asin}?tag=${AMAZON_TAG}`;

// Amazon Associates image link: Amazon serves the product photo itself, which its rules require.
export const amazonImage = (asin: string) =>
  `https://ws-na.amazon-adsystem.com/widgets/q?_encoding=UTF8&ASIN=${asin}&Format=_SL250_&ID=AsinImage&MarketPlace=CA&ServiceVersion=20070822&WS=1&tag=${AMAZON_TAG}&language=en_CA`;
