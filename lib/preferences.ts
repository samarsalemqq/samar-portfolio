import { cookies } from "next/headers";
import { dictionary, type Theme } from "@/data/i18n";

// The theme button stores the visitor's choice in a cookie, so the server
// renders the right theme first and nothing flashes on load.
export function getTheme(): Theme {
  return cookies().get("theme")?.value === "light" ? "light" : "dark";
}

export function getDictionary() {
  return dictionary;
}
