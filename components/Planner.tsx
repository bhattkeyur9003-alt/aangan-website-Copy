"use client";

import { useState } from "react";
import { calculateEstimate, isValidArea, type EstimateInput } from "@/lib/estimate";
import { PROJECT_TYPES, type CategoryId, type TierId, CATEGORIES } from "@/lib/pricing";
import Estimator from "./Estimator";
import Quotation from "./Quotation";

function allTiers(tier: TierId) {
  return Object.fromEntries(Object.keys(CATEGORIES).map((id) => [id, tier])) as Record<
    CategoryId,
    TierId
  >;
}

const INITIAL: EstimateInput = {
  projectType: "interiors",
  area: 1200,
  rooms: { bedrooms: 3, living: 1, kitchens: 1, bathrooms: 2 },
  categories: PROJECT_TYPES.interiors.defaults,
  tiers: allTiers("standard"),
};

/** Holds the shared state used by both the estimator and the quotation. */
export default function Planner() {
  const [input, setInput] = useState<EstimateInput>(INITIAL);
  const [areaText, setAreaText] = useState(String(INITIAL.area));
  const estimate = calculateEstimate(input);

  return (
    <>
      <Estimator
        input={input}
        estimate={estimate}
        areaText={areaText}
        areaValid={isValidArea(input.area)}
        onChange={(patch) => setInput((prev) => ({ ...prev, ...patch }))}
        onArea={(text) => {
          setAreaText(text);
          setInput((prev) => ({ ...prev, area: Number(text) }));
        }}
        onAllTiers={(tier) => setInput((prev) => ({ ...prev, tiers: allTiers(tier) }))}
        onReset={() => {
          setInput(INITIAL);
          setAreaText(String(INITIAL.area));
        }}
      />
      <Quotation input={input} estimate={estimate} />
    </>
  );
}
