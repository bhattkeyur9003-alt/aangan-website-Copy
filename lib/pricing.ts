// All demo prices and rates for the website live in this file.
// Every figure is ILLUSTRATIVE (INR) and is not a market quote.

export type TierId = "economy" | "standard" | "premium";
export type ProjectTypeId = "renovation" | "interiors" | "homestay" | "construction";
export type RoomId = "bedrooms" | "living" | "kitchens" | "bathrooms";
export type CategoryId =
  | "civil"
  | "flooring"
  | "tiles"
  | "plywood"
  | "laminates"
  | "paint"
  | "lighting"
  | "furniture";

export const TIERS: { id: TierId; label: string }[] = [
  { id: "economy", label: "Essential" },
  { id: "standard", label: "Signature" },
  { id: "premium", label: "Heritage" },
];

export const PROJECT_TYPES: Record<
  ProjectTypeId,
  { label: string; labourFactor: number; designFeeRate: number; defaults: CategoryId[] }
> = {
  renovation: {
    label: "Home renovation",
    labourFactor: 1.15,
    designFeeRate: 0.08,
    defaults: ["flooring", "tiles", "paint", "lighting"],
  },
  interiors: {
    label: "New home interiors",
    labourFactor: 1,
    designFeeRate: 0.08,
    defaults: ["flooring", "plywood", "laminates", "paint", "lighting", "furniture"],
  },
  homestay: {
    label: "Homestay fit-out",
    labourFactor: 1.05,
    designFeeRate: 0.09,
    defaults: ["flooring", "tiles", "paint", "lighting", "furniture"],
  },
  construction: {
    label: "New construction",
    labourFactor: 1,
    designFeeRate: 0.05,
    defaults: ["civil", "flooring", "tiles", "paint", "lighting"],
  },
};

export const ROOMS: { id: RoomId; label: string; max: number }[] = [
  { id: "bedrooms", label: "Bedrooms", max: 10 },
  { id: "living", label: "Living / dining", max: 4 },
  { id: "kitchens", label: "Kitchens", max: 3 },
  { id: "bathrooms", label: "Bathrooms", max: 10 },
];

export const AREA_LIMITS = { min: 100, max: 20000 };

export interface Category {
  label: string;
  unit: string;
  basis: string;
  quantity: (area: number, rooms: Record<RoomId, number>) => number;
  /** Labour rate per unit, before the project-type factor. */
  labour: number;
  options: Record<TierId, { name: string; rate: number }>;
}

export const CATEGORIES: Record<CategoryId, Category> = {
  civil: {
    label: "Civil & structural work",
    unit: "sq ft",
    basis: "Built-up area",
    quantity: (area) => area,
    labour: 550,
    options: {
      economy: { name: "Standard RCC frame and brickwork", rate: 1100 },
      standard: { name: "Enhanced RCC frame with AAC block walls", rate: 1350 },
      premium: { name: "Premium shell with stone and timber accents", rate: 1750 },
    },
  },
  flooring: {
    label: "Flooring",
    unit: "sq ft",
    basis: "85% of area",
    quantity: (area) => Math.round(area * 0.85),
    labour: 35,
    options: {
      economy: { name: "Vitrified tile flooring", rate: 75 },
      standard: { name: "Engineered wood flooring", rate: 190 },
      premium: { name: "Natural hardwood flooring", rate: 380 },
    },
  },
  tiles: {
    label: "Wall & wet-area tiles",
    unit: "sq ft",
    basis: "180 per bathroom, 60 per kitchen",
    quantity: (_, r) => r.bathrooms * 180 + r.kitchens * 60,
    labour: 45,
    options: {
      economy: { name: "Glazed ceramic tiles", rate: 55 },
      standard: { name: "Anti-skid porcelain tiles", rate: 110 },
      premium: { name: "Large-format stone-finish slabs", rate: 240 },
    },
  },
  plywood: {
    label: "Plywood & carpentry",
    unit: "sq ft",
    basis: "130 per kitchen, 100 per bedroom, 60 per living room",
    quantity: (_, r) => r.kitchens * 130 + r.bedrooms * 100 + r.living * 60,
    labour: 220,
    options: {
      economy: { name: "Commercial (MR grade) plywood", rate: 95 },
      standard: { name: "BWR grade plywood", rate: 140 },
      premium: { name: "BWP marine grade plywood", rate: 195 },
    },
  },
  laminates: {
    label: "Laminates & finishes",
    unit: "sq ft",
    basis: "120 per kitchen, 90 per bedroom, 50 per living room",
    quantity: (_, r) => r.kitchens * 120 + r.bedrooms * 90 + r.living * 50,
    labour: 30,
    options: {
      economy: { name: "Matte decorative laminate (0.8 mm)", rate: 55 },
      standard: { name: "Textured woodgrain laminate (1 mm)", rate: 105 },
      premium: { name: "Natural wood veneer with polish", rate: 260 },
    },
  },
  paint: {
    label: "Paint",
    unit: "sq ft",
    basis: "2.8 × area (walls and ceilings)",
    quantity: (area) => Math.round(area * 2.8),
    labour: 14,
    options: {
      economy: { name: "Interior acrylic emulsion", rate: 12 },
      standard: { name: "Washable low-VOC emulsion", rate: 20 },
      premium: { name: "Lime-finish textured paint", rate: 48 },
    },
  },
  lighting: {
    label: "Lighting",
    unit: "fixture",
    basis: "4 per room plus 1 per 200 sq ft",
    quantity: (area, r) =>
      (r.bedrooms + r.living + r.kitchens + r.bathrooms) * 4 + Math.ceil(area / 200),
    labour: 250,
    options: {
      economy: { name: "LED panel and downlights", rate: 650 },
      standard: { name: "Layered warm LED scheme", rate: 1500 },
      premium: { name: "Designer pendants and cove lighting", rate: 3800 },
    },
  },
  furniture: {
    label: "Furniture",
    unit: "room set",
    basis: "1 per bedroom and living room",
    quantity: (_, r) => r.bedrooms + r.living,
    labour: 3000,
    options: {
      economy: { name: "Modular engineered-wood set", rate: 45000 },
      standard: { name: "Solid wood and upholstery set", rate: 95000 },
      premium: { name: "Bespoke artisan-crafted set", rate: 210000 },
    },
  },
};

export const FEES = {
  installationRate: 0.06, // of material cost
  transportBase: 8000, // flat per project
  transportPerSqft: 8,
  contingencyRate: 0.05, // of material + labour + installation & transport
  managementRate: 0.06, // of material + labour + installation & transport
  gstRate: 0.18, // assumed on the full value; actual rate depends on classification
};

export const MILESTONES = [
  { label: "Booking and design sign-off", share: 0.1 },
  { label: "Material procurement", share: 0.4 },
  { label: "Mid-execution review", share: 0.35 },
  { label: "Handover after snag closure", share: 0.15 },
];

export const EXCLUSIONS = [
  "Statutory approvals, permits, building-plan sanction and utility charges",
  "Structural repairs or hidden damage discovered after work begins",
  "Loose appliances, electronics, artwork, curtains and soft furnishings",
  "Sanitaryware, plumbing and electrical rewiring unless listed above",
  "Land, site development, boundary walls and landscaping",
];

export const QUOTE_VALIDITY_DAYS = 30;
