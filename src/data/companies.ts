import type { Company } from "@/types";

export const companies: Company[] = [
  {
    id: "c-northwind",
    slug: "northwind-labs",
    name: "Northwind Labs",
    logoLetter: "N",
    industry: "Cloud & Data",
    size: "501–1,000",
    hq: "Seattle, WA",
    description:
      "Northwind builds observability and data platforms for teams that need reliability at scale. We ship weekly, invest in mentorship, and keep meetings boring on purpose.",
    website: "https://example.com/northwind",
    founded: 2014,
  },
  {
    id: "c-vertex",
    slug: "vertex-health",
    name: "Vertex Health",
    logoLetter: "V",
    industry: "Healthtech",
    size: "201–500",
    hq: "Boston, MA",
    description:
      "Vertex Health connects care teams with realtime clinical data. Our stack is TypeScript end-to-end; we care deeply about accessibility and patient privacy.",
    website: "https://example.com/vertex",
    founded: 2018,
  },
  {
    id: "c-orbit",
    slug: "orbit-payments",
    name: "Orbit Payments",
    logoLetter: "O",
    industry: "Fintech",
    size: "1,001–5,000",
    hq: "San Francisco, CA",
    description:
      "Orbit powers global payment flows for marketplaces. We are SOC2-ready, API-first, and obsessive about latency and fraud prevention.",
    website: "https://example.com/orbit",
    founded: 2012,
  },
  {
    id: "c-cedar",
    slug: "cedar-robotics",
    name: "Cedar Robotics",
    logoLetter: "C",
    industry: "Industrial",
    size: "51–200",
    hq: "Austin, TX",
    description:
      "Cedar designs autonomous systems for logistics yards. You'll work with hardware-in-the-loop sims, safety-critical software, and a world-class controls team.",
    website: "https://example.com/cedar",
    founded: 2020,
  },
  {
    id: "c-meridian",
    slug: "meridian-media",
    name: "Meridian Media",
    logoLetter: "M",
    industry: "Media & Streaming",
    size: "2,000+",
    hq: "New York, NY",
    description:
      "Meridian streams live sports and originals to millions. Our platform team tackles concurrency, personalization, and content delivery at edge scale.",
    website: "https://example.com/meridian",
    founded: 2006,
  },
  {
    id: "c-lumen",
    slug: "lumen-education",
    name: "Lumen Education",
    logoLetter: "L",
    industry: "EdTech",
    size: "201–500",
    hq: "Denver, CO",
    description:
      "Lumen helps districts run learning programs that scale. We build products for teachers, students, and administrators—with inclusive design at the core.",
    website: "https://example.com/lumen",
    founded: 2016,
  },
];

export function getCompanyBySlug(slug: string): Company | undefined {
  return companies.find((c) => c.slug === slug);
}

export function getCompanyById(id: string): Company | undefined {
  return companies.find((c) => c.id === id);
}
