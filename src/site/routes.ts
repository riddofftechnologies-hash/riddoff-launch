import { products, modules, services, studies, sectors, courses } from "./data";

export const origin = "https://www.riddoff.com";
const rabos = "/products/riddoff-erp";
export const redirects: Record<string, string> = {
  "/rabos": rabos,
  "/control": "/products/riddoff-control",
  "/careers": "/academy",
};
type Family =
  | "Overview"
  | "Products"
  | "RABOS modules"
  | "Services"
  | "Projects"
  | "Industries"
  | "Academy"
  | "Company"
  | "Utility";
export interface SitePage {
  id: string;
  name: string;
  path: string;
  group: Family;
  description: string;
  image: string;
}
const make = (
  id: string,
  name: string,
  path: string,
  group: Family,
  description: string,
  image = "/art/lake.webp",
): SitePage => ({ id, name, path, group, description, image });
export function photoURL(id: string) {
  const item = [...sectors, ...services].find((row) => row.id === id);
  return "/art/" + (item?.art ?? id) + ".webp";
}
export const pages: SitePage[] = [
  make(
    "home",
    "Home",
    "/",
    "Overview",
    "Riddoff Technologies builds AI products and custom software for business operations, software teams and fitness communities.",
  ),
  make(
    "products",
    "Products",
    "/products",
    "Overview",
    "Explore RABOS, ICE, Riddoff Control and MVBYOND. See what each product does, who it helps and how to get started.",
  ),
  make(
    "services",
    "Services",
    "/services",
    "Overview",
    "Commission custom software, AI agents, business system implementations, data reporting, 3D websites and cloud integrations.",
    "/art/studio.webp",
  ),
  make(
    "work",
    "Projects",
    "/work",
    "Overview",
    "Explore Riddoff project studies in admissions, café ordering, emergency coordination, experience gifting and property experiences.",
    "/art/chaiqr.webp",
  ),
  make(
    "solutions",
    "Solutions",
    "/solutions",
    "Overview",
    "Find a starting point for stock discrepancies, slow quotations, missing follow-ups and software release approvals.",
  ),
  make(
    "industries",
    "Industries",
    "/industries",
    "Overview",
    "See how Riddoff approaches retail, manufacturing, services, fitness, education, hospitality and real estate.",
    "/art/rabos.webp",
  ),
  make(
    "platforms",
    "Platforms",
    "/platforms",
    "Overview",
    "See how automation, AI systems, analytics and infrastructure fit into a Riddoff project.",
    "/art/ice.webp",
  ),
  ...products.map((x) =>
    make(
      x.id,
      x.name,
      x.id === "rabos"
        ? rabos
        : "/products/" + (x.id === "control" ? "riddoff-control" : x.id),
      "Products",
      x.desc,
      photoURL(x.id),
    ),
  ),
  ...modules.map((x) =>
    make(
      x.id,
      x.name,
      rabos + "/" + x.id,
      "RABOS modules",
      x.desc,
      "/art/chair.webp",
    ),
  ),
  ...services.map((x) =>
    make(
      x.id,
      x.name,
      "/services/" + (x.id === "erp" ? "implementation" : x.id),
      "Services",
      x.desc,
      photoURL(x.id),
    ),
  ),
  ...studies.map((x) =>
    make(
      x.id,
      x.name,
      "/work/" + (x.id === "fouru" ? "4u" : x.id),
      "Projects",
      x.desc,
      photoURL(x.id),
    ),
  ),
  ...sectors.map((x) =>
    make(
      x.id,
      x.name,
      "/industries/" + x.id,
      "Industries",
      x.desc,
      photoURL(x.id),
    ),
  ),
  make(
    "company",
    "Company",
    "/company",
    "Company",
    "Meet Riddoff Technologies, an India-based software company building its own products and custom applications for businesses.",
    "/art/studio.webp",
  ),
  make(
    "jobs",
    "Careers",
    "/company/careers",
    "Company",
    "Introduce yourself to Riddoff for future engineering, product design and software implementation opportunities.",
    "/art/studypro.webp",
  ),
  make(
    "contact",
    "Contact",
    "/contact",
    "Company",
    "Request a product demo, discuss a custom software project or ask about Riddoff Academy.",
  ),
  make(
    "academy",
    "Academy",
    "/academy",
    "Academy",
    "Choose from six practical AI bootcamps, six self-paced courses and the Applied AI masterclass.",
    "/art/studypro.webp",
  ),
  make(
    "masterclass",
    "Applied AI masterclass",
    "/masterclass",
    "Academy",
    "Compare the Operator, Engineer and Architect tracks and ask Riddoff about the next Applied AI cohort.",
  ),
  ...courses.map((c) =>
    make(c.id, c.name, "/courses/" + c.id, "Academy", c.desc, c.img),
  ),
  make(
    "engine",
    "Responsive Engine",
    "/responsive-engine",
    "Utility",
    "Test a live example of responsive layouts and typography at different screen widths.",
  ),
  make(
    "missing",
    "Page not found",
    "/404",
    "Utility",
    "Find products, projects, services and courses from Riddoff Technologies.",
  ),
];
export const byId: Record<string, SitePage> = Object.fromEntries(
  pages.map((p) => [p.id, p]),
);
export const normalPath = (path: string) => path.replace(/\/+$/, "") || "/";
export function pageAt(path: string) {
  const key = normalPath(path);
  return pages.find((p) => p.path === (redirects[key] ?? key)) ?? byId.missing;
}
export const titleFor = (p: SitePage) =>
  p.id === "home"
    ? "Riddoff Technologies — AI products & custom software"
    : p.name +
      (p.group === "RABOS modules" ? " | RABOS" : "") +
      " | Riddoff Technologies";
