/**
 * Option lists shared by the client forms and the server schema, so the
 * values a form can send are exactly the values the server accepts.
 * This file must stay free of server-only imports.
 */

export const needs = ["technology", "consulting", "transformation"] as const;
export type Need = (typeof needs)[number];

export const areaOptions = [
  { value: "ai", label: "AI & intelligent systems" },
  { value: "software", label: "Software engineering" },
  { value: "cloud", label: "Cloud & DevOps" },
  { value: "data", label: "Data & analytics" },
  { value: "security", label: "Cybersecurity" },
  { value: "automation", label: "Automation" },
] as const;

export const timelineOptions = [
  { value: "asap", label: "As soon as possible" },
  { value: "1-3-months", label: "Within 1 to 3 months" },
  { value: "3-6-months", label: "Within 3 to 6 months" },
  { value: "exploring", label: "Just exploring" },
] as const;

export const budgetOptions = [
  { value: "under-50k", label: "Under $50,000" },
  { value: "50k-150k", label: "$50,000 to $150,000" },
  { value: "150k-500k", label: "$150,000 to $500,000" },
  { value: "500k-plus", label: "Over $500,000" },
  { value: "not-sure", label: "Not sure yet" },
] as const;

export const workPreferenceOptions = [
  { value: "remote", label: "Remote" },
  { value: "hybrid", label: "Hybrid" },
  { value: "onsite", label: "On-site" },
  { value: "flexible", label: "Flexible" },
] as const;

export const limits = {
  name: 100,
  email: 254,
  company: 120,
  phone: 40,
  short: 160,
  medium: 1000,
  long: 4000,
  minDetail: 10,
} as const;

/** Submissions faster than this after the form appears are treated as automated. */
export const MIN_FILL_MS = 2500;

export const values = <T extends readonly { value: string }[]>(opts: T) => opts.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

export const labelFor = (opts: readonly { value: string; label: string }[], v: string | undefined) => opts.find((o) => o.value === v)?.label ?? v ?? "";
