export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-terracotta">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl leading-tight md:text-5xl">{title}</h2>
      {children && <p className="mt-4 leading-7 text-charcoal/70">{children}</p>}
    </div>
  );
}

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
        active
          ? "border-charcoal bg-charcoal text-cream"
          : "border-charcoal/20 hover:border-terracotta hover:text-terracotta"
      }`}
    >
      {children}
    </button>
  );
}
