import type { Lang } from "@/app/i18n/config";

// ─────────────────────────────────────────────────────────────
// CLIENT TESTIMONIALS — edit this list to update the section.
//
// To add a testimonial, copy one block and fill in:
//   image   → a photo in /public (e.g. "/client4.png"), square works best
//   quote   → the client's exact words
//   quoteEs → optional Spanish version (only if the client provided it);
//             when left out, the original quote is shown in both languages
//   name, company → shown under the quote
//
// The section adapts to any number of testimonials (1, 2, 3, or more).
// ─────────────────────────────────────────────────────────────

export type Testimonial = {
  image: string;
  quote: string;
  quoteEs?: string;
  name: string;
  company: string;
};

// Empty until real client testimonials arrive. The section hides itself
// while this list is empty. Example entry:
//
//   {
//     image: "/clients/jane-doe.webp",
//     quote: "Working with Creatify Labs was great.",
//     name: "Jane Doe",
//     company: "Doe & Co",
//   },
export const testimonials: Testimonial[] = [];

export function quoteFor(testimonial: Testimonial, lang: Lang) {
  return lang === "es" && testimonial.quoteEs
    ? testimonial.quoteEs
    : testimonial.quote;
}
