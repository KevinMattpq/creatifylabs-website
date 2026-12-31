"use client";

import { useState } from "react";
import type { Dictionary } from "@/app/i18n/dictionaries";

// Values stay in English so incoming emails are consistent in either language
const serviceValues: Record<keyof Dictionary["contact"]["serviceOptions"], string> = {
  campaign: "Marketing campaign",
  social: "Social media strategy",
  design: "Graphic design",
  video: "Video editing",
  web: "Web development",
  app: "App development",
  unsure: "I do not know yet",
};

const fieldClass =
  "border-b-2 border-foreground/20 bg-transparent py-2 text-foreground outline-none transition-colors focus:border-brand";

export default function ContactForm({ t }: { t: Dictionary["contact"] }) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    website: "", // honeypot — hidden from humans, filled by bots
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) throw new Error("Failed to send");

      setStatus("success");
      setFormData({ firstName: "", lastName: "", email: "", phone: "", service: "", message: "", website: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-background px-6 py-28 lg:px-12">
      {/* Shapes */}
      <div aria-hidden className="shape-triangle absolute -bottom-6 -left-16 h-56 w-56 bg-accent" />
      <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[24px] border-foreground/90" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-start gap-12 lg:grid-cols-12">
        {/* Left — label + title */}
        <div className="lg:col-span-5">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-foreground/60">
            <span aria-hidden className="shape-slash h-3 w-8 bg-accent" />
            {t.label}
          </p>
          <h2 className="mt-6 font-display text-3xl font-bold leading-[1.1] tracking-tight text-foreground md:text-4xl xl:text-5xl">
            {t.title}
          </h2>
        </div>

        {/* Right — form on a card that overlaps the grid */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-x-8 gap-y-8 rounded-3xl border-2 border-foreground bg-white p-8 shadow-[12px_12px_0_0_var(--brand)] sm:grid-cols-2 md:p-10 lg:col-span-7 lg:-mb-8 lg:mt-8"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="firstName" className="text-sm text-foreground">
              {t.firstName}
            </label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              required
              value={formData.firstName}
              onChange={handleChange}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="lastName" className="text-sm text-foreground">
              {t.lastName}
            </label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              required
              value={formData.lastName}
              onChange={handleChange}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm text-foreground">
              {t.email}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="phone" className="text-sm text-foreground">
              {t.phone}
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              className={fieldClass}
            />
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="service" className="text-sm text-foreground">
              {t.service}
            </label>
            <select
              id="service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className={fieldClass}
            >
              <option value="">{t.servicePlaceholder}</option>
              {(Object.keys(serviceValues) as (keyof typeof serviceValues)[]).map((key) => (
                <option key={key} value={serviceValues[key]}>
                  {t.serviceOptions[key]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="message" className="text-sm text-foreground">
              {t.message}
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              className={`resize-none ${fieldClass}`}
            />
          </div>

          {/* Honeypot: off-screen and skipped by keyboard/screen readers */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="website">Website</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={formData.website}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-4 w-fit rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover disabled:opacity-50 sm:col-span-2"
          >
            {status === "loading" ? t.sending : t.submit}
          </button>

          {status === "success" && (
            <p role="status" className="text-sm text-green-700 sm:col-span-2">
              {t.success}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm text-red-700 sm:col-span-2">
              {t.error}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
