export * from "../constants/routes";

// ─── COMPANY & CONTACT DETAILS ───────────────────────────────────────────────
export const companyContact = {
  name: "Megovista HR Solutions",
  shortName: "Megovista",
  tagline: "People. Connect. Grow.",
  phone: "+91 70104 13915",
  phoneRaw: "7010413915",
  email: "megovista@gmail.com",
  address: "No. 25/11, Jamal Sowcar Street, Old Washermenpet, Chennai - 600021",
  city: "Chennai",
  state: "Tamil Nadu",
  pincode: "600021",
  googleMapsUrl: "https://maps.google.com/?q=No.+25/11,+Jamal+Sowcar+Street,+Old+Washermenpet,+Chennai+-+600021",
  whatsappUrl: "https://wa.me/917010413915?text=Hello%20Megovista%2C%20I%20am%20interested%20in%20your%20HR%20and%20compliance%20services.",
  workingHours: "Monday – Saturday: 9:30 AM – 6:30 PM",
}

// ─── INTRO LOADER (typography-only wordmark) ────────────────────────────────
export const introContent = {
  wordmark: "MEGOVISTA",
  ariaLabel: "Megovista HR Solutions",
}

// ─── SERVICES BENTO CARD FIGURES (descriptive, no guarantees) ───────────────
export const bentoFigures = {
  socialSecurity: { value: "Pre-15th", note: "Monthly ECR cycle" },
  payroll: { value: "Forms A–E", note: "Statutory registers" },
  development: { platforms: ["Web", "iOS", "Android"] },
  marketing: {
    channels: ["SEO", "Social", "Ads", "Email"],
    funnel: ["Awareness", "Engagement", "Enquiries"],
  },
}

export type ServiceBentoVisual =
  | "analytics"
  | "dashboard"
  | "collaboration"
  | "automation"
  | "integration"
  | "security"
  | "devices"
  | "growth"

export interface ServiceBentoItem {
  label: string
  title: string
  description: string
  visual: ServiceBentoVisual
  colSpan?: number
  rowSpan?: number
}

// ─── SERVICES BENTO GRID (rendered by components/bento/EnterpriseBento) ─────
export const servicesBentoItems: ServiceBentoItem[] = [
  {
    label: "Statutory Social Security",
    title: "EPFO & ESIC Governance",
    description: "Structured pre-15th monthly ECR filing protocol and UAN KYC validation designed to minimise compliance risks and penalties.",
    visual: "analytics",
  },
  {
    label: "Workforce Operations",
    title: "Multi-State Payroll & Registers",
    description: "Wage computations, TDS/PT withholdings, and statutory Labour Act registers (Forms A–E).",
    visual: "dashboard",
  },
  {
    label: "Workplace Safety & ICC",
    title: "POSH Committee & Legal Advisory",
    description: "Mandatory POSH policy drafting, senior external member appointment, bilingual staff sensitization workshops, and annual employer filings.",
    visual: "collaboration",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    label: "Ten-Day Onboarding",
    title: "From Audit to Autopilot Engine",
    description: "Structured 4-stage operational blueprint moving enterprise entities from diagnostic gap audit to steady, well-run compliance operations.",
    visual: "automation",
    colSpan: 2,
    rowSpan: 2,
  },
  {
    label: "Regulatory Liaison",
    title: "Department Portal Synchronization",
    description: "Streamlined coordination for EPFO, ESIC, GST, and applicable State Labour Department portals, supporting registrations, statutory filings, reconciliations and compliance tracking.",
    visual: "integration",
  },
  {
    label: "Global Credibility",
    title: "ISO 27001 & 9001 Certifications",
    description: "Professional support for ISO 9001 Quality Management and ISO/IEC 27001 Information Security Management implementation, documentation, internal audit preparation and certification coordination, along with POSH policy and Internal Committee setup assistance.",
    visual: "security",
  },
  {
    label: "Digital Products",
    title: "Website & Mobile App Development",
    description: "Responsive business websites, custom web applications, and iOS & Android mobile apps — designed, built, and maintained around how your teams and customers work.",
    visual: "devices",
    colSpan: 2,
  },
  {
    label: "Growth Marketing",
    title: "Digital Marketing & Brand Reach",
    description: "SEO, social media management, performance ads, and email campaigns planned around your audience, with clear monthly reporting on reach and enquiries.",
    visual: "growth",
    colSpan: 2,
  },
]

// ─── HERO SECTION CONTENT ───────────────────────────────────────────────────
export const heroContent = {
  badge: "Modern HR Operations & Statutory Governance",
  titlePrimary: "Precision HR & compliance,",
  titleAccent: "built for scale.",
  description:
    "Megovista connects end-to-end HR operations, statutory social security (EPFO, ESIC, GST, Labour Laws), and global certifications (ISO, ISMS, CMMI) into one seamless operating system designed to minimise compliance risks and penalties.",
  ctaPrimary: {
    label: "Explore Solutions",
    href: "#services",
  },
  ctaSecondary: {
    label: "Schedule Consultation",
    href: "#contact",
  },
  image: "/images/hero-modern-hr.jpg",
  metrics: [
    { value: "Pre-15th", label: "Monthly filing cycle across EPFO, ESIC & GST" },
    { value: "End-to-end", label: "Statutory filings managed under one roof" },
    { value: "11+", label: "Turnkey statutory & certification frameworks" },
    { value: "500+", label: "Workforce scalability — scaling with your growth" },
  ],
  // Compact scope strip shown in the hero's lower-left (descriptive, no guarantees)
  highlights: [
    { value: "EPFO · ESIC", label: "Social security filings" },
    { value: "Payroll", label: "Multi-state registers" },
    { value: "ISO · POSH", label: "Certification & workplace" },
  ],
  telemetryPills: [
    { label: "EPFO & ESIC Status", status: "Pre-15th Filing Protocol" },
    { label: "Liability Risk Review", status: "Sec 14B & 7Q Exposure Checks" },
  ],
}

// Legacy alias for compatibility
export const heroMetrics = heroContent.metrics;

// ─── SERVICES CONTENT (THE 4 CORE PILLARS) ──────────────────────────────────
export interface ServicePillar {
  id: string
  number: string
  title: string
  tagline: string
  description: string
  image?: string
  deliverables: string[]
  highlight: string
}

export const servicesContent = {
  eyebrow: "Core Capabilities",
  headingPrimary: "Precision HR & Compliance.",
  headingAccent: "Built for Scale.",
  title: "Six Pillars. One Partner.",
  subtitle:
    "Everything ambitious companies need — pristine regulatory governance, safe workplaces, enterprise credibility, and a digital presence built to grow with them.",
  deliverablesLabel: "Key Deliverables",
  ctaLabel: "Request scope details",
  pillars: [
    {
      id: "payroll-hr",
      number: "01",
      title: "HR & Payroll Operations",
      tagline: "Foundational People Infrastructure",
      description:
        "Full-cycle monthly payroll computation, tax structuring, attendance reconciliation, and central & state Labour Act registers (Forms A–E).",
      image: "/images/services-payroll.jpg",
      deliverables: [
        "End-to-end payroll processing & payslip generation",
        "Statutory Form A–E labour registers maintenance",
        "Employment contracts, offer letters & HR policies",
        "Payment of Gratuity Act computation & setup",
      ],
      highlight: "Verified at Every Step",
    },
    {
      id: "epfo-esic",
      number: "02",
      title: "Statutory Social Security",
      tagline: "EPFO & ESIC Administration",
      description:
        "Turnkey registration, Universal Account Number (UAN) generation, complete KYC seeding, and automated monthly ECR filings before the 15th.",
      image: "/images/services-compliance.jpg",
      deliverables: [
        "Fast-track EPFO & ESIC entity registration",
        "Timely monthly ECR returns filing",
        "UAN generation & Aadhaar/Bank KYC verification",
        "PF withdrawal, transfer & death claim assistance",
      ],
      highlight: "Pre-15th Protocol",
    },
    {
      id: "tax-registrations",
      number: "03",
      title: "Registrations & Tax Filings",
      tagline: "Entity Legality & Commercial Licenses",
      description:
        "Essential commercial licenses, state Shops and Commercial Establishments compliance, monthly GST filing, MSME/Udyam, and encrypted DSC tokens.",
      image: "/images/services-tax.jpg",
      deliverables: [
        "Shops & Commercial Establishments license",
        "MSME / Udyam registration & subsidy facilitation",
        "GST monthly/quarterly reconciliation & returns",
        "Class 3 encrypted Digital Signature Certificates (DSC)",
      ],
      highlight: "Multi-State Ready",
    },
    {
      id: "governance-audit",
      number: "04",
      title: "Governance & Certification",
      tagline: "Workplace Safety & Global Credibility",
      description:
        "Mandatory POSH compliance with external member appointment, employee sensitization, plus ISO 9001, ISO 27001 (ISMS), and CMMI appraisal readiness.",
      image: "/images/services-audit.jpg",
      deliverables: [
        "POSH Internal Complaints Committee (ICC) & external member",
        "Annual POSH employer report filing & staff workshops",
        "ISO 9001 (QMS) & ISO 27001 (ISMS) audit advisory",
        "CMMI maturity appraisal guidance for enterprise RFPs",
      ],
      highlight: "Enterprise RFP Advantage",
    },
    {
      id: "web-mobile",
      number: "05",
      title: "Website & Mobile Development",
      tagline: "Digital Products for Growing Businesses",
      description:
        "Responsive business websites, custom web applications, and iOS & Android apps — from discovery and UI/UX design to launch, hosting, and ongoing maintenance.",
      deliverables: [
        "Corporate & business websites (responsive, SEO-ready)",
        "Custom web applications & client/employee portals",
        "iOS & Android mobile app design and development",
        "Hosting, maintenance & post-launch support",
      ],
      highlight: "Design to Deployment",
    },
    {
      id: "digital-marketing",
      number: "06",
      title: "Digital Marketing",
      tagline: "Visibility, Reach & Enquiries",
      description:
        "Search engine optimisation, social media management, performance advertising, and email campaigns planned around your audience, with transparent monthly reporting.",
      deliverables: [
        "Search engine optimisation (SEO) & local listings",
        "Social media strategy, content & page management",
        "Google & Meta performance ad campaigns",
        "Email campaigns & monthly performance reports",
      ],
      highlight: "Measured Monthly",
    },
  ] as ServicePillar[],
}

// ─── PROCESS CONTENT (THE 4-STAGE BLUEPRINT) ────────────────────────────────
export interface BlueprintPhase {
  number: string
  timeframe: string
  title: string
  tagline: string
  description: string
  deliverables: string[]
}

export const processContent = {
  eyebrow: "The Blueprint",
  title: "From Audit to Autopilot in Four Phases",
  subtitle:
    "A transparent, milestone-driven roadmap that transforms complex HR processes into streamlined, efficient, and compliant workforce operations.",
  ctaLabel: "Get Started with Megovista",
  deliverablesHeading: "Phase Deliverables",
  assuranceBadgeLeft: "Section 14B / 7Q Risk Review",
  assuranceBadgeRight: "Proactive Compliance Support",
  standardBadge: "Megovista Standard",
  phases: [
    {
      number: "01",
      timeframe: "Days 1–3",
      title: "HR Audit & Gap Assessment",
      tagline: "Employee Records, Payroll, Attendance & Compliance Review",
      description:
        "We conduct an in-depth audit of employee records, payroll structures, attendance logs, and past PF, ESI, GST, and Labour filings to identify compliance gaps before department inspectors do.",
      deliverables: [
        "Comprehensive statutory compliance scorecard",
        "Section 14B / 7Q penalty exposure heatmap",
        "Executive rectification & transition blueprint",
        "Director liability & risk mitigation protocol",
      ],
    },
    {
      number: "02",
      timeframe: "Days 4–6",
      title: "HR Data Reconciliation & Process Setup",
      tagline: "KYC Cleansing & Credential Synchronization",
      description:
        "We cleanse historical employee records, resolve pending KYC rejections on government portals, update DSC credentials, and configure an automated statutory calendar.",
      deliverables: [
        "EPFO & ESIC portal reconciliation & KYC seeding",
        "Digital signature (DSC) authorization & token setup",
        "Automated compliance calendar with escalation triggers",
        "Designated Megovista relationship manager onboarding",
      ],
    },
    {
      number: "03",
      timeframe: "Days 7–9",
      title: "HR Compliance Verification",
      tagline: "Pre-15th Protocol & Statutory Validation",
      description:
        "Our compliance desk validates payroll withholdings, verifies statutory challan accuracy, and tests end-to-end filing workflows to support smooth, accurate monthly execution.",
      deliverables: [
        "Timely ECR and challan verification across PF & ESI",
        "Pre-15th submission readiness & accuracy checks",
        "Monthly payslips, registers & tax summary validation",
        "Grievance resolution for member UAN / claims",
      ],
    },
    {
      number: "04",
      timeframe: "Day 10 & Ongoing",
      title: "HR Operations Autopilot",
      tagline: "Ongoing Execution, Governance & Scale",
      description:
        "With operations on autopilot, our dedicated desk handles monthly filings, POSH workplace safety frameworks, and ISO 9001/27001 certifications as your team scales.",
      deliverables: [
        "Mandatory POSH ICC constitution & external member",
        "ISO 9001 and ISO 27001 audit readiness",
        "CMMI process framework alignment",
        "Multi-state expansion & branch registration",
      ],
    },
  ] as BlueprintPhase[],
}

// Legacy alias
export const blueprintPhases = processContent.phases.map(p => ({
  ...p,
  checklist: p.deliverables,
}))

// ─── ABOUT & TRUST CONTENT ──────────────────────────────────────────────────
export const aboutContent = {
  eyebrow: "About Megovista",
  titlePrimary: "Where HR Expertise Meets",
  titleAccent: "Modern Business Solutions",
  title: "Where HR Expertise Meets Modern Business Solutions",
  subtitle:
    "At Megovista HR Solutions, we simplify people management through reliable HR support, streamlined payroll processing, proactive statutory compliance and practical workforce solutions. We help businesses build efficient, organised and growth-ready HR operations.",
  whyChooseLabel: "Why Choose Megovista?",
  bottomCtaHeading: "Your People. Our Expertise. Shared Growth.",
  bottomCtaLabel: "Talk to Our HR Experts",
  leadershipEyebrow: "Our Leadership Team",
  leadershipHeading: "The People Behind",
  leadershipHeadingAccent: "Megovista's Vision",
  leadershipSubtitle:
    "Dedicated to building trusted business relationships, delivering reliable HR solutions, and supporting sustainable organisational growth.",
  leadershipFooterLabel: "Megovista Leadership Team",
  leadershipLocationLabel: "Chennai HQ",
  leadership: {
    name: "E. Gokulraj",
    role: "Managing Partner – Megovista HR Solutions",
    shortRole: "Managing Partner",
    organization: "Megovista HR Solutions",
    credentials: "Business Development & Strategic Growth",
    portraitTag: "Business Development & Strategic Partnerships",
    badge: "Founding Vision",
    quote:
      "Great businesses grow through strong relationships, shared vision, and the right people. At Megovista, our mission is to connect businesses with reliable HR solutions, build lasting partnerships, and create opportunities for sustainable growth.",
    image: "/team/team.png",
  },
  pillars: [
    {
      title: "Accuracy-Driven HR Operations",
      desc: "Focused on accurate payroll processing, employee data management, attendance reconciliation and systematic verification to minimise errors and improve efficiency.",
      icon: "Target",
    },
    {
      title: "Statutory Compliance Expertise",
      desc: "Professional assistance with EPF, ESIC, labour law requirements, statutory registrations, monthly filings and compliance documentation.",
      icon: "Scale",
    },
    {
      title: "End-to-End HR Solutions",
      desc: "Integrated support covering recruitment, employee onboarding, HR documentation, payroll, attendance, performance management and employee exit processes.",
      icon: "Users",
    },
    {
      title: "Certification & Business Compliance Support",
      desc: "Assistance with ISO 9001, ISO/IEC 27001, CMMI coordination, compliance documentation, gap assessments and certification preparation.",
      icon: "FileCheck",
    },
  ],
  image: "/images/about-corporate.jpg",
}

// Legacy alias
export const leadership = aboutContent.leadership;
export const valuesList = aboutContent.pillars.map((p, idx) => ({
  number: `0${idx + 1}`,
  title: p.title,
  desc: p.desc,
  icon: p.icon,
}))
export const whyChooseAdvantages = aboutContent.pillars.map((p, idx) => ({
  number: `0${idx + 1}`,
  title: p.title,
  desc: p.desc,
}))

// ─── FAQS ───────────────────────────────────────────────────────────────────
export const faqContent = {
  eyebrow: "FREQUENTLY ASKED QUESTIONS",
  title: "Clear Answers for Confident Decisions",
  subtitle:
    "The core statutory, financial, and operational questions business owners ask before partnering with Megovista.",
  items: [
    {
      q: "At what headcount does PF & ESI become mandatory in India?",
      a: "Under the Employees’ Provident Funds and Miscellaneous Provisions Act 1952, EPFO registration is strictly mandatory once an establishment reaches 20 employees. Voluntary registration is permitted below 20. ESIC is mandatory at 10 or 20 employees (depending on state legislation) for workers earning up to ₹21,000/month. Megovista handles complete registration, UAN setup, and monthly filings.",
    },
    {
      q: "What is POSH compliance and is it mandatory for tech startups?",
      a: "The POSH Act 2013 mandates that ANY entity with 10 or more employees must constitute a formal Internal Complaints Committee (ICC) headed by a senior woman employee and including an independent External Member. Non-compliance attracts a statutory fine of ₹50,000 and possible cancellation of business licenses. Megovista provides external member appointment, training, and annual report filing.",
    },
    {
      q: "What are the penalties for late PF & ESI monthly ECR filings?",
      a: "Late ECR filing after the 15th attracts Section 14B penal damages (ranging up to 100% of arrears) plus Section 7Q mandatory interest at 12% per annum. More critically, revenue recovery officers can freeze company bank accounts and issue warrants to directors. Megovista follows a structured pre-15th filing protocol designed to keep you ahead of these deadlines.",
    },
    {
      q: "Can Megovista manage workforce compliance across multiple Indian states?",
      a: "Yes. For enterprises with teams, branches, or remote staff across Delhi, Karnataka, Maharashtra, Tamil Nadu, Telangana, and other states, Megovista sets up state sub-codes, coordinates state-specific Professional Tax (PT), and manages local Shops and Commercial Establishments compliance.",
    },
    {
      q: "How does ISO 9001 and ISO 27001 (ISMS) help in winning Tier-1 clients?",
      a: "Enterprise RFPs from global corporations, BFSI, and US/EU buyers mandate ISO 27001 as proof that client data, intellectual property, and access policies meet international security standards. Megovista conducts the forensic gap audit, prepares SOPs, runs internal mock audits, and guides you through certification.",
    },
    {
      q: "How does the onboarding transition work if we already have a consultant?",
      a: "We execute a seamless 10-day handover without business interruption. Our team performs a forensic audit on day 1 to catch past mismatches, reconciles portal KYC data, updates DSC credentials, and builds a master compliance calendar. Every filing deadline is tracked closely throughout the transition.",
    },
  ],
}

// Legacy alias
export const faqs = faqContent.items;

// ─── CONTACT SECTION CONTENT ────────────────────────────────────────────────
export const contactContent = {
  eyebrow: "Get In Touch",
  title: "Let's Make Compliance the Easy Part",
  subtitle:
    "Book a confidential statutory consultation or forensic audit review with our Chennai advisory team.",
  form: {
    nameLabel: "Your Full Name",
    emailLabel: "Work Email",
    phoneLabel: "Phone Number",
    serviceLabel: "Service Required",
    messageLabel: "Tell us about your team size or compliance requirements",
    submitLabel: "Schedule Consultation",
    serviceOptions: [
      "Statutory PF & ESI Compliance",
      "Full-Cycle Payroll Processing",
      "Diagnostic Forensic HR Audit",
      "POSH Compliance & External Member",
      "ISO 9001 / ISO 27001 Certification",
      "Commercial Tax (GST / MSME / DSC)",
      "Multi-State Expansion Advisory",
      "Website & Mobile App Development",
      "Digital Marketing (SEO / Social / Ads)",
    ],
  },
  headquarters: {
    city: "Chennai Headquarters",
    address: companyContact.address,
    hours: companyContact.workingHours,
    phone: companyContact.phone,
    email: companyContact.email,
    whatsappUrl: companyContact.whatsappUrl,
    googleMapsUrl: companyContact.googleMapsUrl,
  },
  ui: {
    whatsAppCta: "Chat on WhatsApp",
    headquartersLabel: "Headquarters",
    openInGoogleMaps: "Open in Google Maps ↗",
    directPhoneLabel: "Direct Phone",
    emailInquiriesLabel: "Email Inquiries",
    operatingHoursLabel: "Office Operating Hours",
    successTitle: "Consultation Request Received!",
    successMessage:
      "Thank you for reaching out. Our compliance advisory team will contact you within 24 business hours to confirm your consultation slot.",
    resetButton: "Send Another Message",
  },
}

// ─── FOOTER CONTENT ────────────────────────────────────────────────────────
export const footerContent = {
  headlinePrimary: "Precision compliance.",
  headlineAccent: "Built to scale.",
  bio: "Turnkey HR operations, statutory governance (EPFO, ESIC, GST, Labour Laws), ISO/CMMI certification advisory, plus website, mobile app, and digital marketing services for scaling enterprises.",
  operatingHoursLabel: "Operating Hours",
  navigationHeading: "Navigation",
  inquiriesHeading: "Direct Inquiries",
  allRightsReserved: "All rights reserved.",
  backToTop: "Back to top",
  consultationButton: "Consult an Expert",
  whatsAppButton: "Chat on WhatsApp",
  callButton: "Direct Call",
}

// ─── LEGACY COMPATIBILITY EXPORTS ───────────────────────────────────────────
export const tickerWords = [
  { word: "Excellence", style: "serif-fill" },
  { word: "Integrity", style: "sans-outline" },
  { word: "Accuracy", style: "serif-fill" },
  { word: "Client Focus", style: "sans-outline" },
  { word: "Accountability", style: "serif-fill" },
] as const

export const missionItems = [
  "Deliver accurate, timely and fully compliant HR and payroll solutions, including PF, ESI, UAN and labour law administration.",
  "Provide end-to-end regulatory support across GST, MSME, Shops and Establishments, and Digital Signature services.",
  "Guide organisations toward ISO, ISMS and CMMI certification, strengthening credibility and operational excellence.",
  "Foster safe, inclusive and respectful workplaces through POSH training and expert HR advisory.",
  "Build long-term client relationships grounded in transparency, professionalism and ethical practice.",
] as const

export interface GrowthTimelineMilestone {
  stage: string
  title: string
  desc: string
  x: number
  y: number
  placement: 'top' | 'bottom'
}

export const growthTimelineMilestones: GrowthTimelineMilestone[] = [
  {
    stage: 'DAY 1',
    title: 'Labour Act registers',
    desc: 'Forms A–E are mandatory for every registered commercial entity from the very first day.',
    x: 130,
    y: 400,
    placement: 'bottom',
  },
  {
    stage: '10 PEOPLE',
    title: 'ESIC, POSH & Gratuity',
    desc: 'ESIC where wages are up to ₹21,000, an Internal Committee with an external member, and the Gratuity Act.',
    x: 375,
    y: 310,
    placement: 'top',
  },
  {
    stage: '20 PEOPLE',
    title: 'Provident Fund',
    desc: 'EPFO becomes mandatory: 12% employee plus 12% employer, filed before the 15th.',
    x: 620,
    y: 240,
    placement: 'bottom',
  },
  {
    stage: '250 WORKERS',
    title: 'Safety Committee',
    desc: 'Mandatory for manufacturing and industrial units at this scale.',
    x: 865,
    y: 170,
    placement: 'top',
  },
  {
    stage: '500+',
    title: 'Enterprise authority',
    desc: 'ISO, ISMS and CMMI certification, backed by a disciplined compliance process.',
    x: 1110,
    y: 120,
    placement: 'bottom',
  },
]

// ─── AGENCY LANDING PAGE DATA ───────────────────────────────────────────────
export const agencyCategories = [
  "All Solutions",
  "Payroll & Registers",
  "EPFO & ESIC Governance",
  "Tax, GST & Commercial",
  "POSH & ISO Certifications",
] as const

export interface AgencyProject {
  id: string
  title: string
  client: string
  category: string
  year: string
  status: string
  image: string
  colSpan: string
  description: string
}

export const agencyProjects: AgencyProject[] = [
  {
    id: "SOL_EPFO_01",
    title: "EPFO & ESIC Section 14B Defense",
    client: "Precision Engineering & Manufacturing",
    category: "EPFO & ESIC Governance",
    year: "2024",
    status: "Pre-15th Protocol",
    image: "/images/services-compliance.jpg",
    colSpan: "md:col-span-2",
    description: "Complete remediation of historical PF arrears, damages mitigation under Section 14B, and implementation of automated pre-15th ECR filing protocol.",
  },
  {
    id: "SOL_PAYROLL_02",
    title: "Multi-State Corporate Payroll Architecture",
    client: "National Tech & Logistics Scaleup",
    category: "Payroll & Registers",
    year: "2024",
    status: "Active Autopilot",
    image: "/images/services-payroll.jpg",
    colSpan: "col-span-1",
    description: "Automated monthly payroll across 4 Indian states, statutory Form A–E labour registers, and integrated TDS/PT withholdings.",
  },
  {
    id: "SOL_ISO_03",
    title: "ISO 27001 (ISMS) & 9001 Enterprise Certification",
    client: "B2B SaaS & Cloud Infrastructure",
    category: "POSH & ISO Certifications",
    year: "2025",
    status: "Accredited",
    image: "/images/services-audit.jpg",
    colSpan: "col-span-1",
    description: "End-to-end information security management system (ISMS) implementation, audit gap analysis, and global enterprise RFP qualification.",
  },
  {
    id: "SOL_POSH_04",
    title: "POSH Internal Committee (ICC) & Workplace Safety",
    client: "Enterprise FinTech & IT Services",
    category: "POSH & ISO Certifications",
    year: "2024",
    status: "Compliant & Filed",
    image: "/images/about-corporate.jpg",
    colSpan: "md:col-span-2",
    description: "Mandatory POSH policy drafting, senior external member appointment, bilingual staff sensitization, and annual employer report submission.",
  },
  {
    id: "SOL_TAX_05",
    title: "Commercial Tax, MSME Udyam & Class-3 DSC Setup",
    client: "Healthcare & Diagnostic Network",
    category: "Tax, GST & Commercial",
    year: "2025",
    status: "Active Filing",
    image: "/images/services-tax.jpg",
    colSpan: "col-span-1",
    description: "Monthly GST reconciliations, MSME / Udyam subsidy facilitation, state commercial establishment licenses, and encrypted digital signatures.",
  },
  {
    id: "SOL_LABOUR_06",
    title: "Labour Act Registers & Inspection Preparedness",
    client: "Omnichannel Retail & Warehousing",
    category: "Payroll & Registers",
    year: "2024",
    status: "Inspection Shield",
    image: "/images/hero-modern-hr.jpg",
    colSpan: "col-span-1",
    description: "Central and state Labour Act compliance (Forms A–E, wage slips, bonus registers, and gratuity calculations) shielding directors from personal liabilities.",
  },
  {
    id: "SOL_AUDIT_07",
    title: "Diagnostic Forensic HR & Statutory Audit",
    client: "Heavy Fabrication & Industrial Plant",
    category: "EPFO & ESIC Governance",
    year: "2024",
    status: "Clean Scorecard",
    image: "/images/about-corporate.jpg",
    colSpan: "md:col-span-2",
    description: "Deep-dive 36-month forensic audit of historical PF, ESI, GST, and Labour filings uncovering latent liabilities before government inspectors do.",
  },
]

export interface AgencyTeamMember {
  id: string
  name: string
  role: string
  credentials: string
  bio: string
  avatar: string
}

export const agencyTeam: AgencyTeamMember[] = [
  {
    id: "DIR_01",
    name: "E. Gokulraj",
    role: "Managing Partner | Business Development",
    credentials: "Business Development & Strategic Partnerships",
    bio: "Leads business development, strategic partnerships, client acquisition, commercial discussions and business expansion initiatives.",
    avatar: "/team/team.png",
  },
  {
    id: "DIR_02",
    name: "K. Meenakshi",
    role: "Founder & Partner | HR Operations & Compliance",
    credentials: "HR Operations, Payroll & Statutory Compliance",
    bio: "Oversees HR operations, payroll management, statutory compliance coordination, employee lifecycle management and client service delivery.",
    avatar: "/images/about-corporate.jpg",
  },
]

export interface AgencyClient {
  id: string
  name: string
  sector: string
  engagements: string
  status: string
}

export const agencyClients: AgencyClient[] = [
  {
    id: "CL_01",
    name: "Manufacturing & Industrial",
    sector: "Factories, Engineering Units & Production Companies",
    engagements: "Payroll, EPF, ESIC, Attendance & Labour Compliance",
    status: "Active Governance",
  },
  {
    id: "CL_02",
    name: "IT & Technology",
    sector: "IT Companies, Software Firms & Startups",
    engagements: "Recruitment, HR Outsourcing, Payroll & POSH Support",
    status: "Active Governance",
  },
  {
    id: "CL_03",
    name: "Healthcare & Medical",
    sector: "Hospitals, Clinics & Diagnostic Centres",
    engagements: "Employee Records, Shift Attendance, Payroll & Compliance",
    status: "Active Governance",
  },
  {
    id: "CL_04",
    name: "Retail & Trading",
    sector: "Retail Stores, Distributors & Trading Companies",
    engagements: "Staff Recruitment, Attendance, Payroll & Statutory Filings",
    status: "Active Governance",
  },
  {
    id: "CL_05",
    name: "Logistics & Warehousing",
    sector: "Transport, Warehousing & Supply Chain Businesses",
    engagements: "Workforce Management, Payroll, EPF & ESIC Support",
    status: "Active Governance",
  },
  {
    id: "CL_06",
    name: "Hospitality & Business Services",
    sector: "Hotels, Restaurants & Service Companies",
    engagements: "Recruitment, Shift Management, Payroll & HR Documentation",
    status: "Active Governance",
  },
]

export const agencyManifesto = {
  eyebrow: "Our Philosophy",
  titlePrimary: "People First. Precision Driven.",
  titleAccent: "Built for Growth.",
  lead: "We empower businesses with integrated HR solutions, streamlined payroll management, proactive statutory compliance, and scalable workforce support—creating efficient people operations that drive sustainable business growth.",
  ctaHeading: "Your People. Our Expertise. Shared Growth.",
  ctaSubtext: "Discover smarter HR solutions tailored to your business needs.",
  ctaLabel: "Schedule a Free HR Consultation",
  paragraphs: [
    "Compliance is not bureaucratic friction — when engineered properly, it is the ultimate competitive moat. We build corporate operating systems that remove the threat of statutory defaults, penalty compounding, and director personal liability.",
    "We believe in mathematical precision. In statutory social security, a single misplaced KYC detail or delayed filing after the 15th results in compounding damages under Sections 14B and 7Q. Megovista enforces a strict pre-15th protocol backed by automated audits, certified DSC security, and seasoned legal advisory.",
    "Whether your enterprise is hiring its 10th employee or scaling past 500 across multiple Indian states, Megovista helps you stay on top of every regulatory obligation.",
  ],
  stats: [
    { value: 360, suffix: "°", label: "End-to-End HR Solutions" },
    { value: 10, suffix: "-Day", label: "Structured HR Onboarding" },
    { value: 4, suffix: "-Step", label: "HR Quality & Verification Framework" },
    { value: 12, suffix: "-Month", label: "Statutory Compliance Planning" },
  ],
  industriesEyebrow: "Industries We Serve",
  industriesTitlePrimary: "Tailored HR Solutions for",
  industriesTitleAccent: "Every Industry.",
  industriesSubtitle:
    "From emerging startups to growing enterprises, Megovista HR Solutions delivers flexible HR, payroll, recruitment and statutory compliance support tailored to diverse business needs.",
  industriesBadge: "6 Key Industry Segments",
  industriesCtaHeading: "Your Industry. Your Workforce. Our HR Expertise.",
  industriesCtaSubtext:
    "Every business has unique HR challenges. Discover practical, affordable and scalable HR solutions designed around your business requirements.",
  industriesCtaLabel: "Discuss Your HR Requirements",
  partnersHeading: "6 Key Industry Segments",
}

export const agencyMarquee = [
  "MEGOVISTA HR SOLUTIONS",
  "STATUTORY SOCIAL SECURITY",
  "EPFO & ESIC PRE-15TH PROTOCOL",
  "PROACTIVE COMPLIANCE CALENDAR",
  "LABOUR LAW GOVERNANCE",
  "CHENNAI HEADQUARTERS",
  "ISO 9001 & ISO 27001 ADVISORY",
  "POSH WORKPLACE COMPLIANCE",
  "TAMIL NADU & PAN-INDIA",
]

