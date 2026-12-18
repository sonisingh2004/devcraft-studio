import type { ProjectCategory, ProjectConcept } from "@/types/agency";

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Enterprise Platforms",
  "FinTech & Operations",
  "Commerce & Marketplaces",
  "Digital Experiences",
];

export const PROJECTS: ProjectConcept[] = [
  {
    slug: "hr-management-system",
    title: "HR Management System",
    shortTitle: "HR & Workforce Suite",
    category: "Enterprise Platforms",
    classification: "Internal Platform Concept",
    tagline: "Unified employee directory, attendance tracking, leave approvals, and payroll workflows.",
    shortDescription:
      "An integrated human-resources and operations platform built to centralize employee records, attendance logs, leave requests, and monthly payroll preparation in one auditable administrative console.",
    overview:
      "Growing companies often manage personnel records across scattered spreadsheets, chat approvals for leave, and manual attendance exports before payroll runs. This platform concept unifies the complete employee lifecycle—from onboarding records and daily attendance verification to multi-step leave approvals and payroll ledger preparation.",
    problem:
      "HR teams and department managers lose days every month reconciling biometric or remote attendance logs, checking leave balances manually, and validating salary adjustments across disconnected files.",
    solution:
      "We designed a role-aware administrative platform with a structured employee database, rule-driven leave accrual, exception-flagged attendance summaries, and a repeatable payroll run checklist with role-gated approvals.",
    keyFeatures: [
      "Employee directory with department hierarchy, document vault, and role assignments",
      "Daily attendance tracking with late/overtime rules and exception review queue",
      "Leave management with balance calculation, blackout dates, and manager approval flow",
      "Payroll preparation workspace calculating gross pay, deductions, and payslip previews",
      "Executive administrative dashboard highlighting headcount, attendance health, and pending approvals",
    ],
    architectureNotes: [
      "Role-based access boundaries separating HR admins, finance reviewers, managers, and staff self-service.",
      "Immutable audit trail on salary structure edits and leave status transitions.",
      "Export-ready payroll summaries structured for accounting reconciliation.",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Role-Based Auth"],
    scopeTags: ["Employee Management", "Attendance", "Payroll", "Leave Management", "Admin Dashboard"],
    previewVariant: "hr",
    imageSrc: "/images/projects/hr-platform.jpg",
    imageAlt: "HR Management System interface displayed on a matte studio monitor",
    accentColor: "#2B3A8C",
  },
  {
    slug: "core-banking-management-system",
    title: "Core Banking Management System",
    shortTitle: "Core Banking Operations",
    category: "FinTech & Operations",
    classification: "Reference Architecture Concept",
    tagline: "Structured customer onboarding, account ledgers, transaction controls, and compliance workflows.",
    shortDescription:
      "A core banking and financial administration system concept covering KYC customer profiles, multi-account ledgers, maker-checker transaction approvals, and branch operations oversight.",
    overview:
      "Financial operations depend on strict data integrity, traceable state transitions, and clear separation of duties. This reference system models core customer management, deposit and loan account administration, teller operations, and compliance review queues inside a calm, high-clarity operations interface.",
    problem:
      "Legacy financial back-offices frequently suffer from cluttered screens, slow verification loops between front-office staff and compliance officers, and poor visibility into pending operational exceptions.",
    solution:
      "We architected a ledger-first interface structured around double-entry accountability, maker-checker approval workflows, KYC verification checklists, and instant customer-account relationship lookup.",
    keyFeatures: [
      "Customer master records with KYC document verification status and risk classification",
      "Account lifecycle management across savings, current, and term-deposit instruments",
      "Controlled banking operations with maker-checker dual authorization for high-value actions",
      "Real-time transaction journal with filtering by reference ID, channel, and settlement status",
      "Administrative workflow queues for account freezes, limit adjustments, and audit exports",
    ],
    architectureNotes: [
      "Idempotent transaction processing design with strict ledger balance invariants.",
      "Separation of initiation and authorization roles to enforce operational governance.",
      "High-contrast, low-fatigue tabular views engineered for long operational sessions.",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Double-Entry Ledger Design", "Audit Logging"],
    scopeTags: ["Customer Management", "Account Management", "Banking Operations", "Admin Workflows"],
    previewVariant: "banking",
    imageSrc: "/images/projects/core-banking.jpg",
    imageAlt: "Core Banking Management System interface displayed on a studio monitor",
    accentColor: "#1E3A5F",
  },
  {
    slug: "b2b-industrial-marketplace",
    title: "B2B Industrial Marketplace",
    shortTitle: "B2B Industrial Supply",
    category: "Commerce & Marketplaces",
    classification: "Internal Platform Concept",
    tagline: "Multi-vendor industrial procurement with RFQ quoting, tiered catalogs, and order settlement.",
    shortDescription:
      "A two-sided B2B industrial procurement platform connecting verified suppliers and enterprise buyers through structured product catalogs, Request-for-Quote (RFQ) negotiations, and milestone-tracked orders.",
    overview:
      "Industrial purchasing rarely resembles consumer checkout. Buyers compare technical specifications, request custom volume quotes, require internal purchase-order approvals, and track split shipments across vendors. This platform concept models that complete procurement loop.",
    problem:
      "Industrial buyers and distributors still rely heavily on PDFs, phone calls, and manual email threads for RFQs—causing slow quote turnaround, pricing errors, and zero centralized order visibility.",
    solution:
      "We designed a unified marketplace architecture featuring verified vendor storefronts, technical spec filtering, structured RFQ-to-quote comparison tables, purchase order generation, and payment milestone tracking.",
    keyFeatures: [
      "Buyer and vendor onboarding with business verification, tax IDs, and catalog permissions",
      "Specification-rich product listings with MOQ rules, volume tiers, and datasheet attachments",
      "End-to-end RFQ workflow allowing buyers to solicit, compare, and counter vendor quotes",
      "Order management supporting proforma invoices, PO references, and dispatch tracking",
      "Escrow and payment reconciliation dashboard for marketplace administrators",
    ],
    architectureNotes: [
      "Normalized catalog schema supporting varied technical attributes across industrial categories.",
      "State-machine-driven RFQ lifecycle from draft inquiry through negotiated award.",
      "Dedicated portals for Buyers, Vendors, and Marketplace Operations.",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Payment Webhooks", "Search & Faceting"],
    scopeTags: ["Buyer & Vendor Portals", "Product Listings", "RFQ Workflows", "Orders & Payments"],
    previewVariant: "marketplace",
    imageSrc: "/images/projects/b2b-marketplace.jpg",
    imageAlt: "B2B Industrial Marketplace interface displayed on a laptop over warm stone",
    accentColor: "#2B3A8C",
  },
  {
    slug: "tourism-platform",
    title: "Tourism Platform",
    shortTitle: "Regional Tourism Guide",
    category: "Digital Experiences",
    classification: "Independent Product Concept",
    tagline: "Editorial destination discovery, cultural itineraries, and interactive district exploration.",
    shortDescription:
      "A curated destination discovery and regional travel platform enabling visitors to explore districts interactively, browse verified heritage and hospitality listings, and plan multi-day itineraries.",
    overview:
      "Travelers researching regional destinations often encounter fragmented municipal pages or generic review aggregators that miss local character. This concept pairs editorial storytelling with structured district exploration, seasonal guidance, and fast mobile discovery.",
    problem:
      "Regional tourism boards and hospitality operators struggle to present diverse districts, local culture, and practical travel logistics in one fast, visually compelling, easily navigable experience.",
    solution:
      "We crafted an editorial-first web platform centered around an interactive district explorer, curated experience categories, accessible travel advisories, and structured itineraries optimized for mobile travelers.",
    keyFeatures: [
      "Interactive district exploration allowing visitors to filter regions by terrain, culture, and travel season",
      "Editorial destination guides with verified transit notes, timings, and nearby points of interest",
      "Curated thematic routes for heritage walks, culinary stops, and nature trails",
      "Structured directory for local guides, stays, and cultural events with fast search",
      "Performance-tuned media architecture built for high visual fidelity on cellular connections",
    ],
    architectureNotes: [
      "Static-first page generation paired with lightweight client filtering for instant district switching.",
      "Clean semantic metadata and structured schema markup for travel search discoverability.",
      "Accessible map and directory fallbacks ensuring keyboard and screen-reader usability.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Interactive SVG Maps", "SEO Schema"],
    scopeTags: ["Destination Discovery", "Tourism Information", "Interactive District Exploration"],
    previewVariant: "tourism",
    imageSrc: "/images/projects/tourism-platform.jpg",
    imageAlt: "Regional Tourism Platform interface displayed across desktop and mobile screens",
    accentColor: "#1F5E5B",
  },
  {
    slug: "cloud-kitchen-management-platform",
    title: "Cloud Kitchen Management Platform",
    shortTitle: "Cloud Kitchen Operations",
    category: "Commerce & Marketplaces",
    classification: "Internal Platform Concept",
    tagline: "Direct online ordering, multi-brand kitchen dispatch, and live delivery coordination.",
    shortDescription:
      "An operational commerce platform built for cloud kitchens to run direct brand storefronts, route incoming orders to kitchen stations, and coordinate courier dispatch without third-party commission leakage.",
    overview:
      "Multi-brand cloud kitchens face intense margin pressure when relying solely on aggregator apps while juggling separate tablets per virtual brand. This platform concept brings direct ordering, unified kitchen order queues, and delivery handoff into one cohesive system.",
    problem:
      "Kitchen staff waste time manually re-keying orders across multiple brand tablets, while operators lose direct customer relationships and struggle to track prep-to-dispatch bottlenecks.",
    solution:
      "We designed a unified direct-ordering storefront and kitchen operations hub supporting multi-brand menus, real-time kitchen ticket sequencing, preparation timers, and courier assignment tracking.",
    keyFeatures: [
      "Mobile-first online ordering storefront with menu modifiers, combos, and scheduled slots",
      "Unified Kitchen Display & Order Management board grouping tickets by prep station",
      "Automated status progression from order confirmation through prep, packing, and dispatch",
      "Delivery zone configuration, rider assignment, and live customer order-status tracking",
      "Menu availability toggles and kitchen capacity throttling during peak hours",
    ],
    architectureNotes: [
      "Low-latency order queue layout prioritizing legibility in busy kitchen environments.",
      "Shared inventory/ingredient availability model across multiple virtual kitchen brands.",
      "Clean separation between customer checkout storefront and internal kitchen console.",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Real-Time Order Queues", "Stripe"],
    scopeTags: ["Online Ordering", "Order Management", "Delivery Coordination"],
    previewVariant: "kitchen",
    imageSrc: "/images/projects/cloud-kitchen.jpg",
    imageAlt: "Cloud Kitchen Management Platform storefront and dispatch queue displays",
    accentColor: "#7A3E26",
  },
];

export function getProjectBySlug(slug: string): ProjectConcept | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
