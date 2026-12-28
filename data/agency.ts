import type {
  CapabilityItem,
  NavLinkItem,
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
  email: "devcraftstudio.official@gmail.com",
  whatsappNumber: "+91 91423 28629",
  whatsappHref:
    "https://wa.me/919142328629?text=Hi%20DevCraft%20Studio%2C%20I%27d%20like%20to%20discuss%20a%20project.",
  linkedinHref: "https://www.linkedin.com",
  instagramHref: "https://www.instagram.com/devcraftstudio.official/",
  facebookHref: "https://www.facebook.com/profile.php?id=61598001776342",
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
      "We focus on what helps your business—saving staff time, getting more customers, and replacing messy spreadsheets.",
  },
  {
    title: "Easy to update & grow",
    description:
      "Everything is built cleanly so adding new pages, features, or team tools later is fast and hassle-free.",
  },
  {
    title: "Works on phone & desktop",
    description:
      "Every website and dashboard loads fast and looks sharp on mobile phones, tablets, and office computers.",
  },
  {
    title: "Clear, direct communication",
    description:
      "You talk directly to the people building your project—with weekly updates you can open and test yourself.",
  },
  {
    title: "Step-by-step delivery",
    description:
      "From design preview to final launch, you know what is being built and when it will be ready.",
  },
  {
    title: "Support after launch",
    description:
      "We don't disappear after launch. We stay available for updates, fixes, and new features whenever you need.",
  },
];

export const WORKING_PRINCIPLES: WorkingPrinciple[] = [
  {
    number: "01",
    title: "Honest work, zero fake claims",
    description:
      "No fake reviews or made-up numbers. The websites and business tools in our portfolio are real builds you can inspect yourself.",
  },
  {
    number: "02",
    title: "Talk directly to the builders",
    description:
      "No middlemen or sales layers. You work directly with the team designing and building your website or software.",
  },
  {
    number: "03",
    title: "Everything stays in your name",
    description:
      "Your domain, hosting, and source files belong 100% to you from day one—no hidden lock-ins.",
  },
  {
    number: "04",
    title: "Launch fast, expand anytime",
    description:
      "We launch what your business needs first so you can start using it quickly, then add more features as you grow.",
  },
];

export const ABOUT_COPY = {
  eyebrow: "About DevCraft Studio",
  headline: "We build websites and software that are easy to use.",
  intro:
    "DevCraft Studio helps business owners turn everyday work—and new ideas—into clean websites, online stores, and custom business tools.",
  mission:
    "Our goal is simple: build reliable websites and software that anyone on your team can use—without confusing tech jargon or surprise delays.",
  philosophy:
    "Good software shouldn't need a manual. We design clear screens, fast pages, and simple workflows so your staff and customers get things done effortlessly.",
  clientApproach:
    "Because we remain intentionally lean, every project receives senior attention from discovery through launch. We work in clear milestones, share real staging builds early, and stay beside you after release.",
};
