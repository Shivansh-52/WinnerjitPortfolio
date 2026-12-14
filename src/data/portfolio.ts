export interface ExpertisePillar {
  id: string;
  title: string;
  positioning: string;
  summary: string;
  iconName: "cpu" | "layers" | "rocket" | "code" | "graduation";
  services: string[];
  note?: string;
}

export interface VentureItem {
  id: string;
  name: string;
  status: "Primary Venture" | "Active Initiative" | "Exploring Initiative";
  tagline?: string;
  description: string;
  tags: string[];
  accentColor: string;
  isPrimary?: boolean;
}

export interface ExperienceItem {
  organization: string;
  position: string;
  period: string;
  sector: string;
  description: string;
}

export interface EducationItem {
  title: string;
  institution: string;
  period?: string;
  type: "Degree" | "Diploma" | "Certification" | "Honor";
}

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTime: string;
  publishedLabel: string;
  content: string[];
}

export interface SpinOffer {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  eligibility: string;
}

export const BRAND = {
  name: "Winnerjit Singh Rathor",
  title: "AI & Business Technology Strategist",
  roles: [
    "Entrepreneur",
    "Consultant",
    "Technology Professional",
    "Former Professor",
  ],
  company: "Waho Innovations",
  mainTagline: "I solve business problems. Technology is how I do it.",
  brandPhilosophy: "Don't start with technology. Start with the problem.",
  secondaryTagline: "Bring me a problem. Let's find a solution.",
  heroIntro:
    "I help ambitious businesses solve complex challenges through AI strategy, intelligent automation, technology consulting, business transformation and product innovation.",
  coreBelief:
    "Technology should solve meaningful problems and create measurable value.",
};

export const CREDIBILITY_STATS = [
  {
    value: "11+",
    label: "Years in Technology",
    detail: "Enterprise, government, education & entrepreneurship",
  },
  {
    value: "100+",
    label: "Solutions by our Team",
    detail: "Delivered globally by the Waho Innovations team",
  },
  {
    value: "8",
    label: "Years in Higher Education",
    detail: "Teaching technology at Algonquin College",
  },
  {
    value: "Multiple",
    label: "Sectors Served",
    detail: "Enterprise, government & entrepreneurship",
  },
];

export const EXPERTISE_PILLARS: ExpertisePillar[] = [
  {
    id: "ai-strategy",
    title: "AI Strategy & Business Transformation",
    positioning: "Make AI work for your business. Not the other way around.",
    summary:
      "Helping businesses adopt AI purposefully, automate workflows, and create measurable business value.",
    iconName: "cpu",
    services: [
      "AI readiness and opportunity assessments.",
      "AI adoption and implementation roadmaps.",
      "Agentic AI and autonomous systems.",
      "Intelligent workflow automation.",
      "Generative AI and knowledge management.",
      "Private AI and data residency strategies.",
      "Investment, feasibility and implementation assessments.",
    ],
  },
  {
    id: "business-consulting",
    title: "Business & Technology Consulting",
    positioning: "Better business decisions begin with better questions.",
    summary:
      "Bridging business goals with practical technology strategy, cost optimization, and governance.",
    iconName: "layers",
    services: [
      "Workflow optimization and digital transformation.",
      "Technology strategy and infrastructure cost optimization.",
      "Software and vendor evaluation.",
      "Security and privacy considerations.",
      "Fractional technology leadership and ongoing advisory.",
    ],
  },
  {
    id: "startup-advisory",
    title: "Founder & Startup Advisory",
    positioning: 'From "What if?" to "What\'s next?"',
    summary:
      "Guiding founders from early validation and MVP roadmaps to scalable architecture and monetization.",
    iconName: "rocket",
    services: [
      "Business idea and market opportunity evaluation.",
      "MVP planning and product roadmaps.",
      "Revenue models, subscriptions and monetization.",
      "Technology architecture, launch and scaling strategies.",
    ],
    note: "Sometimes the most valuable advice is identifying what you shouldn't build.",
  },
  {
    id: "product-innovation",
    title: "Product Innovation & Development",
    positioning: "Build what matters. Build it right.",
    summary:
      "End-to-end delivery through Waho Innovations across AI-first SaaS, enterprise apps, and digital platforms.",
    iconName: "code",
    services: [
      "AI-first SaaS products.",
      "Enterprise applications.",
      "Digital marketplaces and industry platforms.",
      "Intelligent search and business automation.",
      "End-to-end product development.",
    ],
  },
  {
    id: "executive-education",
    title: "Executive Advisory & AI Education",
    positioning: "Understand technology before investing in it.",
    summary:
      "Equipping leaders and teams with practical AI literacy, workshops, and strategic clarity.",
    iconName: "graduation",
    services: [
      "Executive AI awareness sessions and workshops.",
      "Technology leadership discussions.",
      "AI adoption training.",
      "Founder mentoring.",
      "Strategic consultations.",
    ],
  },
];

export const CORE_BELIEFS = [
  "AI should create value, not just headlines.",
  "Complexity is not a measure of innovation.",
  "Technology must make business sense.",
  "Businesses need partners, not dependencies.",
  "Delivery is not the finish line.",
];

export const HOW_I_WORK_STEPS = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand the business, its objectives and its actual challenges.",
  },
  {
    number: "02",
    title: "Discover",
    description: "Identify inefficiencies, opportunities and constraints.",
  },
  {
    number: "03",
    title: "Strategize",
    description:
      "Create a practical roadmap based on business value, cost and feasibility.",
  },
  {
    number: "04",
    title: "Execute",
    description:
      "Bring together the right technology, people and resources.",
  },
  {
    number: "05",
    title: "Evolve",
    description:
      "Measure results, improve solutions and support long-term growth.",
  },
];

export const VENTURES: VentureItem[] = [
  {
    id: "waho-innovations",
    name: "Waho Innovations",
    status: "Primary Venture",
    tagline: "Where Innovation Meets Intelligent Growth.",
    description:
      "Technology consulting, business solutions, and end-to-end product development—with over 100 business solutions delivered globally by the Waho Innovations team.",
    tags: ["Technology Consulting", "Product Development", "Enterprise Solutions"],
    accentColor: "#4169E1",
    isPrimary: true,
  },
  {
    id: "wahosearch",
    name: "WahoSearch",
    status: "Active Initiative",
    description:
      "AI-powered search and conversational knowledge discovery built with a privacy-conscious approach for organizations.",
    tags: ["AI Search", "Knowledge Discovery", "Privacy-Conscious"],
    accentColor: "#0B132B",
  },
  {
    id: "wahorex",
    name: "WahoRex",
    status: "Exploring Initiative",
    description:
      "Exploring autonomous AI agents and intelligent business automation to streamline complex operational workflows.",
    tags: ["Autonomous Agents", "Workflow Automation", "AI R&D"],
    accentColor: "#4169E1",
  },
  {
    id: "wahoaura",
    name: "WahoAura",
    status: "Exploring Initiative",
    description:
      "Exploring AI, personalization, creativity, and adaptive visual experiences tailored to modern digital brands.",
    tags: ["Personalization", "Visual AI", "Creative Tech"],
    accentColor: "#7395FF",
  },
  {
    id: "waho-studio",
    name: "Waho Studio",
    status: "Exploring Initiative",
    description:
      "Exploring AI-assisted content creation paired with human-led creative direction and quality standards.",
    tags: ["AI-Assisted Content", "Human-Led Quality", "Creative Studio"],
    accentColor: "#F97316",
  },
];

export const INITIATIVE_AREAS = [
  "Healthcare accessibility",
  "Hospitality",
  "Mobility",
  "Enterprise management",
  "Enterprise automation",
  "Digital marketplaces",
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    organization: "University of Ottawa",
    position: "Senior Drupal Developer / Team Lead",
    period: "2019–Present",
    sector: "Higher Education & Enterprise Web",
    description:
      "Leading development teams and architecting reliable, large-scale digital platforms.",
  },
  {
    organization: "Transport Canada",
    position: "Web Developer (Contract)",
    period: "2021–2024",
    sector: "Government",
    description:
      "Delivering accessible, compliant, and resilient web systems for public-sector operations.",
  },
  {
    organization: "Algonquin College",
    position: "Part-time Professor",
    period: "2017–2025",
    sector: "Higher Education",
    description:
      "Spent eight years teaching technology, helping students bridge theory and practical implementation.",
  },
  {
    organization: "Waho Innovations",
    position: "Founder & Strategist",
    period: "Ongoing",
    sector: "Entrepreneurship",
    description:
      "Entrepreneurial work, technology consulting, business solutions, and product innovation across international markets.",
  },
  {
    organization: "Human Resource Systems Group",
    position: "Software Developer / Programmer Analyst",
    period: "2018–2019",
    sector: "Enterprise Software",
    description:
      "Designed and maintained enterprise HR software systems and analytical workflows.",
  },
  {
    organization: "Nova Networks",
    position: "WordPress Developer",
    period: "2015–2018",
    sector: "Technology Services",
    description:
      "Built custom web experiences and business-focused digital solutions for clients.",
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    title: "Bachelor of Computing Science",
    institution: "Thompson Rivers University",
    type: "Degree",
  },
  {
    title: "Interactive Multimedia Developer Diploma",
    institution: "Algonquin College",
    type: "Diploma",
  },
  {
    title: "Professional Scrum Developer Certification",
    institution: "Scrum.org",
    type: "Certification",
  },
  {
    title: "Dean's Honor List",
    institution: "Algonquin College",
    period: "2013–2015",
    type: "Honor",
  },
];

export const WAYS_TO_WORK = [
  "Strategic consultations",
  "AI and technology assessments",
  "Ongoing business and technology advisory",
  "Product and business development",
  "Executive AI workshops",
  "Speaking engagements",
  "Founder mentoring",
  "Business and technology collaborations",
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: "ai-adoption-is-not-a-business-strategy",
    category: "AI & Technology",
    title: "AI Adoption Is Not a Business Strategy",
    excerpt:
      "Why starting with a business problem—not a tool—determines whether AI creates measurable value or expensive noise.",
    readTime: "5 min read",
    publishedLabel: "AI Strategy",
    content: [
      "Every wave of technology brings pressure to adopt tools before defining the problem. Artificial intelligence is no different. Many organizations ask 'How do we use AI?' when the more valuable question is 'Where is our business losing time, clarity, or margin?'",
      "AI adoption itself is not a business strategy. Before investing in autonomous agents or generative models, leaders need clarity on four things: where AI creates actual business value, what processes should be simplified before they are automated, what should remain human, and whether a problem needs AI, simple automation, or no technology change at all.",
      "At Waho Innovations, our rule is simple: don't start with technology—start with the problem. When the business objective is clear, technology becomes a multiplier rather than a distraction.",
    ],
  },
  {
    slug: "when-autonomous-ai-agents-make-sense",
    category: "Intelligent Automation",
    title: "When Autonomous AI Agents Make Business Sense",
    excerpt:
      "Separating practical workflow automation from hype when evaluating agentic AI systems for real operations.",
    readTime: "6 min read",
    publishedLabel: "Automation",
    content: [
      "Autonomous AI agents are one of the most discussed shifts in enterprise software. Yet not every workflow benefits from autonomy. High-stakes decisions, ambiguous client communication, and compliance-sensitive tasks still require human judgment and clear guardrails.",
      "The strongest early wins for agentic workflows appear in structured, repetitive coordination: triaging inbound requests, synthesizing internal documentation, preparing structured briefs, and connecting fragmented systems.",
      "Through our exploratory work on WahoRex, we focus on reliability, auditability, and measurable time saved—ensuring businesses gain partners in automation, not fragile dependencies.",
    ],
  },
  {
    slug: "what-founders-shouldnt-build-first",
    category: "Startup Strategy",
    title: "The Most Valuable Startup Advice: What Not to Build",
    excerpt:
      "How founders can validate market need, protect capital, and avoid over-engineering their first product.",
    readTime: "4 min read",
    publishedLabel: "Founder Advisory",
    content: [
      "Early-stage founders often fall in love with the full vision of their platform and try to build every feature in version one. In practice, complexity is not a measure of innovation.",
      "Sometimes the most valuable advice is identifying what you shouldn't build yet. A focused MVP tests the core value proposition, validates whether customers will pay for the outcome, and leaves room to evolve based on real feedback.",
      "Good product strategy aligns architecture, monetization, and user trust from day one—so you build what matters, and build it right.",
    ],
  },
  {
    slug: "private-ai-and-knowledge-discovery",
    category: "Product Innovation",
    title: "Private AI and Conversational Knowledge Discovery",
    excerpt:
      "Why data residency, privacy-conscious architecture, and internal search matter for modern organizations.",
    readTime: "5 min read",
    publishedLabel: "Product & Privacy",
    content: [
      "Organizations sit on years of institutional knowledge locked inside documents, tickets, and scattered repositories. Conversational AI can unlock that knowledge—but only if teams trust how their data is handled.",
      "Data residency, access controls, and privacy-conscious retrieval are foundational, not afterthoughts. That principle guides our work on WahoSearch: making internal knowledge discoverable without compromising organizational privacy.",
      "When teams can find accurate answers in seconds, decision speed improves across the entire company.",
    ],
  },
  {
    slug: "business-transformation-beyond-delivery",
    category: "Business Transformation",
    title: "Why Delivery Is Never the Finish Line",
    excerpt:
      "How sustainable digital transformation relies on adoption, measurement, and continuous evolution.",
    readTime: "5 min read",
    publishedLabel: "Transformation",
    content: [
      "Too many technology projects celebrate launch day and walk away. In reality, launch is where real business value begins to be tested.",
      "Systems only create impact when teams adopt them, workflows adapt, and results are measured against real business goals. That is why our five-step approach—Understand, Discover, Strategize, Execute, and Evolve—treats evolution as a core phase.",
      "Businesses need long-term technology partners who stay focused on outcomes, not just deliverables.",
    ],
  },
];

export const SPIN_OFFERS: SpinOffer[] = [
  {
    id: "ai-consultation",
    label: "Free AI Consultation",
    shortLabel: "AI Consultation",
    description:
      "A focused 1-on-1 strategy session to explore where AI can create practical, measurable value in your business.",
    eligibility: "Open to business leaders, founders, and decision-makers.",
  },
  {
    id: "security-assessment",
    label: "Free Security Assessment",
    shortLabel: "Security Assessment",
    description:
      "A high-level review of your digital systems, privacy posture, and key operational security considerations.",
    eligibility: "Applicable to active business websites, SaaS, or web platforms.",
  },
  {
    id: "accessibility-report",
    label: "Free Accessibility Report",
    shortLabel: "Accessibility Report",
    description:
      "An actionable accessibility check highlighting usability barriers and standards-compliance opportunities.",
    eligibility: "For public-facing websites and web applications.",
  },
  {
    id: "seo-report",
    label: "Free SEO Report",
    shortLabel: "SEO Report",
    description:
      "A practical technical and content SEO diagnostic to uncover visibility gaps and growth opportunities.",
    eligibility: "For businesses looking to strengthen organic search presence.",
  },
  {
    id: "ai-readiness",
    label: "Free AI Readiness Assessment",
    shortLabel: "AI Readiness",
    description:
      "An evaluation of your workflows, data readiness, and team preparedness before investing in AI.",
    eligibility: "Ideal for organizations planning their first or next AI initiative.",
  },
  {
    id: "tech-strategy-discussion",
    label: "Free Technology Strategy Discussion",
    shortLabel: "Tech Strategy",
    description:
      "A candid conversation about architecture, vendor choices, cost optimization, or product roadmaps.",
    eligibility: "Available for startups, growing businesses, and leadership teams.",
  },
];

export const CONTACT_SUBJECTS = [
  "Strategic Consultation",
  "AI Strategy & Business Transformation",
  "Business & Technology Consulting",
  "Founder & Startup Advisory",
  "Product Innovation (Waho Innovations)",
  "Executive Workshop / Speaking",
  "Spin & Win Offer Redemption",
];
