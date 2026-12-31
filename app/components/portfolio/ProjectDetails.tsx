import { ArrowUpRight } from "lucide-react";
import type { LocalizedProject } from "@/app/data/projects";
import type { Dictionary } from "@/app/i18n/dictionaries";

type ProjectDetailsProps = {
  project: LocalizedProject;
  t: Dictionary["portfolio"];
};

// Same card language as the home page: black outlines, slash labels, and a dark
// results panel echoing the "Why choose us" section.
function CardLabel({ children, slash = "bg-brand" }: { children: React.ReactNode; slash?: string }) {
  return (
    <h3 className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
      <span aria-hidden className={`shape-slash h-3 w-8 ${slash}`} />
      {children}
    </h3>
  );
}

export default function ProjectDetails({ project, t }: ProjectDetailsProps) {
  return (
    <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="rounded-3xl border-2 border-foreground bg-white p-8">
        <CardLabel>{t.whatWeDid}</CardLabel>
        <p className="mt-5 text-base text-foreground/70">{project.whatWeDid}</p>
      </div>

      <div className="rounded-3xl border-2 border-foreground bg-white p-8">
        <CardLabel>{t.how}</CardLabel>
        <ul className="mt-5 space-y-3 text-base text-foreground/70">
          {project.howWeDidIt.bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3">
              <span aria-hidden className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative overflow-hidden rounded-3xl bg-foreground p-8 text-background shadow-[12px_12px_0_0_var(--brand)] md:col-span-2 md:p-10">
        <div aria-hidden className="absolute -bottom-12 -right-12 h-40 w-40 rounded-full border-[16px] border-accent" />

        <div className="relative">
          <CardLabel slash="bg-accent">{t.outcomes}</CardLabel>
          <p className="mt-5 max-w-3xl text-base text-background/70">
            {project.howWeDidIt.paragraph}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-6 md:flex md:flex-wrap md:gap-12">
            {project.outcome.map((item, i) => (
              <div key={i} className="border-t-2 border-background/20 pt-4">
                <p className="font-display text-4xl font-extrabold leading-none text-accent-light md:text-5xl">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-semibold text-background/80">{item.label}</p>
              </div>
            ))}
          </div>

          {project.projectUrl && (
            <a
              href={project.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {t.viewProject}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
