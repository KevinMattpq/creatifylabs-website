import type { Dictionary } from "@/app/i18n/dictionaries";

// Full-bleed scrolling band of stats. The list is rendered twice so the
// animation can loop seamlessly; the copy is hidden from screen readers.
export default function StatsMarquee({ stats }: { stats: Dictionary["stats"] }) {
  const items = (copy: boolean) =>
    stats.map((stat) => (
      <li
        key={`${stat.label}-${copy}`}
        aria-hidden={copy || undefined}
        className={`flex shrink-0 items-center gap-4 px-6 ${copy ? "marquee-copy" : ""}`}
      >
        <span className="font-display text-4xl font-extrabold md:text-5xl">{stat.value}</span>
        <span className="text-sm font-semibold uppercase tracking-widest">{stat.label}</span>
        <span aria-hidden className="ml-6 h-3 w-3 rotate-45 bg-brand" />
      </li>
    ));

  return (
    <section className="overflow-hidden bg-background py-10">
      <div className="-mx-4 -rotate-2 bg-accent py-5 text-foreground">
        <ul className="animate-marquee flex w-max">
          {items(false)}
          {items(true)}
        </ul>
      </div>
    </section>
  );
}
