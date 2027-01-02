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
    imageSrc: "/images/projects/hrms-dashboard.jpg",
    imageAlt: "HR Management System operations dashboard showing active employees, attendance tracking, leave/WFH approvals, and payroll readiness",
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
    imageSrc: "/images/projects/core-banking-dashboard.jpg",
    imageAlt: "Core Banking Management System operations dashboard displaying cashflow summary, deposit book composition, loan book, and maker-checker approval queues",
    accentColor: "#1E3A5F",
  },
  {
    slug: "compliance-management-system",
    title: "Compliance Management System",
    shortTitle: "Compliance & Licensing",
    category: "Enterprise Platforms",
    classification: "Product Showcase",
    tagline: "Multi-entity unit licensing, approval tracking, expiry monitoring, and regulatory audit readiness.",
    shortDescription:
      "An enterprise compliance and licensing operations platform built to track statutory approvals across multiple companies, states, and operating units with real-time renewal and overdue task alerts.",
    overview:
      "Multi-location businesses managing dozens of statutory licences across subsidiaries and states struggle when renewals and inspection tasks live in scattered spreadsheets. This system centralizes unit status, licence coverage, company-level approval rings, and upcoming expiry alerts in one operational command center.",
    problem:
      "Compliance and legal teams often discover expired licences or overdue filings too late because unit-level status, pending authority applications, and subsidiary tracking are fragmented across regional trackers.",
    solution:
      "We engineered a multi-entity compliance dashboard with state and company filters, approval completion meters, stage breakdowns (approved, applied, ready to apply, expired), and an action queue highlighting overdue tasks.",
    keyFeatures: [
      "Multi-company and state-level filtering across operating units (open, closed, planned)",
      "Licence lifecycle tracking across 14+ statutory licence categories",
      "Approval meters and company-wise completion rings for executive oversight",
      "Automated alerts for expiring licences (30-day window) and overdue compliance tasks",
      "Centralized task queue separating ready-to-apply, under-process, and expired records",
    ],
    architectureNotes: [
      "Hierarchical entity model mapping parent group, subsidiary companies, and physical units.",
      "Pre-aggregated status rollups enabling instant filtering across states and licence types.",
      "Audit-friendly status transitions for internal compliance reviews.",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Role-Based Auth"],
    scopeTags: ["Licence Tracking", "Multi-Entity Rollups", "Expiry Alerts", "Operations Dashboard"],
    previewVariant: "compliance",
    imageSrc: "/images/projects/compliance-dashboard.jpg",
    imageAlt: "Compliance Management System dashboard showing unit status, licence approval meters, and company-level compliance rings",
    accentColor: "#1D4ED8",
  },
  {
    slug: "eduodisha-education-platform",
    title: "EduOdisha — Education Discovery Platform",
    shortTitle: "EduOdisha",
    category: "Digital Experiences",
    classification: "Product Showcase",
    tagline: "College comparison, course & exam discovery, scholarship lookup, and student counselling workflows.",
    shortDescription:
      "A regional higher-education discovery platform enabling students to search and compare colleges, explore courses, entrance exams, and scholarships, and request personalized counselling.",
    overview:
      "Students and parents navigating admissions across engineering, management, medical, and degree programs often sift through outdated PDFs and fragmented portals. EduOdisha brings verified college profiles, side-by-side comparison tools, exam cutoff guides, scholarship directories, and counselling intake into one fast, accessible web platform.",
    problem:
      "Prospective applicants struggle to compare tuition, cutoffs, course eligibility, and scholarship criteria across regional colleges without running into cluttered, ad-heavy aggregator sites.",
    solution:
      "We built a search-first discovery platform with tabbed search across colleges, courses, exams, and scholarships, structured comparison workflows, popular cutoff shortcuts, and direct counselling requests.",
    keyFeatures: [
      "Unified multi-entity search across colleges, courses, entrance exams, and scholarships",
      "Side-by-side college comparison views covering programs, rankings, and admissions",
      "Quick-filter discovery tags for regional entrance exams (OJEE, NEET) and degree tracks",
      "Scholarship directory and editorial admission guides with clean categorization",
      "Student counselling inquiry workflow with bilingual support and mobile-first layout",
    ],
    architectureNotes: [
      "Structured relational taxonomy linking colleges, degrees, exams, and eligibility criteria.",
      "Fast client-assisted search indexing paired with SEO-friendly static/ISR college pages.",
      "Clean, low-clutter presentation designed for mobile students across varying bandwidths.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Search & Filtering", "SEO Architecture"],
    scopeTags: ["College Discovery", "Comparison Engine", "Exam & Cutoff Guides", "Scholarships"],
    previewVariant: "education",
    imageSrc: "/images/projects/eduodisha-platform.jpg",
    imageAlt: "EduOdisha education discovery platform homepage featuring tabbed search across colleges, courses, exams, and scholarships",
    accentColor: "#15803D",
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
    imageSrc: "/images/projects/tourism-odisha.jpg",
    imageAlt: "Odisha Vacations regional tourism platform homepage featuring coastal destination photography and heritage exploration navigation",
    accentColor: "#1F5E5B",
  },
    {
    slug: "little-tin-bakery-website",
    title: "Artisan Bakery & Custom Cake Website",
    shortTitle: "Little Tin Bakehouse",
    category: "Commerce & Marketplaces",
    classification: "Self-built Demo",
    tagline: "Browse daily bakes, switch Cream & Cocoa themes, and request custom cakes.",
    shortDescription:
      "A self-built artisan bakery website demo featuring daily small-batch bakes, Cream and Cocoa theme modes, celebration cake inquiries, and an interactive order flow.",
    overview:
      "Little Tin Bakery is a bakery website demo where visitors can browse daily cakes, cookies, and bread, switch between Cream and Cocoa themes, and submit custom celebration cake requests.",
    problem:
      "Local bakeries often rely on scattered WhatsApp messages and PDF menus, making it hard for customers to see available bakes and request custom cakes.",
    solution:
      "The site organizes daily bakes, pricing, and celebration cake requests into a warm, mobile-friendly storefront with Cream and Cocoa themes.",
    keyFeatures: [
      "Browse daily small-batch cakes, cookies, and breads",
      "Switch between Cream and Cocoa visual themes",
      "Submit custom celebration cake requests",
      "Pick delivery or pickup dates from the calendar",
      "Mobile-first storefront designed for quick browsing",
    ],
    architectureNotes: [
      "Menu items, custom cake inquiries, and date selection are structured for easy updates.",
      "Built for fast loading and smooth browsing on mobile phones and desktops.",
    ],
    technologies: ["Online Storefront", "Custom Orders", "Mobile First"],
    scopeTags: ["Bakery Storefront", "Custom Cakes", "Order Requests"],
    previewVariant: "bakery",
    imageSrc: "/images/projects/little-tin-bakery.jpg",
    imageAlt: "Little Tin Bakery homepage showing Cream and Cocoa theme toggle and baked goods",
    accentColor: "#8C2D46",
    liveDemoUrl: "https://bakery.devcraftstudio.in/",
  },

  {
    slug: "interactive-3d-cafe-website",
    title: "Interactive 3D Café Website",
    shortTitle: "Monsoon Cup Café",
    category: "Digital Experiences",
    classification: "Self-built Demo",
    tagline: "Explore drinks, see menu prices, and try the table request form.",
    shortDescription:
      "A self-built café website demo with a rotating 3D coffee cup, animated drinks, a menu with prices, and a table request form.",
    overview:
      "Monsoon Cup is a café website demo where visitors can explore the menu, interact with a 3D coffee cup, and try a table request form.",
    problem:
      "Café visitors want to check prices and see how to request a table before making plans.",
    solution:
      "The site brings the menu and table request form together, with an interactive drink preview that reflects the café’s atmosphere.",
    keyFeatures: [
      "Drag to rotate and tilt the 3D coffee cup",
      "Choose drinks and watch the pour animation",
      "Browse menu items and prices",
      "Switch between light and dark modes",
      "Try the table request form",
    ],
    architectureNotes: [
      "The page keeps menu prices and table requests separate from the optional 3D interaction.",
      "The layout adapts to mobile and desktop screens.",
    ],
    technologies: ["3D Web"],
    scopeTags: ["Interactive Drinks", "Menu & Pricing", "Table Requests"],
    previewVariant: "cafe",
    imageSrc: "/images/projects/interactive-3d-cafe.jpg",
    imageAlt: "Monsoon Cup Café homepage with a 3D coffee cup beside the menu and table request links",
    accentColor: "#A65536",
    liveDemoUrl: "https://cafe.devcraftstudio.in",
  },
    {
    slug: "cloud-kitchen-management-platform",
    title: "Cloud Kitchen Management Platform",
    shortTitle: "Cloud Kitchen Operations",
    category: "Commerce & Marketplaces",
    classification: "Self-built Demo",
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
