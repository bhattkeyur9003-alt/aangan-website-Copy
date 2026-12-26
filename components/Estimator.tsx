"use client";

import { inr, percent, type Estimate, type EstimateInput } from "@/lib/estimate";
import {
  AREA_LIMITS,
  CATEGORIES,
  FEES,
  PROJECT_TYPES,
  ROOMS,
  TIERS,
  type CategoryId,
  type ProjectTypeId,
  type TierId,
} from "@/lib/pricing";
import { Chip, SectionHeading } from "./ui";

const field =
  "w-full rounded-lg border border-charcoal/20 bg-white px-3 py-2 text-sm focus:border-terracotta focus:outline-none";
const legend = "mb-3 font-serif text-2xl";

export default function Estimator({
  input,
  estimate,
  areaText,
  areaValid,
  onChange,
  onArea,
  onAllTiers,
  onReset,
}: {
  input: EstimateInput;
  estimate: Estimate;
  areaText: string;
  areaValid: boolean;
  onChange: (patch: Partial<EstimateInput>) => void;
  onArea: (text: string) => void;
  onAllTiers: (tier: TierId) => void;
  onReset: () => void;
}) {
  const ids = Object.keys(CATEGORIES) as CategoryId[];

  const summary: [string, number][] = [
    ["Material costs", estimate.material],
    ["Labour", estimate.labour],
    ["Installation & transport", estimate.installation],
    [`Contingency (${percent(FEES.contingencyRate)})`, estimate.contingency],
    [`Design fee (${percent(estimate.designRate)})`, estimate.design],
    [`Management fee (${percent(FEES.managementRate)})`, estimate.management],
    ["Subtotal before GST", estimate.subtotal],
    [`GST (${percent(FEES.gstRate)})`, estimate.gst],
  ];

  return (
    <section id="estimator" className="bg-sand/60 py-20 print:hidden">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="Cost estimator" title="See every rupee before you commit">
          Change any input and the itemised estimate updates instantly. All prices are
          illustrative and for demonstration only.
        </SectionHeading>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <form className="space-y-8 rounded-2xl bg-cream p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
            <fieldset>
              <legend className={legend}>1. Project</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm">
                  Project type
                  <select
                    className={`${field} mt-1`}
                    value={input.projectType}
                    onChange={(e) => {
                      const projectType = e.target.value as ProjectTypeId;
                      onChange({ projectType, categories: PROJECT_TYPES[projectType].defaults });
                    }}
                  >
                    {Object.entries(PROJECT_TYPES).map(([id, p]) => (
                      <option key={id} value={id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="text-sm">
                  Area (sq ft)
                  <input
                    className={`${field} mt-1`}
                    type="number"
                    inputMode="numeric"
                    min={AREA_LIMITS.min}
                    max={AREA_LIMITS.max}
                    value={areaText}
                    aria-invalid={!areaValid}
                    onChange={(e) => onArea(e.target.value)}
                  />
                </label>
              </div>
              {!areaValid && (
                <p role="alert" className="mt-2 text-sm text-terracotta">
                  Enter an area between {AREA_LIMITS.min} and {AREA_LIMITS.max} sq ft.
                </p>
              )}
            </fieldset>

            <fieldset>
              <legend className={legend}>2. Rooms</legend>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {ROOMS.map((room) => (
                  <label key={room.id} className="text-sm">
                    {room.label}
                    <select
                      className={`${field} mt-1`}
                      value={input.rooms[room.id]}
                      onChange={(e) =>
                        onChange({ rooms: { ...input.rooms, [room.id]: Number(e.target.value) } })
                      }
                    >
                      {Array.from({ length: room.max + 1 }, (_, n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className={legend}>3. Work, materials and quality</legend>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-sm text-charcoal/60">Set all to:</span>
                {TIERS.map((t) => (
                  <Chip
                    key={t.id}
                    active={ids.every((id) => input.tiers[id] === t.id)}
                    onClick={() => onAllTiers(t.id)}
                  >
                    {t.label}
                  </Chip>
                ))}
              </div>
              <ul className="space-y-3">
                {ids.map((id) => {
                  const category = CATEGORIES[id];
                  const checked = input.categories.includes(id);
                  return (
                    <li key={id} className="grid items-center gap-2 sm:grid-cols-[1fr_1.4fr]">
                      <label className="flex items-start gap-3 text-sm">
                        <input
                          type="checkbox"
                          className="mt-1 size-4 accent-terracotta"
                          checked={checked}
                          onChange={() =>
                            onChange({
                              categories: checked
                                ? input.categories.filter((c) => c !== id)
                                : [...input.categories, id],
                            })
                          }
                        />
                        <span>
                          {category.label}
                          <span className="block text-xs text-charcoal/55">{category.basis}</span>
                        </span>
                      </label>
                      <select
                        aria-label={`${category.label} material and quality`}
                        className={`${field} disabled:opacity-40`}
                        disabled={!checked}
                        value={input.tiers[id]}
                        onChange={(e) =>
                          onChange({ tiers: { ...input.tiers, [id]: e.target.value as TierId } })
                        }
                      >
                        {TIERS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label} {inr(category.options[t.id].rate)}: {category.options[t.id].name}
                          </option>
                        ))}
                      </select>
                    </li>
                  );
                })}
              </ul>
            </fieldset>

            <button type="button" onClick={onReset} className="text-sm underline hover:text-terracotta">
              Reset estimator
            </button>
          </form>

          <div className="h-fit rounded-2xl bg-charcoal p-6 text-cream md:p-8 lg:sticky lg:top-20">
            <p className="text-xs uppercase tracking-[0.25em] text-cream/60">Illustrative total</p>
            <p className="mt-2 font-serif text-5xl" data-testid="total" aria-live="polite">
              {inr(estimate.total)}
            </p>
            {estimate.lines.length === 0 && (
              <p className="mt-3 text-sm text-terracotta-light">
                Enter a valid area and choose at least one work category with rooms to match.
              </p>
            )}

            <dl className="mt-6 space-y-2 text-sm">
              {summary.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-cream/10 pb-2">
                  <dt className="text-cream/75">{label}</dt>
                  <dd className="tabular-nums">{inr(value)}</dd>
                </div>
              ))}
            </dl>

            {estimate.lines.length > 0 && (
              <details className="mt-5 text-sm" open>
                <summary className="cursor-pointer font-semibold">Itemised breakdown</summary>
                <ul className="mt-3 space-y-3">
                  {estimate.lines.map((l) => (
                    <li key={l.id}>
                      <div className="flex justify-between gap-4">
                        <span>{l.label}</span>
                        <span className="tabular-nums">{inr(l.materialCost + l.labourCost)}</span>
                      </div>
                      <p className="text-xs text-cream/55">
                        {l.quantity} {l.unit} × ({inr(l.materialRate)} material + {inr(l.labourRate)} labour)
                      </p>
                    </li>
                  ))}
                </ul>
              </details>
            )}

            <a
              href="#quotation"
              className="mt-6 block rounded-full bg-terracotta px-5 py-3 text-center text-sm font-semibold transition-colors hover:bg-terracotta-dark"
            >
              Continue to quotation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
