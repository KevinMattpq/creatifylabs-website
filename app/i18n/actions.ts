"use server";

import { cookies } from "next/headers";
import { LANG_COOKIE, isLang } from "./config";

export async function setLang(lang: string) {
  if (!isLang(lang)) return;

  (await cookies()).set(LANG_COOKIE, lang, {
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
}
