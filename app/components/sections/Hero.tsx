import Link from "next/link";
import type { Dictionary } from "@/app/i18n/dictionaries";
import HeroCollage, { HeroFloating } from "./HeroCollage";

export default function Hero({ t }: { t: Dictionary["hero"] }) {
  // Two lines at one size: the longest line fills the column (≈0.6em per character in Inter
  // ExtraBold), capped so it never gets oversized on wide or short screens.
  const secondLine = `${t.headline.highlight} ${t.headline.after}`;
  const longest = Math.max(t.headline.before.length, secondLine.length);
  const headlineSize = `min(calc(100cqw / ${longest * 0.6}), 7.5rem, 17vh)`;

  return (
    <section className="relative flex min-h-[calc(100svh-73px)] flex-col items-center overflow-hidden bg-background px-6 pb-6 pt-6 lg:h-[calc(100svh-73px)] lg:justify-center lg:px-12 lg:py-0">
      {/* Desktop: work and shapes float around the centered text */}
      <HeroFloating className="hidden lg:block animate-reveal-up animate-reveal-up-delay-2" />

      <div className="relative z-10 mx-auto w-full max-w-3xl shrink-0 text-center [container-type:inline-size] lg:w-[50%]">
        {/* One consistent size; the key word gets the same yellow marker used in About Us */}
        <h1
          className="isolate font-display font-extrabold leading-[1.02] tracking-tight text-foreground animate-reveal-up"
          style={{ fontSize: headlineSize }}
        >
          <span className="block">{t.headline.before}</span>
          <span className="block">
            <span className="relative inline-block text-brand">
              <span
                aria-hidden
                className="absolute inset-x-[-0.05em] bottom-[0.08em] -z-10 h-[0.32em] -skew-x-12 bg-accent"
              />
              {t.headline.highlight}
            </span>{" "}
            {t.headline.after}
          </span>
        </h1>

        {/* Tagline and body read as one supporting paragraph instead of two competing headings */}
        <p className="mx-auto mt-6 max-w-lg text-base text-foreground/60 md:text-lg animate-reveal-up animate-reveal-up-delay-1">
          <span className="font-semibold text-foreground">{t.tagline}</span> {t.body}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 animate-reveal-up animate-reveal-up-delay-2">
          <Link
            href="#contact"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            {t.cta}
          </Link>
          <Link
            href="#work"
            className="rounded-full border-2 border-foreground px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent"
          >
            {t.secondaryCta}
          </Link>
        </div>
      </div>

      {/* Phones and tablets: compact collage below the text */}
      <div className="relative mt-6 min-h-[300px] w-full flex-1 lg:hidden animate-reveal-up animate-reveal-up-delay-2">
        <HeroCollage />
      </div>
    </section>
  );
}
