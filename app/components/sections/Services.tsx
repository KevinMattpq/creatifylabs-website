import { LucideIcon } from "lucide-react";
import {
  Megaphone,
  Share2,
  Palette,
  Video,
  Code,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import type { Dictionary } from "@/app/i18n/dictionaries";
import ScrollReveal from "@/app/components/ui/ScrollReveal";

type ServiceKey = keyof Dictionary["services"]["items"];

const icons: Record<ServiceKey, LucideIcon> = {
  campaigns: Megaphone,
  social: Share2,
  design: Palette,
  video: Video,
  web: Code,
  apps: Smartphone,
};

const order: ServiceKey[] = ["campaigns", "social", "design", "video", "web", "apps"];

export default function Services({ t }: { t: Dictionary["services"] }) {
  return (
    <section id="services" className="bg-background px-6 py-28 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <ScrollReveal threshold={0.3} className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">
              <span aria-hidden className="shape-slash h-3 w-8 bg-brand" />
              {t.label}
            </p>
            <h2 className="mt-4 max-w-4xl font-display text-[clamp(1.75rem,8vw,3rem)] font-extrabold uppercase leading-[0.95] tracking-tight md:text-7xl">
              {t.title}
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="w-fit shrink-0 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            {t.cta}
          </Link>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {order.map((key, i) => {
            const Icon = icons[key];
            const service = t.items[key];
            return (
              <ScrollReveal key={key} threshold={0.2} delay={(i % 3) * 0.08}>
                <div className="group relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-3xl border-2 border-foreground bg-background p-8 transition-all duration-300 hover:-translate-y-2 hover:bg-foreground hover:shadow-[8px_8px_0_0_var(--brand)]">
                  {/* Yellow corner shape grows in on hover */}
                  <div
                    aria-hidden
                    className="shape-triangle absolute -right-10 -top-10 h-32 w-32 rotate-45 scale-0 bg-accent transition-transform duration-500 group-hover:scale-100"
                  />

                  <div className="relative flex items-start justify-between">
                    <Icon
                      className="h-14 w-14 text-brand transition-colors duration-300 group-hover:text-accent-light"
                      strokeWidth={2}
                    />
                    <span className="font-display text-sm font-bold text-foreground/40 transition-colors group-hover:text-foreground">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="text-2xl font-bold text-foreground transition-colors duration-300 group-hover:text-background">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-foreground/70 transition-colors duration-300 group-hover:text-background/70">
                      {service.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
