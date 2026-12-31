"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import type { Lang } from "@/app/i18n/config";
import type { Dictionary } from "@/app/i18n/dictionaries";
import LanguageToggle from "./LanguageToggle";

type NavbarProps = {
  lang: Lang;
  t: Dictionary["nav"];
};

export default function Navbar({ lang, t }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const leftLinks = [
    { label: t.services, href: "/#services" },
    { label: t.about, href: "/#about" },
  ];

  const rightLinks = [{ label: t.portfolio, href: "/portfolio" }];

  return (
    <header className="sticky top-0 z-50 bg-background/90 backdrop-blur">
      {/* Desktop: 3 columns (spacer | centered pill | actions) so the pill stays truly centered.
          Mobile: logo left, controls right. */}
      <nav className="flex items-center justify-between px-6 py-4 md:grid md:grid-cols-[1fr_auto_1fr] lg:px-12">
        <Link
          href="/"
          className="text-xl font-extrabold tracking-tight text-brand md:hidden"
        >
          Creatify Labs
        </Link>
        <div aria-hidden className="hidden md:block" />

        <div className="hidden items-center gap-1 rounded-full border-2 border-foreground bg-white p-1 md:flex">
          {leftLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/"
            className="rounded-full px-4 py-1.5 text-lg font-extrabold tracking-tight text-brand transition-colors hover:bg-foreground/5"
          >
            Creatify Labs
          </Link>

          {rightLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-foreground/5"
            >
              {link.label}
            </Link>
          ))}

          {/* CTA lives in the pill (2 links | logo | 2 links keeps the logo centered) but stays filled */}
          <Link
            href="/#contact"
            className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            {t.contact}
          </Link>
        </div>

        <div className="flex items-center gap-4 md:justify-self-end">
          <LanguageToggle lang={lang} label={t.language} />

          {/* Mobile hamburger button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground md:hidden"
            aria-label={t.toggleMenu}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="border-t border-foreground/10 bg-background px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-6">
            {[...leftLinks, ...rightLinks].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-brand hover:text-brand-hover transition-colors"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/#contact"
            onClick={() => setIsOpen(false)}
            className="mt-6 block w-fit rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white hover:bg-brand-hover transition-colors"
          >
            {t.contact}
          </Link>
        </div>
      )}
    </header>
  );
}
