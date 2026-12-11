/**
 * Industry focus areas (redesign brief, 2026-11-18).
 * Copy describes where IT services and IT consulting apply in each sector. It does not
 * claim prior engagements; add verified case studies per industry when approved.
 */

export type IndustryArt =
  | "finance"
  | "healthcare"
  | "technology"
  | "retail"
  | "manufacturing"
  | "professional"
  | "government"
  | "startups";

export type Industry = {
  id: string;
  name: string;
  summary: string;
  technology: string[];
  consulting: string[];
  art: IndustryArt;
};

export const industries: Industry[] = [
  {
    id: "financial-services",
    name: "Financial Services",
    summary: "Secure, auditable systems for institutions where accuracy is non-negotiable.",
    technology: ["Core platform modernization", "Fraud and risk analytics", "Cloud migration with strong controls"],
    consulting: ["Modernization roadmaps", "Risk and controls reviews", "Cloud and security architecture"],
    art: "finance",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    summary: "Modernizing care and operations while protecting sensitive patient data.",
    technology: ["Patient and provider portals", "Clinical data platforms", "Security for regulated data"],
    consulting: ["Data protection reviews", "Interoperability planning", "Modernization roadmaps"],
    art: "healthcare",
  },
  {
    id: "technology",
    name: "Technology",
    summary: "Engineering and architecture for product companies that need to ship faster.",
    technology: ["SaaS product engineering", "AI features in existing products", "DevOps and reliability"],
    consulting: ["Architecture reviews", "AI product strategy", "Reliability and cost reviews"],
    art: "technology",
  },
  {
    id: "retail",
    name: "Retail",
    summary: "Commerce platforms and data that keep pace with customer demand.",
    technology: ["E-commerce platforms", "Inventory and order integrations", "Personalization and analytics"],
    consulting: ["Platform selection", "Data and analytics strategy", "Integration architecture"],
    art: "retail",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    summary: "Connecting plant, supply chain and business systems.",
    technology: ["Operational data platforms", "Process automation", "Predictive maintenance analytics"],
    consulting: ["Systems integration planning", "Data strategy", "Automation roadmaps"],
    art: "manufacturing",
  },
  {
    id: "professional-services",
    name: "Professional Services",
    summary: "Client platforms, knowledge systems and automation for firms that sell expertise.",
    technology: ["Client portals", "Document and workflow automation", "Knowledge and search systems"],
    consulting: ["Workflow assessments", "Knowledge platform strategy", "Technology roadmaps"],
    art: "professional",
  },
  {
    id: "government",
    name: "Government",
    summary: "Accessible, secure digital services for the public and the agencies that run them.",
    technology: ["Accessible public services", "Legacy system modernization", "Secure cloud infrastructure"],
    consulting: ["Accessibility reviews", "Modernization roadmaps", "Security architecture"],
    art: "government",
  },
  {
    id: "startups",
    name: "Startups",
    summary: "From first architecture to first release.",
    technology: ["MVP and product engineering", "Architecture that can scale", "AI prototypes"],
    consulting: ["Architecture and technology choices", "Build or buy decisions", "Scaling plans"],
    art: "startups",
  },
];
