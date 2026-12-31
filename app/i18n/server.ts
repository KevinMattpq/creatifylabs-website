import { cookies } from "next/headers";
import { LANG_COOKIE, defaultLang, isLang, type Lang } from "./config";
import { dictionaries } from "./dictionaries";

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return isLang(value) ? value : defaultLang;
}

export async function getDictionary() {
  const lang = await getLang();
  return { lang, t: dictionaries[lang] };
}
