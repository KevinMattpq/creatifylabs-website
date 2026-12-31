import Image from "next/image";
import type { Dictionary } from "@/app/i18n/dictionaries";
import ScrollReveal from "@/app/components/ui/ScrollReveal";

export default function AboutUs({ t }: { t: Dictionary["about"] }) {
  return (
    <section id="about" className="overflow-hidden bg-background px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        {/* Mission statement — full width, big */}
        <ScrollReveal threshold={0.2}>
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">
            <span aria-hidden className="shape-slash h-3 w-8 bg-accent" />
            {t.label}
          </p>
          <h2 className="isolate mt-6 font-display text-3xl font-bold leading-[1.1] tracking-tight md:text-5xl lg:text-6xl">
            {t.statement.before}{" "}
            <span className="relative inline-block text-brand">
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-[0.05em] -z-10 h-[0.35em] -skew-x-12 bg-accent"
              />
              {t.statement.highlight}
            </span>{" "}
            {t.statement.after}
          </h2>
        </ScrollReveal>

        <ScrollReveal threshold={0.5} delay={0.1} className="mt-10 md:ml-auto md:max-w-md">
          <p className="border-l-4 border-brand pl-5 text-base text-foreground/70 md:text-lg">
            {t.body}
          </p>
        </ScrollReveal>

        {/* Award */}
        <div className="mt-24 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <ScrollReveal threshold={0.2} className="order-2 lg:order-1 lg:col-span-5">
            <Image
              src="/AwardLogo.png"
              alt={t.award.logoAlt}
              width={600}
              height={300}
              className="w-56 object-contain md:w-72"
            />
            <p className="mt-2 text-sm font-bold uppercase tracking-widest text-brand">
              {t.award.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-[clamp(1.75rem,8vw,2.25rem)] font-extrabold uppercase leading-none tracking-tight md:text-5xl">
              {t.award.title}
            </h3>
            <p className="mt-6 text-base text-foreground/70">{t.award.body}</p>
            <p className="mt-4 text-base text-foreground/70">{t.award.presenter}</p>
          </ScrollReveal>

          <ScrollReveal threshold={0.2} delay={0.1} className="relative order-1 lg:order-2 lg:col-span-7">
            {/* Decorations are scoped to the image box so they scale with it */}
            <div className="relative mx-auto aspect-square w-full max-w-[400px]">
              {/* Red block sits behind the cutout, which breaks out of its top */}
              <div aria-hidden className="absolute -right-[6%] bottom-0 top-[20%] w-[80%] bg-brand" />
              <div aria-hidden className="absolute -left-[4%] top-[4%] aspect-square w-[20%] rounded-full border-[8px] border-foreground" />
              <div aria-hidden className="shape-triangle absolute -left-[8%] bottom-[6%] aspect-square w-[15%] bg-accent" />
              <Image
                src="/TeamMember.png"
                alt={t.award.photoAlt}
                fill
                sizes="400px"
                className="object-contain"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
