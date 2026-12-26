"use client";

import { useRef, useState } from "react";
import { IMG } from "@/lib/images";
import SafeImage from "./SafeImage";
import { Chip } from "./ui";

const CATEGORIES = ["All", "Living rooms", "Bedrooms", "Kitchens", "Interiors"] as const;
const STYLES = ["All styles", "Warm Earthy", "Contemporary", "Minimal", "Classic"] as const;

const ITEMS = [
  { src: IMG.living1, title: "Sunlit family lounge", category: "Living rooms", style: "Warm Earthy" },
  { src: IMG.living2, title: "Soft neutral living room", category: "Living rooms", style: "Contemporary" },
  { src: IMG.living3, title: "Deep-blue drawing room", category: "Living rooms", style: "Classic" },
  { src: IMG.living4, title: "Cane and green accents", category: "Living rooms", style: "Warm Earthy" },
  { src: IMG.bed1, title: "Botanical bedroom", category: "Bedrooms", style: "Warm Earthy" },
  { src: IMG.bed2, title: "Charcoal master suite", category: "Bedrooms", style: "Contemporary" },
  { src: IMG.bed3, title: "Colour-accent bedroom", category: "Bedrooms", style: "Classic" },
  { src: IMG.kitchen1, title: "Island kitchen in white and oak", category: "Kitchens", style: "Minimal" },
  { src: IMG.kitchen2, title: "Kitchen with patterned backsplash", category: "Kitchens", style: "Classic" },
  { src: IMG.kitchen3, title: "Brass and grey cabinetry", category: "Kitchens", style: "Contemporary" },
  { src: IMG.dining, title: "Open dining with steel and glass", category: "Interiors", style: "Contemporary" },
  { src: IMG.entry, title: "Entry console and round mirror", category: "Interiors", style: "Minimal" },
  { src: IMG.bath, title: "Calm freestanding-tub bathroom", category: "Interiors", style: "Minimal" },
];

export default function Gallery() {
  const [category, setCategory] = useState<string>("All");
  const [style, setStyle] = useState<string>("All styles");
  const [active, setActive] = useState<(typeof ITEMS)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  const items = ITEMS.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      (style === "All styles" || i.style === style),
  );

  return (
    <>
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Room category">
        {CATEGORIES.map((c) => (
          <Chip key={c} active={c === category} onClick={() => setCategory(c)}>
            {c}
          </Chip>
        ))}
      </div>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Design style">
        {STYLES.map((s) => (
          <Chip key={s} active={s === style} onClick={() => setStyle(s)}>
            {s}
          </Chip>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-charcoal/30 p-8 text-center text-charcoal/60">
          No images for this combination. Try another style.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.title}>
              <button
                type="button"
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl text-left"
                onClick={() => {
                  setActive(item);
                  dialog.current?.showModal();
                }}
              >
                <SafeImage
                  src={item.src}
                  alt={item.title}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent p-4 pt-10 text-cream">
                  <span className="block font-serif text-xl">{item.title}</span>
                  <span className="text-xs uppercase tracking-widest text-cream/80">
                    {item.category} · {item.style}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialog}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto w-[min(92vw,900px)] rounded-xl bg-cream p-0 backdrop:bg-charcoal/80"
      >
        {active && (
          <>
            <div className="relative aspect-[3/2]">
              <SafeImage src={active.src} alt={active.title} sizes="900px" />
            </div>
            <div className="flex items-center justify-between gap-4 p-4">
              <p>
                <span className="block font-serif text-2xl">{active.title}</span>
                <span className="text-sm text-charcoal/60">
                  {active.category} · {active.style} · Stock photo for inspiration
                </span>
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="rounded-full bg-charcoal px-5 py-2 text-sm text-cream"
              >
                Close
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
