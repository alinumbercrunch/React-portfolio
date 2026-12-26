import { describe, expect, test } from "vitest";
import { FACTS, FUN_FACTS, SERVICES } from "../data/about";
import { NAV_ITEMS } from "../data/navigation";
import { POSTS } from "../data/posts";
import { PROJECTS } from "../data/projects";
import { EDUCATION, EXPERIENCE, SPOKEN_LANGUAGES } from "../data/resume";
import i18n, { LANGUAGES } from "./index";
import en from "./locales/en.json";
import ja from "./locales/ja.json";

// "a.b.c" paths of every string in a locale file.
const keysOf = (node, prefix = "") =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === "string" ? [prefix + key] : keysOf(value, `${prefix}${key}.`),
  );

// Every translation key the data files ask the components to look up.
const dataKeys = [
  ...NAV_ITEMS.map(({ id }) => `nav.${id}`),
  ...FACTS.flatMap((id) => [`about.facts.${id}.label`, `about.facts.${id}.value`]),
  ...FUN_FACTS.map(({ id }) => `about.funFacts.items.${id}`),
  ...SERVICES.flatMap(({ id }) => [`about.services.items.${id}.title`, `about.services.items.${id}.description`]),
  ...PROJECTS.flatMap(({ id }) => [`projects.items.${id}.title`, `projects.items.${id}.category`]),
  ...POSTS.flatMap(({ i18nKey }) => [`${i18nKey}.title`, `${i18nKey}.category`]),
  ...SPOKEN_LANGUAGES.map(({ id }) => `resume.languages.items.${id}`),
  ...[["experience", EXPERIENCE], ["education", EDUCATION]].flatMap(([group, entries]) =>
    entries.flatMap(({ id }) => ["title", "subTitle", "description"].map((field) => `resume.${group}.items.${id}.${field}`)),
  ),
];

describe("locale files", () => {
  test("English and Japanese define exactly the same keys", () => {
    expect(keysOf(ja).sort()).toEqual(keysOf(en).sort());
  });

  test("no translation is empty", () => {
    for (const [code, locale] of Object.entries({ en, ja })) {
      const empty = keysOf(locale).filter((key) => !i18n.getResource(code, "translation", key).trim());
      expect(empty, `${code} has empty strings`).toEqual([]);
    }
  });

  test.each(Object.keys(LANGUAGES))("%s has every key the data files reference", (code) => {
    expect(dataKeys.filter((key) => !i18n.exists(key, { lng: code, fallbackLng: [] }))).toEqual([]);
  });

  test("rich text only uses tags that <Trans> renders, each one closed", () => {
    for (const locale of [en, ja]) {
      for (const key of keysOf(locale)) {
        const text = key.split(".").reduce((node, part) => node[part], locale);
        const tags = text.match(/<[^>]+>/g) ?? [];
        expect(tags.filter((tag) => !["<strong>", "</strong>", "<br />"].includes(tag)), key).toEqual([]);
        expect(text.split("<strong>").length, key).toBe(text.split("</strong>").length);
      }
    }
  });
});

describe("language resolution", () => {
  test.each([
    ["ja-JP", "ja"],
    ["en-GB", "en"],
    ["fr", "en"],
  ])("%s resolves to %s", async (requested, resolved) => {
    await i18n.changeLanguage(requested);
    expect(i18n.resolvedLanguage).toBe(resolved);
  });

  test('the legacy code "jp" is read as Japanese', () => {
    const { convertDetectedLanguage } = i18n.options.detection;
    expect(convertDetectedLanguage("jp")).toBe("ja");
    expect(convertDetectedLanguage("en")).toBe("en");
  });
});
