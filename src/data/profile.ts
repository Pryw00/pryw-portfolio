import type { Lang } from "../i18n/ui";

const shared = {
  name: "Wilson Yépez",
  handle: "@prywdev",
  /** Previous handles, kept as aliases so search engines and AI tie them to the same person */
  formerHandles: ["@Pryw00"],
  location: "Quito, Ecuador",
  contact: {
    email: "prywdev@gmail.com",
    phone: "+593 97 883 3504",
    linkedin: "https://linkedin.com/in/prywdev",
    github: "https://github.com/prywdev",
    youtube: "https://www.youtube.com/@prywdev",
    twitch: "https://www.twitch.tv/prywdev",
    instagram: "https://www.instagram.com/pryw.dev",
    facebook: "https://www.facebook.com/pryw.dev",
  },
  skills: [
    "Java",
    "Unity 3D",
    "PHP",
    "WordPress",
    "CSS",
    "C#",
    "HTML",
    "Godot",
    "Podman/Docker",
    "JavaScript",
    "TypeScript",
    "SQL",
    "Firebase",
    "ScriptCase",
    "Astro",
  ],
};

const localized = {
  es: {
    title:
      "Ingeniero en Sistemas Computacionales · Magíster en Computación · Experto en Ciberseguridad",
    tagline: "Tech Web Alchemist",
    bio: "Desarrollador web, tech alquimista y gamer. Escribo código para crear plataformas de impacto, innovadoras e intuitivas. He creado soluciones frescas y eficientes para gobiernos, empresas, políticos, galerías de arte, artistas, fundaciones y restaurantes.",
    education: [
      {
        degree: "Magíster en Computación con mención en Seguridad Informática",
        institution: "Universidad Técnica del Norte",
        period: "05/2022 – 05/2023",
      },
      {
        degree: "Ingeniería en Sistemas Computacionales",
        institution: "Universidad Técnica del Norte",
        period: "03/2014 – 06/2020",
      },
    ],
    training: [
      {
        title: "Herdr: domina la terminal y tus agentes",
        platform: "Academia Hola Mundo",
        year: 2026,
      },
      {
        title: "Desarrollo con IA: Programa con Agentes",
        hours: 6,
        platform: "BIG school",
        year: 2026,
      },
      {
        title: "The Complete Cyber Security Course: Network Security",
        hours: 12.5,
        platform: "Udemy",
        year: 2026,
      },
      {
        title: "The Complete Cyber Security Course: Anonymous Browsing",
        hours: 13.5,
        platform: "Udemy",
        year: 2026,
      },
      {
        title: "TypeScript sin fronteras: guía definitiva",
        hours: 5.5,
        platform: "Udemy",
        year: 2025,
      },
      {
        title: "The Game Design and AI Master Class: Beginner to Expert",
        hours: 85,
        platform: "Udemy",
        year: 2025,
      },
      {
        title: "Aprenda Scriptcase desenvolvendo um Sistema Financeiro",
        hours: 30,
        platform: "Udemy",
        year: 2024,
      },
      {
        title: "The Complete Cyber Security Course: Hackers Exposed!",
        hours: 12,
        platform: "Udemy",
        year: 2024,
      },
      {
        title: "Organizador — Global Azure Bootcamp",
        hours: 30,
        platform: "Universidad Técnica del Norte",
        year: 2018,
      },
      {
        title: "1.er lugar — Concurso Interuniversitario de Programación",
        platform: "Universidad Técnica del Norte",
        year: 2015,
      },
    ],
    experience: [
      {
        role: "Coordinador de Soporte y Desarrollo Web",
        company: "Shaman Portal",
      },
      {
        role: "Especialista en Soporte Técnico y Web",
        company: "Fundación Kiru",
      },
      {
        role: "Administrador de Sistemas y Web",
        company: "Easy Español",
      },
      { role: "Web Master", company: "Ediciones de la Línea Imaginaria" },
      { role: "Analista de Sistemas", company: "GAD San Miguel de Ibarra" },
      { role: "Asesor Nivel 2", company: "Asamblea Nacional del Ecuador" },
    ],
  },
  en: {
    title: "Systems Engineer · M.Sc. in Computing · Cybersecurity Specialist",
    tagline: "Tech Web Alchemist",
    bio: "Web developer, tech alchemist and gamer. I write code to build high-impact, innovative and intuitive platforms. I have delivered fresh, efficient solutions for government institutions, corporations, politicians, art galleries, artists, foundations and restaurants.",
    education: [
      {
        degree: "M.Sc. in Computing, Information Security track",
        institution: "Universidad Técnica del Norte",
        period: "05/2022 – 05/2023",
      },
      {
        degree: "B.Eng. in Computer Systems Engineering",
        institution: "Universidad Técnica del Norte",
        period: "03/2014 – 06/2020",
      },
    ],
    training: [
      {
        title: "Herdr: Master the Terminal and Your Agents",
        platform: "Academia Hola Mundo",
        year: 2026,
      },
      {
        title: "AI Development: Programming with Agents",
        hours: 6,
        platform: "BIG school",
        year: 2026,
      },
      {
        title: "The Complete Cyber Security Course: Network Security",
        hours: 12.5,
        platform: "Udemy",
        year: 2026,
      },
      {
        title: "The Complete Cyber Security Course: Anonymous Browsing",
        hours: 13.5,
        platform: "Udemy",
        year: 2026,
      },
      {
        title: "TypeScript Without Borders: The Definitive Guide",
        hours: 5.5,
        platform: "Udemy",
        year: 2025,
      },
      {
        title: "The Game Design and AI Master Class: Beginner to Expert",
        hours: 85,
        platform: "Udemy",
        year: 2025,
      },
      {
        title: "Learn Scriptcase by Building a Financial System",
        hours: 30,
        platform: "Udemy",
        year: 2024,
      },
      {
        title: "The Complete Cyber Security Course: Hackers Exposed!",
        hours: 12,
        platform: "Udemy",
        year: 2024,
      },
      {
        title: "Organizer — Global Azure Bootcamp",
        hours: 30,
        platform: "Universidad Técnica del Norte",
        year: 2018,
      },
      {
        title: "1st place — Inter-University Programming Contest",
        platform: "Universidad Técnica del Norte",
        year: 2015,
      },
    ],
    experience: [
      {
        role: "Support & Web Development Coordinator",
        company: "Shaman Portal",
      },
      { role: "Technical Support & Web Specialist", company: "Fundación Kiru" },
      { role: "Systems & Web Administrator", company: "Easy Español" },
      { role: "Webmaster", company: "Ediciones de la Línea Imaginaria" },
      { role: "Systems Analyst", company: "Municipality of Ibarra (GAD)" },
      { role: "Level 2 Advisor", company: "National Assembly of Ecuador" },
    ],
  },
};

export type SocialIcon =
  | "github"
  | "linkedin"
  | "youtube"
  | "twitch"
  | "instagram"
  | "facebook";

/**
 * Public profiles, in display order: footer, menu, schema.org sameAs and llms.txt read this list.
 * `header: true` also shows the icon in the top bar, next to WhatsApp (Header.astro adds it).
 */
const socials: {
  label: string;
  href: string;
  icon: SocialIcon;
  header?: boolean;
}[] = [
  { label: "GitHub", href: shared.contact.github, icon: "github", header: true },
  { label: "LinkedIn", href: shared.contact.linkedin, icon: "linkedin", header: true },
  { label: "YouTube", href: shared.contact.youtube, icon: "youtube" },
  { label: "Instagram", href: shared.contact.instagram, icon: "instagram" },
  { label: "Twitch", href: shared.contact.twitch, icon: "twitch" },
  { label: "Facebook", href: shared.contact.facebook, icon: "facebook" },
];

export const getProfile = (lang: Lang) => ({
  ...shared,
  socials,
  ...localized[lang],
});
