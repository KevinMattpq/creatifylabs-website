"use client";

import { useState } from "react";
import Image from "next/image";
import type { LocalizedProject } from "@/app/data/projects";
import type { Dictionary } from "@/app/i18n/dictionaries";
import CategoryTabs from "@/app/components/portfolio/CategoryTabs";
import ProjectGallery from "@/app/components/portfolio/ProjectGallery";
import ProjectDetails from "@/app/components/portfolio/ProjectDetails";

type PortfolioViewProps = {
  projects: LocalizedProject[];
  categories: { key: string; label: string }[];
  t: Dictionary["portfolio"];
};

export default function PortfolioView({ projects, categories, t }: PortfolioViewProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0].key);

  const filteredProjects = projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Header in the same layout as the home page section headers: slash label + big uppercase title */}
      <section className="relative overflow-hidden bg-background px-6 pb-16 pt-20 md:pt-28 lg:px-12">
        <div aria-hidden className="absolute -right-16 -top-16 aspect-square w-[min(40vw,320px)] rounded-full bg-brand" />
        <div aria-hidden className="absolute right-[18%] top-[55%] hidden aspect-square w-20 rotate-12 border-[6px] border-foreground md:block" />
        <div aria-hidden className="shape-triangle absolute bottom-0 right-[8%] aspect-square w-[min(18vw,140px)] bg-accent" />

        <div className="relative mx-auto max-w-7xl">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground/60 animate-reveal-up">
            <span aria-hidden className="shape-slash h-3 w-8 bg-brand" />
            {t.label}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.5rem,11vw,4rem)] font-extrabold uppercase leading-[0.95] tracking-tight text-foreground animate-reveal-up md:text-8xl lg:text-9xl">
            {t.title}
          </h1>

          <div className="mt-10">
            <CategoryTabs
              categories={categories}
              activeCategory={activeCategory}
              onSelect={setActiveCategory}
            />
          </div>
        </div>
      </section>

      <section className="bg-background px-6 pb-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          {filteredProjects.map((project, i) => (
            <div key={project.id} className="border-t-2 border-foreground pt-10 [&:not(:first-child)]:mt-24">
              <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
                <span className="font-display text-5xl font-extrabold leading-none text-brand md:text-6xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-3">
                  {project.logo && (
                    <Image
                      src={project.logo}
                      alt={`${project.client} ${t.logoAlt}`}
                      width={193}
                      height={50}
                      className="h-10 w-auto shrink-0 object-contain object-left"
                    />
                  )}
                  <h2 className="font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-foreground md:text-4xl">
                    {project.name}
                  </h2>
                </div>
              </div>

              <ProjectGallery images={project.images} name={project.name} previewAlt={t.previewAlt} />

              <ProjectDetails project={project} t={t} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
