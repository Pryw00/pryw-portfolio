/**
 * Schema.org (JSON-LD) builders. BaseLayout always emits WebSite + Person;
 * each view adds its own page node (ProfilePage, CollectionPage, CreativeWork…)
 * and a BreadcrumbList. Email and phone are left out on purpose: they stay
 * hidden from scrapers (see data/contact.ts).
 */
import { getProfile } from "./profile";
import { path, useTranslations, type Lang, type RouteKey } from "../i18n/ui";

export type SchemaNode = Record<string, unknown>;

// `site` in astro.config.mjs
export const SITE_URL = (import.meta.env.SITE ?? "https://pryw.dev").replace(
  /\/$/,
  "",
);
/** Absolute URL; no trailing slash except on the root ("https://pryw.dev/"). */
export const abs = (p: string) => {
  const url = new URL(p, SITE_URL);
  if (url.pathname.length > 1) url.pathname = url.pathname.replace(/\/+$/, "");
  return url.href;
};

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
const inLanguage = (lang: Lang) => (lang === "en" ? "en-US" : "es-EC");

export function siteGraph(lang: Lang): SchemaNode[] {
  const profile = getProfile(lang);
  const topics =
    lang === "en"
      ? [
          "Web development",
          "Cybersecurity",
          "Video game development",
          "Augmented reality",
          "UX/UI design",
        ]
      : [
          "Desarrollo web",
          "Ciberseguridad",
          "Desarrollo de videojuegos",
          "Realidad aumentada",
          "Diseño UX/UI",
        ];

  return [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Wilson Yépez — @prywdev",
      alternateName: ["prywdev", "pryw", "pryw.dev", "Pryw00"],
      inLanguage: ["es-EC", "en-US"],
      publisher: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: profile.name,
      alternateName: [profile.handle, ...profile.formerHandles, "pryw"].map(
        (h) => h.replace("@", ""),
      ),
      url: SITE_URL,
      image: abs("/images/portrait.jpg"),
      jobTitle:
        lang === "en"
          ? "Web Developer & Systems Engineer"
          : "Desarrollador web e ingeniero en sistemas",
      description: profile.bio,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Quito",
        addressCountry: "EC",
      },
      nationality: { "@type": "Country", name: "Ecuador" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universidad Técnica del Norte",
        sameAs: "https://www.utn.edu.ec",
      },
      hasCredential: profile.education.map((e) => ({
        "@type": "EducationalOccupationalCredential",
        name: e.degree,
        credentialCategory: "degree",
        recognizedBy: { "@type": "CollegeOrUniversity", name: e.institution },
      })),
      knowsAbout: [...topics, ...profile.skills],
      knowsLanguage: ["es", "en"],
      sameAs: [profile.contact.linkedin, profile.contact.github],
    },
  ];
}

/** Breadcrumb trail: Home › …items. Each item is [name, path]. */
export function breadcrumbs(lang: Lang, items: [string, string][]): SchemaNode {
  const t = useTranslations(lang);
  const trail: [string, string][] = [
    [t("nav.home"), path("home", lang)],
    ...items,
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, p], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(p),
    })),
  };
}

/** A plain page node (ProfilePage, CollectionPage, WebPage…) tied to the site and its author. */
export function pageNode(
  type: string,
  lang: Lang,
  url: string,
  name: string,
  description: string,
  extra: SchemaNode = {},
): SchemaNode {
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: inLanguage(lang),
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": PERSON_ID },
    ...extra,
  };
}

/** Breadcrumb for a first-level section page (Projects, Clients, About…). */
export const sectionCrumbs = (lang: Lang, key: RouteKey, name: string) =>
  breadcrumbs(lang, [[name, path(key, lang)]]);
