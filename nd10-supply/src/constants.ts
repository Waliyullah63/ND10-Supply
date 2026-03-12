export interface Product {
  id: string;
  name: string;
  category: string;
  brand: string;
  sku: string;
  description: string;
  image: string;
  specSheetUrl: string;
  price?: number; // Optional for B2B
}

export const CATEGORIES = [
  { name: "Grab Bars", image: "https://picsum.photos/seed/grab-bar-stainless/800/600" },
  { name: "Towel Dispensers", image: "https://picsum.photos/seed/paper-towel-dispenser/800/600" },
  { name: "Soap Dispensers", image: "https://picsum.photos/seed/soap-dispenser-commercial/800/600" },
  { name: "Mirrors", image: "https://picsum.photos/seed/commercial-mirror/800/600" },
  { name: "Toilet Partition Accessories", image: "https://picsum.photos/seed/toilet-partition/800/600" },
  { name: "Waste Receptacles", image: "https://picsum.photos/seed/waste-bin-stainless/800/600" },
  { name: "Hand Dryers", image: "https://picsum.photos/seed/hand-dryer-commercial/800/600" },
  { name: "Sanitary Napkin Disposals", image: "https://picsum.photos/seed/sanitary-disposal/800/600" }
];

export const PRODUCTS: Product[] = [
  {
    id: "b-2892",
    name: "Bobrick B-2892 Surface-Mounted Twin Jumbo-Roll Toilet Tissue Dispenser",
    category: "Toilet Partition Accessories",
    brand: "Bobrick",
    sku: "B-2892",
    description: "Satin-finish stainless steel. Equipped with tumbler lock. Spindles hold two 10\" (255mm) diameter rolls with 2-1/4\" (55mm) diameter core.",
    image: "https://picsum.photos/seed/toilet-dispenser/600/600",
    specSheetUrl: "#"
  },
  {
    id: "b-6806",
    name: "Bobrick B-6806 Series Stainless Steel Grab Bar",
    category: "Grab Bars",
    brand: "Bobrick",
    sku: "B-6806x18",
    description: "1-1/2\" (38mm) diameter grab bar. Satin-finish stainless steel. Concealed mounting with snap flange.",
    image: "https://picsum.photos/seed/grab-bar/600/600",
    specSheetUrl: "#"
  },
  {
    id: "b-165",
    name: "Bobrick B-165 Series Channel-Frame Mirror",
    category: "Mirrors",
    brand: "Bobrick",
    sku: "B-165-2436",
    description: "One-piece, 1/2\" x 1/2\" x 3/8\" (13 x 13 x 9.5mm) channel-frame. Type 430 stainless steel with bright-polished finish.",
    image: "https://picsum.photos/seed/mirror/600/600",
    specSheetUrl: "#"
  },
  {
    id: "b-262",
    name: "Bobrick B-262 Surface-Mounted Paper Towel Dispenser",
    category: "Towel Dispensers",
    brand: "Bobrick",
    sku: "B-262",
    description: "Satin-finish stainless steel. Dispenses 400 C-fold or 525 multifold towels. Door has tumbler lock and piano-hinge.",
    image: "https://picsum.photos/seed/towel-dispenser/600/600",
    specSheetUrl: "#"
  },
  {
    id: "b-2111",
    name: "Bobrick B-2111 Surface-Mounted Soap Dispenser",
    category: "Soap Dispensers",
    brand: "Bobrick",
    sku: "B-2111",
    description: "Vertical tank is satin-finish stainless steel. Capacity: 40-fl oz (1.2-L). Corrosion-resistant valve dispenses commercially marketed all-purpose hand soaps.",
    image: "https://picsum.photos/seed/soap-dispenser/600/600",
    specSheetUrl: "#"
  },
  {
    id: "b-270",
    name: "Bobrick B-270 Surface-Mounted Sanitary Napkin Disposal",
    category: "Sanitary Napkin Disposals",
    brand: "Bobrick",
    sku: "B-270",
    description: "Satin-finish stainless steel. Cover is drawn, one-piece construction; secured to cabinet with full-length stainless steel piano-hinge.",
    image: "https://picsum.photos/seed/sanitary/600/600",
    specSheetUrl: "#"
  },
  {
    id: "b-7128",
    name: "Bobrick B-7128 TrimLineSeries Surface-Mounted Hand Dryer",
    category: "Hand Dryers",
    brand: "Bobrick",
    sku: "B-7128",
    description: "ADA-compliant surface-mounted hand dryer. 115V AC, 15 Amp, 50/60 Hz, 1725 Watts, Single Phase, cULus Listed.",
    image: "https://picsum.photos/seed/hand-dryer/600/600",
    specSheetUrl: "#"
  },
  {
    id: "b-277",
    name: "Bobrick B-277 Surface-Mounted Toilet Tissue Dispenser",
    category: "Toilet Partition Accessories",
    brand: "Bobrick",
    sku: "B-277",
    description: "Satin-finish stainless steel. Holds two standard-core toilet tissue rolls up to 5-1/4\" (135mm) diameter.",
    image: "https://picsum.photos/seed/tissue/600/600",
    specSheetUrl: "#"
  }
];
