export const SITE = {
  name: "Field",
  legalName: "Field Studio",
  tagline: "A design and engineering studio for products people remember.",
  email: "hello@fieldstudio.co",
  location: "Mumbai, India",
};

export const NAV_LINKS = [
  { label: "Work", href: "#portfolio" },
  { label: "Capabilities", href: "#services" },
  { label: "Studio", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export type Service = {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
};

export const SERVICES: Service[] = [
  {
    id: "product-design",
    index: "01",
    title: "Product Design",
    description:
      "Interfaces built around how people actually use software — not how it's organized internally. From early flows to high-fidelity systems.",
    tags: ["UX research", "Wireframes", "Design systems", "Prototyping"],
  },
  {
    id: "web-engineering",
    index: "02",
    title: "Web Engineering",
    description:
      "Fast, accessible front ends written by people who read the rendered HTML. React, Next.js, and a healthy distrust of unnecessary dependencies.",
    tags: ["Next.js", "TypeScript", "Performance", "Accessibility"],
  },
  {
    id: "brand-identity",
    index: "03",
    title: "Brand Identity",
    description:
      "Naming, type systems, and visual language that hold up across a product, not just a homepage. Built to survive contact with reality.",
    tags: ["Logo & mark", "Type systems", "Guidelines", "Art direction"],
  },
  {
    id: "growth-marketing",
    index: "04",
    title: "Growth Marketing",
    description:
      "Campaigns and landing pages measured by what they do, not what they look like. We ship, watch the numbers, and iterate quickly.",
    tags: ["Campaigns", "Landing pages", "Analytics", "A/B testing"],
  },
];

export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  image: string;
  size: "wide" | "tall" | "square";
};

export const PROJECTS: Project[] = [
  {
    id: "northbound",
    title: "Northbound",
    category: "Brand & Web",
    year: "2025",
    image: "/images/project-northbound.jpg",
    size: "wide",
  },
  {
    id: "loam",
    title: "Loam Skincare",
    category: "E-commerce",
    year: "2024",
    image: "/images/project-loam.jpg",
    size: "tall",
  },
  {
    id: "ferro",
    title: "Ferro Cycles",
    category: "Product Design",
    year: "2025",
    image: "/images/project-ferro.jpg",
    size: "square",
  },
  {
    id: "haven",
    title: "Haven Capital",
    category: "Web Platform",
    year: "2024",
    image: "/images/project-haven.jpg",
    size: "tall",
  },
  {
    id: "mono",
    title: "Mono Studio",
    category: "Identity",
    year: "2023",
    image: "/images/project-mono.jpg",
    size: "square",
  },
  {
    id: "current",
    title: "Current App",
    category: "Mobile & Web",
    year: "2025",
    image: "/images/project-current.jpg",
    size: "wide",
  },
];

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "X", href: "https://x.com" },
] as const;
