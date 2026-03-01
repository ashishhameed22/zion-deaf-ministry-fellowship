import { en } from "./en";
import { hi } from "./hi";
import { ta } from "./ta";
import { te } from "./te";
import { LanguageCode, SiteContent } from "./types";

export type { LanguageCode, SiteContent } from "./types";

export const supportedLanguages: LanguageCode[] = ["en", "ta", "te", "hi"];
export const defaultLanguage: LanguageCode = "en";

const contentMap: Record<LanguageCode, SiteContent> = {
  en,
  ta,
  te,
  hi,
};

export function isLanguageCode(value: string): value is LanguageCode {
  return supportedLanguages.includes(value as LanguageCode);
}

export function getContent(language: LanguageCode): SiteContent {
  return contentMap[language] ?? contentMap[defaultLanguage];
}
