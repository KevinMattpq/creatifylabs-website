"use client";

import { useTransition } from "react";
import { setLang } from "@/app/i18n/actions";
import { languages, type Lang } from "@/app/i18n/config";

type LanguageToggleProps = {
  lang: Lang;
  label: string;
  className?: string;
};

export default function LanguageToggle({ lang, label, className = "" }: LanguageToggleProps) {
  const [isPending, startTransition] = useTransition();

  return (
    <div
      role="group"
      aria-label={label}
      className={`flex items-center rounded-full border-2 border-foreground p-0.5 text-xs font-bold ${
        isPending ? "opacity-60" : ""
      } ${className}`}
    >
      {languages.map((option) => {
        const isActive = option === lang;
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={isActive}
            disabled={isPending}
            onClick={() => {
              if (!isActive) startTransition(() => setLang(option));
            }}
            className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
              isActive
                ? "bg-foreground text-background"
                : "text-foreground hover:bg-accent"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
