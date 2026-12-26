"use client";

import { useState } from "react";
import { inr, percent, type Estimate, type EstimateInput } from "@/lib/estimate";
import { EXCLUSIONS, FEES, PROJECT_TYPES, QUOTE_VALIDITY_DAYS, ROOMS } from "@/lib/pricing";
import { SectionHeading } from "./ui";

const FIELDS = [
  { name: "name", label: "Customer name", type: "text", required: true, autoComplete: "name" },
  { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
  { name: "email", label: "Email (optional)", type: "email", required: false, autoComplete: "email" },
  { name: "address", label: "Site locality / address", type: "text", required: true, autoComplete: "street-address" },
] as const;

type Customer = Record<(typeof FIELDS)[number]["name"], string>;

const EMPTY: Customer = { name: "", phone: "", email: "", address: "" };

export default function Quotation({ input, estimate }: { input: EstimateInput; estimate: Estimate }) {
  const [customer, setCustomer] = useState<Customer>(EMPTY);
  // Set on click, so the date is never computed during prerendering.
  const [issued, setIssued] = useState<{ number: string; date: string } | null>(null);
  const ready = estimate.lines.length > 0;

  function generate(e: React.FormEvent) {
    e.preventDefault();
    const now = new Date();
    const stamp = [now.getFullYear(), now.getMonth() + 1, now.getDate(), now.getHours(), now.getMinutes()]
      .map((n) => String(n).padStart(2, "0"))
      .join("");
    setIssued({
      number: `AAN-${stamp}`,
      date: now.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
    });
  }

  const charges: [string, number][] = [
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
    <section id="quotation" className="py-20 print:py-0">
      <div className="mx-auto max-w-4xl px-5 print:max-w-none print:px-0">
        <div className="print:hidden">
          <SectionHeading eyebrow="Quotation generator" title="Turn your estimate into a quotation">
            Add your details, generate the quotation, then print it or save it as a PDF. Your
            details stay in this browser and are not sent anywhere.
          </SectionHeading>

          <form onSubmit={generate} className="mb-10 grid gap-4 rounded-2xl bg-sand/60 p-6 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <label key={f.name} className="text-sm">
                {f.label}
                <input
                  name={f.name}
                  type={f.type}
                  required={f.required}
                  autoComplete={f.autoComplete}
                  pattern={f.required ? ".*\\S.*" : undefined}
                  value={customer[f.name]}
                  onChange={(e) => setCustomer({ ...customer, [f.name]: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-charcoal/20 bg-white px-3 py-2 focus:border-terracotta focus:outline-none"
                />
              </label>
            ))}
            <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
              <button
                type="submit"
                disabled={!ready}
                className="rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-cream hover:bg-terracotta-dark disabled:opacity-40"
              >
                Generate quotation
              </button>
              {issued && ready && (
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="rounded-full bg-charcoal px-6 py-3 text-sm font-semibold text-cream"
                >
                  Print / Save as PDF
                </button>
              )}
              {!ready && (
                <p className="text-sm text-terracotta">Complete the estimator to generate a quotation.</p>
              )}
            </div>
          </form>
        </div>

        {issued && ready && (
          <article
            data-testid="quote"
            className="rounded-2xl bg-white p-6 text-sm shadow-lg md:p-10 print:rounded-none print:p-0 print:text-[11px] print:shadow-none"
          >
            <header className="flex flex-wrap justify-between gap-4 border-b-2 border-terracotta pb-5">
              <div>
                <p className="font-serif text-4xl tracking-[0.2em]">AANGAN</p>
                <p className="italic text-charcoal/70">Your story, built in.</p>
                <p className="text-charcoal/60">Greater Shillong, Meghalaya · Proposed brand</p>
              </div>
              <div className="sm:text-right print:text-right">
                <p className="font-serif text-2xl">Illustrative quotation</p>
                <p>No. {issued.number}</p>
                <p>Date: {issued.date}</p>
                <p>Valid for {QUOTE_VALIDITY_DAYS} days</p>
              </div>
            </header>

            <div className="grid gap-4 py-5 sm:grid-cols-2 print:grid-cols-2">
              <div>
                <h3 className="font-semibold uppercase tracking-widest text-terracotta">Customer</h3>
                <p>{customer.name}</p>
                <p>{customer.phone}</p>
                {customer.email && <p>{customer.email}</p>}
                <p>{customer.address}</p>
              </div>
              <div>
                <h3 className="font-semibold uppercase tracking-widest text-terracotta">Project</h3>
                <p>{PROJECT_TYPES[input.projectType].label}</p>
                <p>Area: {input.area} sq ft</p>
                <p>{ROOMS.map((r) => `${r.label}: ${input.rooms[r.id]}`).join(" · ")}</p>
              </div>
            </div>

            <div className="overflow-x-auto print:overflow-visible">
              <table className="w-full min-w-[640px] border-collapse print:min-w-0">
                <thead>
                  <tr className="border-y border-charcoal/30 text-left">
                    <th className="py-2 pr-2">Item and material</th>
                    <th className="px-2 py-2 text-right">Quantity</th>
                    <th className="px-2 py-2 text-right">Material rate</th>
                    <th className="px-2 py-2 text-right">Material</th>
                    <th className="px-2 py-2 text-right">Labour rate</th>
                    <th className="px-2 py-2 text-right">Labour</th>
                    <th className="py-2 pl-2 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {estimate.lines.map((l) => (
                    <tr key={l.id} className="break-inside-avoid border-b border-charcoal/10 align-top">
                      <td className="py-2 pr-2">
                        <span className="font-semibold">{l.label}</span>
                        <span className="block text-charcoal/60">{l.material}</span>
                      </td>
                      <td className="px-2 py-2 text-right">{l.quantity} {l.unit}</td>
                      <td className="px-2 py-2 text-right">{inr(l.materialRate)}</td>
                      <td className="px-2 py-2 text-right">{inr(l.materialCost)}</td>
                      <td className="px-2 py-2 text-right">{inr(l.labourRate)}</td>
                      <td className="px-2 py-2 text-right">{inr(l.labourCost)}</td>
                      <td className="py-2 pl-2 text-right">{inr(l.materialCost + l.labourCost)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <dl className="ml-auto mt-4 max-w-sm break-inside-avoid tabular-nums">
              {charges.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 py-0.5">
                  <dt>{label}</dt>
                  <dd>{inr(value)}</dd>
                </div>
              ))}
              <div className="mt-2 flex justify-between border-y-2 border-charcoal py-2 font-serif text-2xl">
                <dt>Total</dt>
                <dd>{inr(estimate.total)}</dd>
              </div>
            </dl>

            <div className="mt-6 break-inside-avoid">
              <h3 className="font-semibold uppercase tracking-widest text-terracotta">Payment milestones</h3>
              <ol className="mt-2">
                {estimate.milestones.map((m, i) => (
                  <li key={m.label} className="flex justify-between gap-4 border-b border-charcoal/10 py-1">
                    <span>
                      {i + 1}. {m.label} ({percent(m.share)})
                    </span>
                    <span className="tabular-nums">{inr(m.amount)}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 break-inside-avoid">
              <h3 className="font-semibold uppercase tracking-widest text-terracotta">Exclusions</h3>
              <ul className="mt-2 list-disc pl-5">
                {EXCLUSIONS.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>

            <p className="mt-6 border-t border-charcoal/20 pt-3 text-charcoal/60">
              All prices are illustrative demo figures for an academic marketing strategy
              submission. This is not an offer, invoice or contract. GST is assumed at{" "}
              {percent(FEES.gstRate)} on the full value; the actual rate depends on how the work is
              classified. A final quotation would follow a site survey.
            </p>
          </article>
        )}
      </div>
    </section>
  );
}
