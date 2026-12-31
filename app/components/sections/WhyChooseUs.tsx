import type { Dictionary } from "@/app/i18n/dictionaries";
import ScrollReveal from "@/app/components/ui/ScrollReveal";

export default function WhyChooseUs({ t }: { t: Dictionary["why"] }) {
  return (
    <section className="relative overflow-hidden bg-foreground px-6 py-28 lg:px-12">
      {/* Shapes bleeding off the edges */}
      <div aria-hidden className="shape-slash absolute -right-40 -top-10 h-[120%] w-72 bg-brand" />
      <div aria-hidden className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full border-[18px] border-accent" />

      <div className="relative mx-auto max-w-7xl">
        <ScrollReveal threshold={0.4}>
          <h2 className="font-display text-[clamp(1.75rem,8vw,3.75rem)] font-extrabold uppercase leading-[0.9] tracking-tight text-background md:text-8xl">
            {t.label}
          </h2>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-10">
          {t.reasons.map((reason, i) => (
            <ScrollReveal key={reason} threshold={0.3} delay={i * 0.12} className={i === 1 ? "md:mt-16" : ""}>
              <div className="border-t-2 border-background/20 pt-6">
                <span className="font-display text-7xl font-extrabold leading-none text-accent-light">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-6 text-2xl font-bold leading-snug text-background">
                  {reason}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
