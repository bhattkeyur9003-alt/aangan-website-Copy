// Pure calculation logic. No UI code here.
import {
  AREA_LIMITS,
  CATEGORIES,
  FEES,
  MILESTONES,
  PROJECT_TYPES,
  type CategoryId,
  type ProjectTypeId,
  type RoomId,
  type TierId,
} from "./pricing";

export interface EstimateInput {
  projectType: ProjectTypeId;
  area: number;
  rooms: Record<RoomId, number>;
  categories: CategoryId[];
  tiers: Record<CategoryId, TierId>;
}

export interface LineItem {
  id: CategoryId;
  label: string;
  material: string;
  unit: string;
  quantity: number;
  materialRate: number;
  labourRate: number;
  materialCost: number;
  labourCost: number;
}

export function isValidArea(area: number) {
  return Number.isFinite(area) && area >= AREA_LIMITS.min && area <= AREA_LIMITS.max;
}

export function calculateEstimate(input: EstimateInput) {
  const project = PROJECT_TYPES[input.projectType];
  const area = isValidArea(input.area) ? input.area : 0;

  // Iterate over CATEGORIES so lines keep a stable order.
  const lines: LineItem[] = (Object.keys(CATEGORIES) as CategoryId[])
    .filter((id) => area > 0 && input.categories.includes(id))
    .map((id) => {
      const category = CATEGORIES[id];
      const option = category.options[input.tiers[id]];
      const quantity = category.quantity(area, input.rooms);
      const labourRate = Math.round(category.labour * project.labourFactor);
      return {
        id,
        label: category.label,
        material: option.name,
        unit: category.unit,
        quantity,
        materialRate: option.rate,
        labourRate,
        materialCost: quantity * option.rate,
        labourCost: quantity * labourRate,
      };
    })
    .filter((line) => line.quantity > 0);

  const material = lines.reduce((sum, l) => sum + l.materialCost, 0);
  const labour = lines.reduce((sum, l) => sum + l.labourCost, 0);
  const installation = lines.length
    ? Math.round(material * FEES.installationRate) +
      FEES.transportBase +
      Math.round(area * FEES.transportPerSqft)
    : 0;
  const works = material + labour + installation;
  const contingency = Math.round(works * FEES.contingencyRate);
  const design = Math.round((material + labour) * project.designFeeRate);
  const management = Math.round(works * FEES.managementRate);
  const subtotal = works + contingency + design + management;
  const gst = Math.round(subtotal * FEES.gstRate);
  const total = subtotal + gst;

  // The last milestone takes the remainder so the schedule always adds up.
  let allocated = 0;
  const milestones = MILESTONES.map((m, i) => {
    const amount =
      i === MILESTONES.length - 1 ? total - allocated : Math.round(total * m.share);
    allocated += amount;
    return { ...m, amount };
  });

  return {
    lines,
    material,
    labour,
    installation,
    contingency,
    design,
    management,
    subtotal,
    gst,
    total,
    designRate: project.designFeeRate,
    milestones,
  };
}

export type Estimate = ReturnType<typeof calculateEstimate>;

const inrFormat = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export const inr = (value: number) => inrFormat.format(value);
export const percent = (rate: number) => `${Math.round(rate * 100)}%`;
