import type {
  CapabilityItem,
  NavLinkItem,
  ProcessStep,
  StrengthItem,
  WorkingPrinciple,
} from "@/types/agency";

export const SITE_CONFIG = {
  name: "DevCraft Studio",
  legalName: "DevCraft Studio",
  tagline: "Custom web applications, business platforms, and dependable digital engineering.",
  description:
    "Boutique software development studio designing and engineering custom business websites, full-stack web applications, SaaS platforms, e-commerce systems, and operational dashboards.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://devcraftstudio.example",
  email: "hello@devcraftstudio.example",
  whatsappNumber: "+91 91423 28629",
  whatsappHref:
    "https://wa.me/919142328629?text=Hi%20DevCraft%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  linkedinHref: "https://www.linkedin.com",
  location: "Remote-first engineering studio serving businesses worldwide",
  responseSla: "Within 1 business day",
  copyrightYear: 2026,
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/#process" },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    index: "01",
    title: "Web Applications",
    description:
      "Full-stack web software built with clean data models, role-based access, and responsive interfaces tailored to real workflows.",
    focusAreas: ["Next.js & React", "Role-based workflows", "API integrations"],
  },
  {
    index: "02",
    title: "Business Platforms",
    description:
      "Internal portals, operational dashboards, and multi-department tools that replace fragile spreadsheets and disconnected utilities.",
    focusAreas: ["Admin consoles", "Approval pipelines", "Reporting & audit logs"],
  },
  {
    index: "03",
    title: "E-commerce",
    description:
      "Storefronts, B2B ordering portals, and vendor marketplaces engineered for catalog clarity, checkout reliability, and inventory control.",
    focusAreas: ["B2B & B2C catalogs", "RFQ & order flows", "Payment orchestration"],
  },
  {
    index: "04",
    title: "Custom Software",
    description:
      "Bespoke SaaS products and business automation systems designed from first principles around your domain rules and growth trajectory.",
    focusAreas: ["SaaS architecture", "Process automation", "Legacy modernization"],
  },
];

export const WHY_CHOOSE_US: StrengthItem[] = [
  {
    title: "Business-first development",
    description:
      "Every technical choice starts with operational impact—reducing manual effort, clarifying customer journeys, and supporting revenue rather than chasing trends.",
  },
  {
    title: "Clean, maintainable architecture",
    description:
      "Typed APIs, modular components, and clear documentation so your internal team or future engineers can extend the system without friction.",
  },
  {
    title: "Responsive user experiences",
    description:
      "Interfaces designed for clarity across desktop workstations, tablets on the shop floor, and mobile devices—with fast initial loads and accessible controls.",
  },
  {
    title: "Transparent communication",
    description:
      "Direct access to the people designing and writing your software, with weekly working demos, honest trade-offs, and clear scope tracking.",
  },
  {
    title: "Structured development process",
    description:
      "From requirement discovery and wireframes to staging verification and release checklists, every milestone has defined deliverables.",
  },
  {
    title: "Reliable post-launch support",
    description:
      "Software does not end at deployment. We stay available for dependency updates, performance tuning, security patches, and iterative feature releases.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Requirements",
    summary:
      "We map your business goals, user roles, edge cases, and existing tools to define a clear technical scope before writing code.",
    output: "Scope brief & architecture plan",
  },
  {
    number: "02",
    title: "Planning & UI/UX Design",
    summary:
      "We establish information architecture, key user flows, and a cohesive visual system through wireframes and interactive UI prototypes.",
    output: "Flows, wireframes & UI direction",
  },
  {
    number: "03",
    title: "Development",
    summary:
      "Iterative full-stack engineering in focused milestones—building frontend interfaces, backend APIs, and database schemas in parallel.",
    output: "Staging builds & milestone reviews",
  },
  {
    number: "04",
    title: "Testing & Quality Assurance",
    summary:
      "Cross-device responsiveness checks, validation of permissions and edge cases, accessibility review, and Core Web Vitals verification.",
    output: "QA sign-off & launch readiness",
  },
  {
    number: "05",
    title: "Deployment & Launch",
    summary:
      "Production environment setup, domain and SSL configuration, monitoring hooks, and a controlled release with zero guesswork.",
    output: "Live production system & handover",
  },
  {
    number: "06",
    title: "Ongoing Support",
    summary:
      "Post-launch monitoring, bug resolution, security updates, and structured enhancements as your business requirements evolve.",
    output: "Maintenance & roadmap iterations",
  },
];

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    number: "01",
    title: "Honest representation over inflated claims",
    description:
      "We do not publish fabricated client counts, synthetic testimonials, or exaggerated metrics. The systems showcased in our portfolio are clearly labeled for what they are: working internal platforms and reference architectures.",
  },
  {
    number: "02",
    title: "You work directly with the builders",
    description:
      "No account-manager telephone game. The engineers and designers scoping your application are the same people structuring the database, building the UI, and shipping to production.",
  },
  {
    number: "03",
    title: "Full code & infrastructure ownership",
    description:
      "Your repositories, cloud accounts, domains, and design files remain in your name from day one—documented cleanly so you are never locked into a vendor.",
  },
  {
    number: "04",
    title: "Pragmatic scope & predictable delivery",
    description:
      "We help you ship the essential core first, validate it with real users or staff, and expand methodically instead of over-engineering unused features.",
  },
];

export const ABOUT_COPY = {
  eyebrow: "About DevCraft Studio",
  headline: "A focused engineering studio built for businesses that value craft and clarity.",
  intro:
    "DevCraft Studio is an independent software development studio partnering with founders, operations teams, and growing companies to design and build dependable web software.",
  mission:
    "Our mission is straightforward: translate complex business workflows into calm, durable digital products—without agency bloat, vague timelines, or disposable code.",
  philosophy:
    "We believe good software feels obvious to the person using it and predictable to the team maintaining it. That means choosing proven technologies, writing structured TypeScript, designing readable interfaces, and keeping communication candid at every stage.",
  clientApproach:
    "Because we remain intentionally lean, every project receives senior attention from discovery through launch. We work in clear milestones, share real staging builds early, and stay beside you after release.",
};
