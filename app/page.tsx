import Gallery from "@/components/Gallery";
import Header from "@/components/Header";
import Materials from "@/components/Materials";
import Planner from "@/components/Planner";
import SafeImage from "@/components/SafeImage";
import { SectionHeading } from "@/components/ui";
import { IMG } from "@/lib/images";

const PILLARS = [
  ["Transparent itemised pricing", "Quantities, rates, fees and tax shown line by line."],
  ["Architect-led design", "Layouts, light and materials planned by design professionals."],
  ["Material comparison", "Essential, Signature and Heritage options side by side."],
  ["Project accountability", "Milestone-linked payments and a clear scope with exclusions."],
];

const SERVICES = [
  {
    title: "Home renovation",
    src: IMG.renovation,
    text: "Refresh kitchens, bathrooms and living spaces with a defined scope before work begins.",
  },
  {
    title: "New home interiors",
    src: IMG.interiors,
    text: "Carpentry, finishes, lighting and furniture designed as one home, not separate jobs.",
  },
  {
    title: "Homestays",
    src: IMG.homestay,
    text: "Warm, durable rooms with a sense of place, planned for guests and easy upkeep.",
  },
  {
    title: "Construction",
    src: IMG.construction,
    text: "Architect-led new builds suited to hill sites and heavy rain, tracked by milestone.",
  },
];

const PROCESS = [
  ["Listen", "A site visit and a conversation about how you live."],
  ["Design", "Layouts, material choices and an itemised quotation."],
  ["Build", "Scheduled execution with milestone reviews."],
  ["Hand over", "Snag list closed before the final payment."],
];

const button = "rounded-full px-7 py-3.5 text-sm font-semibold transition-colors";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <div className="print:hidden">
          <section id="home" className="relative flex min-h-[86vh] items-end">
            <SafeImage src={IMG.hero} alt="Warm, earthy living room with timber and natural light" sizes="100vw" eager />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/10" />
            <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 text-cream">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sand">
                Home renovation and interiors · Greater Shillong
              </p>
              <h1 className="max-w-3xl font-serif text-[2.6rem] leading-[1.05] sm:text-5xl md:text-7xl">
                Your story, <em>built in.</em>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-cream/85">
                AANGAN is a proposed premium design-and-build studio where the courtyard spirit of
                an Indian home meets clear, itemised pricing.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#estimator" className={`${button} bg-terracotta hover:bg-terracotta-dark`}>
                  Estimate your project cost
                </a>
                <a href="#gallery" className={`${button} border border-cream/60 hover:bg-cream hover:text-charcoal`}>
                  Explore designs
                </a>
              </div>
            </div>
          </section>

          <section aria-label="What sets AANGAN apart" className="bg-charcoal text-cream">
            <ul className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map(([title, text]) => (
                <li key={title} className="border-l border-terracotta pl-4">
                  <h2 className="font-serif text-xl">{title}</h2>
                  <p className="mt-2 text-sm leading-6 text-cream/65">{text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-t-[12rem] rounded-b-xl">
              <SafeImage src={IMG.studio} alt="Architect drafting a plan" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
            <div>
              <SectionHeading eyebrow="Our idea" title="The courtyard at the heart of the home">
                An aangan is where a household gathers. We propose to design homes around the way
                people actually live, and to make the cost of doing so easy to understand.
              </SectionHeading>
              <ol className="grid gap-5 sm:grid-cols-2">
                {PROCESS.map(([title, text], i) => (
                  <li key={title}>
                    <p className="font-serif text-xl">
                      <span className="mr-2 text-terracotta">0{i + 1}</span>
                      {title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-charcoal/65">{text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="services" className="bg-sage/20 py-20">
            <div className="mx-auto max-w-6xl px-5">
              <SectionHeading eyebrow="Services" title="From a single room to a new build" />
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES.map((s) => (
                  <li key={s.title} className="group overflow-hidden rounded-xl bg-cream shadow-sm">
                    <div className="relative aspect-[4/3]">
                      <SafeImage
                        src={s.src}
                        alt={s.title}
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-serif text-2xl">{s.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-charcoal/70">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a href="#estimator" className="mt-8 inline-block text-sm font-semibold text-terracotta underline underline-offset-4">
                Estimate any of these services →
              </a>
            </div>
          </section>

          <section id="gallery" className="mx-auto max-w-6xl px-5 py-20">
            <SectionHeading eyebrow="Design gallery" title="Find the style that feels like you">
              Stock photographs shown for inspiration. They are not completed AANGAN projects.
            </SectionHeading>
            <Gallery />
          </section>

          <section id="materials" className="bg-sage/20 py-20">
            <div className="mx-auto max-w-6xl px-5">
              <SectionHeading eyebrow="Material library" title="Compare before you choose">
                Three quality levels for each material, with illustrative prices.
              </SectionHeading>
              <Materials />
            </div>
          </section>
        </div>

        <Planner />
      </main>

      <footer className="bg-charcoal px-5 py-10 text-center text-sm text-cream/70 print:hidden">
        <p className="font-serif text-2xl tracking-[0.2em] text-cream">AANGAN</p>
        <p className="italic">Your story, built in.</p>
        <p className="mx-auto mt-3 max-w-xl">
          A proposed brand concept for an MBA marketing strategy submission. All prices are
          illustrative. Photographs are stock images from Unsplash.
        </p>
      </footer>
    </>
  );
}
