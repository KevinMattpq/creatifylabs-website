import Hero from "./components/sections/Hero";
import StatsMarquee from "./components/sections/StatsMarquee";
import FeaturedWork from "./components/sections/FeaturedWork";
import AboutUs from "./components/sections/AboutUs";
import Services from "./components/sections/Services";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import Testimonials from "./components/sections/Testimonials";
import ContactForm from "./components/sections/ContactForm";
import { getDictionary } from "./i18n/server";

export default async function Home() {
  const { lang, t } = await getDictionary();

  return (
    <>
      <Hero t={t.hero} />
      <StatsMarquee stats={t.stats} />
      <FeaturedWork lang={lang} t={t.work} />
      <AboutUs t={t.about} />
      <Services t={t.services} />
      <WhyChooseUs t={t.why} />
      {/* Renders nothing while app/data/testimonials.ts is empty */}
      <Testimonials lang={lang} t={t.testimonials} />
      <ContactForm t={t.contact} />
    </>
  );
}
