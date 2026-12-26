"use client";

import { useState } from "react";
import { inr } from "@/lib/estimate";
import { IMG } from "@/lib/images";
import { CATEGORIES, TIERS, type CategoryId } from "@/lib/pricing";
import SafeImage from "./SafeImage";
import { Chip } from "./ui";

type MaterialId = Exclude<CategoryId, "civil">;

const INFO: Record<MaterialId, { src: string; text: string }> = {
  flooring: {
    src: IMG.mFlooring,
    text: "Sets the tone of every room. Compare hard-wearing tiles with the warmth of engineered and natural wood.",
  },
  tiles: {
    src: IMG.mTiles,
    text: "For bathrooms and kitchen walls, where water resistance, grip and easy cleaning matter most in a rainy climate.",
  },
  laminates: {
    src: IMG.mLaminates,
    text: "The visible face of wardrobes and cabinets, from practical matte sheets to polished natural veneer.",
  },
  plywood: {
    src: IMG.mPlywood,
    text: "The structure behind your carpentry. Higher moisture resistance helps in humid, monsoon-heavy conditions.",
  },
  paint: {
    src: IMG.mPaint,
    text: "Colour and protection for walls and ceilings, with washable, low-VOC and textured choices.",
  },
  lighting: {
    src: IMG.mLighting,
    text: "Layered warm light for grey Shillong afternoons: ambient, task and accent.",
  },
  furniture: {
    src: IMG.mFurniture,
    text: "Complete room sets, from efficient modular pieces to bespoke work by local craftspeople.",
  },
};

export default function Materials() {
  const [selected, setSelected] = useState<MaterialId>("flooring");
  const category = CATEGORIES[selected];
  const info = INFO[selected];

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Material type">
        {(Object.keys(INFO) as MaterialId[]).map((id) => (
          <Chip key={id} active={id === selected} onClick={() => setSelected(id)}>
            {CATEGORIES[id].label}
          </Chip>
        ))}
      </div>

      <div className="grid overflow-hidden rounded-2xl bg-cream shadow-sm lg:grid-cols-2">
        <div className="relative min-h-72">
          <SafeImage src={info.src} alt={category.label} sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div className="p-6 md:p-10">
          <h3 className="font-serif text-3xl">{category.label}</h3>
          <p className="mt-3 leading-7 text-charcoal/70">{info.text}</p>
          <ul className="mt-6 divide-y divide-charcoal/10">
            {TIERS.map((tier) => (
              <li key={tier.id} className="flex items-baseline justify-between gap-4 py-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-sage-dark">
                    {tier.label}
                  </span>
                  <p>{category.options[tier.id].name}</p>
                </div>
                <p className="whitespace-nowrap text-right">
                  <span className="font-serif text-2xl">{inr(category.options[tier.id].rate)}</span>
                  <span className="block text-xs text-charcoal/60">per {category.unit}</span>
                </p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-charcoal/60">
            Illustrative material-only prices for demonstration. Labour and taxes are extra.
          </p>
        </div>
      </div>
    </>
  );
}
