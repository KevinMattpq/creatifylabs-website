import { categoryLabels, localizeProject, projects } from "@/app/data/projects";
import { getDictionary } from "@/app/i18n/server";
import PortfolioView from "@/app/components/portfolio/PortfolioView";
import type { Metadata } from "next";
import { siteName } from "@/app/data/site";

const description =
  "Selected work by Creatify Labs: marketing campaigns, social media, design, video, and web projects, with the results they delivered.";

export const metadata: Metadata = {
  title: "Our Work", // becomes "Our Work | Creatify Labs" via the layout template
  description,
  alternates: { canonical: "/portfolio" },
  // openGraph replaces the layout's object (not merged), so it is spelled out in full
  openGraph: {
    type: "website",
    siteName,
    title: `Our Work | ${siteName}`,
    description,
    url: "/portfolio",
    locale: "en_US",
    alternateLocale: ["es_ES"],
  },
};

// Project content lives in app/data/projects.ts
export default async function PortfolioPage() {
  const { lang, t } = await getDictionary();

  const categoryKeys = Array.from(new Set(projects.map((p) => p.category)));
  const categories = categoryKeys.map((key) => ({ key, label: categoryLabels[key][lang] }));

  return (
    <PortfolioView
      projects={projects.map((p) => localizeProject(p, lang))}
      categories={categories}
      t={t.portfolio}
    />
  );
}
