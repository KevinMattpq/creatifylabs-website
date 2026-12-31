import Image from "next/image";
import type { Lang } from "@/app/i18n/config";
import type { Dictionary } from "@/app/i18n/dictionaries";
import { quoteFor, testimonials } from "@/app/data/testimonials";
import ScrollReveal from "@/app/components/ui/ScrollReveal";

// To add or edit testimonials, see app/data/testimonials.ts

const offsets = ["", "md:mt-16", "md:mt-6"];
const tilts = ["md:-rotate-1", "md:rotate-1", "md:-rotate-[0.5deg]"];

export default function Testimonials({ lang, t }: { lang: Lang; t: Dictionary["testimonials"] }) {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-background px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal threshold={0.4}>
          <h2 className="max-w-3xl font-display text-[clamp(1.75rem,8vw,3rem)] font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
            {t.label}
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <ScrollReveal
              key={testimonial.name}
              threshold={0.2}
              delay={(i % 3) * 0.1}
              className={offsets[i % 3]}
            >
              <figure
                className={`relative flex h-full flex-col gap-6 rounded-3xl border-2 border-foreground bg-background p-8 shadow-[8px_8px_0_0_var(--accent)] transition-transform duration-300 hover:rotate-0 ${tilts[i % 3]}`}
              >
                <span
                  aria-hidden
                  className="font-display text-8xl leading-[0.5] text-brand"
                >
                  &ldquo;
                </span>
                <blockquote className="text-xl font-bold leading-snug text-foreground">
                  {quoteFor(testimonial, lang)}
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={64}
                    height={64}
                    className="h-16 w-16 rounded-full border-3 border-brand object-cover"
                  />
                  <div className="text-sm text-foreground/70">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p>{testimonial.company}</p>
                  </div>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
