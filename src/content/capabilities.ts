/**
 * Capability catalogue, taken from the Syntax Flow positioning brief.
 * Descriptions state what the service is. They make no claims about past
 * clients, volumes or results.
 */

export type Capability = {
  id: string;
  title: string;
  summary: string;
  items: string[];
};

export const technologyCapabilities: Capability[] = [
  {
    id: "ai",
    title: "AI & Intelligent Systems",
    summary: "Practical AI that sits inside real workflows, with the guardrails to trust it.",
    items: [
      "Generative AI",
      "AI agents",
      "Machine learning",
      "Natural language processing",
      "Computer vision",
      "AI automation",
      "Predictive analytics",
      "Intelligent workflow systems",
    ],
  },
  {
    id: "software",
    title: "Software Engineering",
    summary: "Products and platforms engineered to be maintained, extended and scaled.",
    items: [
      "Custom software development",
      "Enterprise applications",
      "SaaS development",
      "Web and mobile applications",
      "API development",
      "Platform engineering",
      "Legacy modernization",
      "Product engineering",
    ],
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    summary: "Infrastructure that ships reliably and costs what it should.",
    items: [
      "Cloud strategy and migration",
      "AWS, Microsoft Azure and Google Cloud",
      "DevOps and CI/CD",
      "Infrastructure automation",
      "Kubernetes and containerization",
      "Cloud cost optimization",
    ],
  },
  {
    id: "data",
    title: "Data & Analytics",
    summary: "Data platforms that turn scattered records into decisions.",
    items: [
      "Data engineering",
      "Data platforms and warehousing",
      "Data integration",
      "Business intelligence",
      "Analytics and visualization",
    ],
  },
  {
    id: "security",
    title: "Cybersecurity",
    summary: "Security designed into the architecture, not added at the end.",
    items: [
      "Security architecture",
      "Application and cloud security",
      "Identity and access management",
      "Vulnerability management",
      "Security monitoring",
      "Compliance support",
      "Secure software development",
    ],
  },
  {
    id: "automation",
    title: "Automation",
    summary: "Less manual work between the systems and teams you already have.",
    items: [
      "Business process automation",
      "Workflow automation",
      "Robotic process automation (RPA)",
      "API integrations",
      "AI-powered automation",
      "Operational automation",
    ],
  },
];

/** Visual identifier for a solution's mini-visualization (src/components/mini-viz.tsx). */
export type VizKind = "ai" | "cloud" | "software" | "data" | "transformation" | "security" | "consulting" | "managed";

export type Solution = {
  id: string;
  title: string;
  summary: string;
  details: string[];
  viz: VizKind;
  href: string;
  pillar: "technology" | "consulting" | "both";
};

/** The eight solutions from the redesign brief, one card each. */
export const solutions: Solution[] = [
  {
    id: "ai",
    title: "AI & Intelligent Automation",
    summary: "Generative AI, agents and machine learning built into the workflows people already use.",
    details: ["Generative AI and AI agents", "Machine learning and predictive analytics", "Intelligent workflow automation", "Guardrails, evaluation and human review"],
    viz: "ai",
    href: "/solutions/technology#ai",
    pillar: "technology",
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    summary: "Cloud platforms that deploy reliably, scale on demand and cost what they should.",
    details: ["Cloud strategy and migration", "AWS, Microsoft Azure and Google Cloud", "Kubernetes and containers", "Infrastructure as code and CI/CD"],
    viz: "cloud",
    href: "/solutions/technology#cloud",
    pillar: "technology",
  },
  {
    id: "software",
    title: "Software Engineering",
    summary: "Products, platforms and APIs engineered to be maintained and extended for years.",
    details: ["Custom and enterprise applications", "SaaS and product engineering", "Web, mobile and API development", "Legacy modernization"],
    viz: "software",
    href: "/solutions/technology#software",
    pillar: "technology",
  },
  {
    id: "data",
    title: "Data & Analytics",
    summary: "Data platforms that turn scattered records into decisions people trust.",
    details: ["Data engineering and integration", "Warehouses and data platforms", "Business intelligence", "Analytics and visualization"],
    viz: "data",
    href: "/solutions/technology#data",
    pillar: "technology",
  },
  {
    id: "transformation",
    title: "Digital Transformation",
    summary: "Modernize the systems and the ways of working behind them, together.",
    details: ["Modernization roadmaps", "Platform and process redesign", "Change and adoption support", "Strategy and delivery in one plan"],
    viz: "transformation",
    href: "/solutions/transformation",
    pillar: "both",
  },
  {
    id: "security",
    title: "Cybersecurity",
    summary: "Security designed into the architecture from the first diagram, not added at the end.",
    details: ["Security architecture", "Application and cloud security", "Identity and access management", "Vulnerability management and monitoring"],
    viz: "security",
    href: "/solutions/technology#security",
    pillar: "technology",
  },
  {
    id: "consulting",
    title: "IT Consulting & Strategy",
    summary: "Strategy and architecture advice you can act on, before you commit to a build.",
    details: ["Technology strategy and roadmaps", "Solution and cloud architecture", "Build, buy or modernize decisions", "Security and compliance advisory"],
    viz: "consulting",
    href: "/solutions/transformation",
    pillar: "consulting",
  },
  {
    id: "managed",
    title: "Managed Technology Services",
    summary: "Ongoing operation, support and improvement of the systems you depend on.",
    details: ["Monitoring and incident response", "Maintenance and upgrades", "Performance and cost reviews", "Documentation and runbooks"],
    viz: "managed",
    href: "/contact?need=technology",
    pillar: "technology",
  },
];

/** The signature "Flow" journey. Each step names which side of the company leads: IT services (technology) or IT consulting. */
export const flowSteps = [
  {
    id: "discover",
    title: "Discover",
    lead: "Start with the outcome.",
    text: "We define the business problem, the people affected, the constraints and what success has to look like before anything is designed.",
    points: ["Business goals and constraints", "Current systems audit"],
    pillar: "consulting",
  },
  {
    id: "design",
    title: "Design",
    lead: "Shape the solution.",
    text: "Architecture, delivery plan, security and cost are designed together, so the plan you approve is one that can be built.",
    points: ["Solution architecture", "Delivery plan and estimates"],
    pillar: "consulting",
  },
  {
    id: "build",
    title: "Build",
    lead: "Engineer it in the open.",
    text: "Software, data, AI and integrations delivered in small, reviewed, tested increments you can see working.",
    points: ["Product and platform engineering", "Security built in"],
    pillar: "technology",
  },
  {
    id: "connect",
    title: "Connect",
    lead: "Join it to what you already run.",
    text: "APIs, data and integrations that connect the new system to the tools, records and workflows the business depends on.",
    points: ["API and system integration", "Data migration"],
    pillar: "technology",
  },
  {
    id: "scale",
    title: "Scale",
    lead: "Grow without starting over.",
    text: "The platform scales with demand, with monitoring, performance tuning and cost control built in.",
    points: ["Cloud and reliability", "Performance and cost"],
    pillar: "technology",
  },
  {
    id: "transform",
    title: "Transform",
    lead: "Outcomes that last.",
    text: "Modern systems and the documentation to keep improving them: the business moves differently, not just faster.",
    points: ["Operations and continuous improvement", "Knowledge that stays with you"],
    pillar: "both",
  },
] as const;

export type FlowStep = (typeof flowSteps)[number];

export const engagementModels = [
  {
    id: "build",
    name: "Build",
    headline: "We build technology solutions.",
    examples: ["AI systems", "SaaS products", "Enterprise software", "Cloud platforms", "Data platforms", "Automation"],
    cta: { label: "Build With Us", href: "/contact?need=technology" },
  },
  {
    id: "run",
    name: "Run",
    headline: "We operate and improve the systems you depend on.",
    examples: ["Monitoring", "Incident response", "Maintenance", "Upgrades", "Performance reviews", "Cloud cost optimization"],
    cta: { label: "Talk to Us", href: "/contact?need=technology" },
  },
  {
    id: "transform",
    name: "Transform",
    headline: "We advise, then deliver.",
    examples: ["Technology strategy", "Architecture", "Modernization roadmaps", "Cloud", "Cybersecurity", "Delivery governance"],
    cta: { label: "Transform With Us", href: "/contact?need=transformation" },
  },
] as const;
