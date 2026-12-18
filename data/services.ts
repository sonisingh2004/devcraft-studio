import type { ServiceItem } from "@/types/agency";

export const SERVICES: ServiceItem[] = [
  {
    id: "custom-websites",
    index: "01",
    title: "Custom Website Development",
    shortSummary:
      "Fast, editorial-grade company websites designed around your positioning, conversion flow, and search visibility.",
    deliverables: [
      "Information architecture, wireframes, and bespoke UI design",
      "Responsive Next.js frontend with clean semantic HTML and structured SEO",
      "CMS or structured content setup so your team can publish updates easily",
      "Core Web Vitals optimization and analytics integration",
    ],
    problemsSolved:
      "Eliminates generic template websites that fail to explain what your business does, load slowly on mobile, or underperform when prospects evaluate your credibility.",
    whenYouNeedIt:
      "When your current site looks outdated, misrepresents your actual quality of work, or fails to turn inbound visitors into qualified inquiries.",
    typicalStack: ["Next.js", "TypeScript", "Tailwind CSS", "Headless CMS"],
  },
  {
    id: "full-stack-web-apps",
    index: "02",
    title: "Full Stack Web Applications",
    shortSummary:
      "End-to-end web software with authentication, relational databases, APIs, and multi-role workflows built to scale.",
    deliverables: [
      "Relational database modeling, API design, and role-based access control",
      "Clean, responsive application interfaces with predictable state management",
      "Third-party integrations (payments, email, webhooks, ERP/CRM APIs)",
      "Automated validation, error logging, and staging environments",
    ],
    problemsSolved:
      "Replaces disconnected spreadsheets, manual copy-pasting, and brittle off-the-shelf workarounds that break as transaction volume or team size grows.",
    whenYouNeedIt:
      "When your core business workflow requires custom rules, approvals, customer portals, or data structures that standard SaaS tools cannot accommodate.",
    typicalStack: ["Next.js App Router", "TypeScript", "PostgreSQL", "REST / GraphQL"],
  },
  {
    id: "saas-product-development",
    index: "03",
    title: "SaaS Product Development",
    shortSummary:
      "From initial MVP architecture to multi-tenant subscription platforms ready for onboarding paying customers.",
    deliverables: [
      "Multi-tenant data isolation, organization workspaces, and team invitations",
      "Subscription billing, tiered entitlements, and usage tracking",
      "Onboarding flows, transactional notifications, and user settings",
      "Modular codebase structured for rapid post-launch iteration",
    ],
    problemsSolved:
      "Helps founders avoid over-engineered rewrites or fragile prototypes that collapse once early adopters invite their teams and demand reliability.",
    whenYouNeedIt:
      "When launching a B2B or B2C software product—or productizing an internal methodology into a recurring-revenue platform.",
    typicalStack: ["Next.js", "PostgreSQL", "Stripe Billing", "TypeScript"],
  },
  {
    id: "ecommerce-solutions",
    index: "04",
    title: "E-commerce Solutions",
    shortSummary:
      "Custom B2C storefronts, B2B ordering portals, and multi-vendor marketplaces engineered for clarity and operational control.",
    deliverables: [
      "Catalog architecture, variant filtering, and fast product search",
      "Cart, checkout, tax/shipping logic, and payment gateway integration",
      "B2B quote requests (RFQ), tier pricing, and vendor order routing",
      "Inventory synchronization and fulfillment status tracking",
    ],
    problemsSolved:
      "Solves rigid platform fees, clunky checkout experiences, and complex B2B ordering rules that standard storefront themes struggle to handle.",
    whenYouNeedIt:
      "When off-the-shelf store builders limit your pricing tiers, catalog structure, vendor workflows, or brand presentation.",
    typicalStack: ["Next.js", "Stripe / Payment APIs", "PostgreSQL", "Search Indexing"],
  },
  {
    id: "admin-dashboards",
    index: "05",
    title: "Admin Panels & Dashboards",
    shortSummary:
      "Operational command centers that bring customer records, approvals, reporting, and financial workflows into one interface.",
    deliverables: [
      "High-density data tables with filtering, sorting, and CSV/PDF export",
      "Approval queues, audit trails, and granular staff permissions",
      "Operational KPI views and reconciliation summaries",
      "Keyboard-friendly workflows built for daily internal staff use",
    ],
    problemsSolved:
      "Removes blind spots across operations teams who otherwise jump between five tabs, email threads, and manual reports just to process daily requests.",
    whenYouNeedIt:
      "When internal staff spend hours reconciling orders, verifying accounts, managing payroll, or tracking fulfillment manually.",
    typicalStack: ["React", "TypeScript", "PostgreSQL", "Role-Based Auth"],
  },
  {
    id: "maintenance-modernization",
    index: "06",
    title: "Website Maintenance & Modernization",
    shortSummary:
      "Structured redesigns, legacy codebase upgrades, performance tuning, and dependable ongoing technical stewardship.",
    deliverables: [
      "UI/UX modernization and mobile responsiveness overhaul",
      "Framework, dependency, and security upgrades without downtime",
      "Core Web Vitals, accessibility, and SEO technical remediation",
      "Monthly retainer options for continuous improvements and monitoring",
    ],
    problemsSolved:
      "Rescues aging websites and web apps that have become slow, insecure, hard to edit, or visually dated compared to your market peers.",
    whenYouNeedIt:
      "When you already have a live digital product or website that needs careful modernization and a dependable engineering partner to maintain it.",
    typicalStack: ["Next.js", "TypeScript", "Performance Audits", "CI/CD"],
  },
];
