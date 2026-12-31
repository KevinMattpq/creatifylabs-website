import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Lang } from "@/app/i18n/config";
import type { Dictionary } from "@/app/i18n/dictionaries";
import { getProject, localizeProject } from "@/app/data/projects";
import ScrollReveal from "@/app/components/ui/ScrollReveal";

// "- Honor Their Memory" → "Honor Their Memory", "Allegro by Alo - More, more, more..." → "More, more, more..."
function displayTitle(name: string) {
  return name.replace(/^-\s*/, "").split(" - ").pop() ?? name;
}

// Card offsets that break the grid on desktop
const stagger = ["", "md:mt-20", "md:mt-8"];

export default function FeaturedWork({ lang, t }: { lang: Lang; t: Dictionary["work"] }) {
  const featured = localizeProject(getProject("allegro-by-alo"), lang);
  const more = ["honor-their-memory", "worlds-game", "social-video"].map((id) =>
    localizeProject(getProject(id), lang)
  );

  return (
    <section id="work" className="bg-background px-6 pb-28 pt-16 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal threshold={0.2} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">
              <span aria-hidden className="shape-slash h-3 w-8 bg-brand" />
              {t.label}
            </p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(1.75rem,8vw,3rem)] font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              {t.title}
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex w-fit items-center gap-2 border-b-2 border-foreground pb-1 text-sm font-semibold transition-colors hover:border-brand hover:text-brand"
          >
            {t.viewAll}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </ScrollReveal>

        {/* Featured case study — Allegro by Alo */}
        <div className="mt-16 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <ScrollReveal threshold={0.15} className="relative aspect-[5/4] w-full lg:col-span-7">
            <div aria-hidden className="shape-triangle absolute inset-x-[8%] bottom-0 top-[4%] bg-accent" />
            <div aria-hidden className="absolute left-[2%] top-[6%] aspect-square w-[22%] rounded-full bg-brand" />
            <div aria-hidden className="absolute bottom-[4%] right-[4%] aspect-square w-[16%] -rotate-12 bg-foreground" />
            <div className="absolute bottom-0 left-[6%] aspect-square w-[52%] -rotate-3">
              <Image
                src={featured.images[1]}
                alt={`${featured.client} — ${displayTitle(featured.name)}`}
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-contain drop-shadow-2xl"
              />
            </div>
            <div className="absolute right-[2%] top-0 aspect-square w-[52%] rotate-6">
              <Image
                src={featured.images[2]}
                alt=""
                fill
                sizes="(min-width: 1024px) 30vw, 50vw"
                className="object-contain drop-shadow-2xl"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal threshold={0.2} delay={0.1} className="lg:col-span-5">
            <p className="text-sm font-bold uppercase tracking-widest text-brand">
              {featured.client}
            </p>
            <h3 className="mt-3 font-display text-[clamp(2rem,9vw,2.25rem)] font-extrabold leading-none tracking-tight md:text-6xl">
              {displayTitle(featured.name)}
            </h3>
            <p className="mt-6 inline-block -rotate-1 bg-foreground px-4 py-2 text-xs font-bold uppercase tracking-widest text-accent-light">
              {t.awardBadge}
            </p>
            <p className="mt-6 max-w-md text-base text-foreground/70 md:text-lg">
              {featured.teaser}
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-6 border-t-2 border-foreground pt-6">
              {featured.outcome.map((item) => (
                <div key={item.label}>
                  <dt className="sr-only">{item.label}</dt>
                  <dd className="font-display text-4xl font-extrabold text-brand md:text-5xl">
                    {item.value}
                  </dd>
                  <dd className="mt-1 text-sm text-foreground/70">{item.label}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>

        {/* More case studies — staggered so they break the grid */}
        <h3 className="mt-28 text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">
          {t.more}
        </h3>
        <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
          {more.map((project, i) => (
            <ScrollReveal key={project.id} threshold={0.15} delay={i * 0.1} className={stagger[i]}>
              <Link href="/portfolio" className="group block">
                <div className="relative aspect-square overflow-hidden rounded-3xl bg-foreground/5">
                  <div
                    aria-hidden
                    className="shape-slash absolute inset-y-0 left-[10%] w-[80%] origin-bottom scale-y-0 bg-accent transition-transform duration-500 group-hover:scale-y-100"
                  />
                  <Image
                    src={project.images[0]}
                    alt={displayTitle(project.name)}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-contain p-6 transition-transform duration-500 group-hover:-rotate-2 group-hover:scale-105"
                  />
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-brand">
                  {project.client}
                </p>
                <h4 className="mt-1 flex items-center gap-2 font-display text-2xl font-extrabold">
                  {displayTitle(project.name)}
                  <ArrowUpRight className="h-5 w-5 opacity-0 transition-opacity group-hover:opacity-100" />
                </h4>
                <p className="mt-2 text-sm text-foreground/70">{project.teaser}</p>
                <p className="mt-3 text-sm">
                  <span className="font-display text-xl font-extrabold text-brand">
                    {project.outcome[0].value}
                  </span>{" "}
                  {project.outcome[0].label}
                </p>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
