/**
 * Single source of truth for company facts and navigation.
 *
 * Facts here were supplied by Syntax Flow. Anything not supplied is either
 * omitted or rendered through <ContentPending>, never invented.
 * See docs/CONTENT_INVENTORY.md for the full list of open content items.
 */

export const company = {
  legalName: "Syntax Flow LLC",
  shortName: "Syntax Flow",
  /** Plain category words: say what kind of company this is (see docs/CONTENT_INVENTORY.md). */
  category: "IT Services · IT Consulting",
  description:
    "Syntax Flow is an IT services and IT consulting company headquartered in Dallas, Texas. We design, build, modernize and run intelligent technology: AI, software, cloud, data and cybersecurity.",
  email: "hr@syntaxflowllc.com",
  phone: { display: "+1 (409) 225-7834", href: "tel:+14092257834", e164: "+14092257834" },
  address: {
    street: "325 N. St. Paul Street, Suite 3100",
    locality: "Dallas",
    region: "TX",
    regionName: "Texas",
    postalCode: "75201",
    country: "US",
    countryName: "United States of America",
  },
  /** Supplied E-Verify enrollment. The company ID itself is deliberately not published. */
  eVerifyParticipant: true,
} as const;

/**
 * Canonical origin. ASSUMPTION: derived from the supplied email domain; confirm
 * apex vs www before launch and set NEXT_PUBLIC_SITE_URL in each environment.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://syntaxflowllc.com").replace(/\/$/, "");

export type NavLink = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href?: string; children?: NavLink[] };

export const mainNav: NavGroup[] = [
  {
    label: "Solutions",
    children: [
      { label: "All solutions", href: "/solutions", description: "IT services and IT consulting." },
      { label: "Technology", href: "/solutions/technology", description: "IT services: AI, software, cloud, data and security." },
      { label: "Transformation", href: "/solutions/transformation", description: "IT consulting: strategy, architecture and modernization." },
    ],
  },
  { label: "Platform", href: "/platform" },
  { label: "Industries", href: "/industries" },
  { label: "Work", href: "/work" },
  { label: "Company", href: "/company" },
  { label: "Careers", href: "/careers" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Solutions",
    links: [
      { label: "All solutions", href: "/solutions" },
      { label: "Technology", href: "/solutions/technology" },
      { label: "Transformation", href: "/solutions/transformation" },
      { label: "Platform demo", href: "/platform" },
      { label: "Industries", href: "/industries" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/company" },
      { label: "Work", href: "/work" },
      { label: "Careers", href: "/careers" },
      { label: "Trust & Security", href: "/trust" },
    ],
  },
  {
    heading: "Get started",
    links: [
      { label: "Start a project", href: "/contact?need=technology" },
      { label: "Talk to a consultant", href: "/contact?need=consulting" },
      { label: "Transform with us", href: "/contact?need=transformation" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalNav: NavLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Trust & Security", href: "/trust" },
];

export const formattedAddress = `${company.address.street}, ${company.address.locality}, ${company.address.region} ${company.address.postalCode}`;
