import type { Metadata } from "next";
import { CareersForm } from "@/components/inquiry-form";
import { PhotoFrame } from "@/components/photo-frame";
import { ButtonLink, ContentPending, Container, PageHero, Section, SectionHeading } from "@/components/ui";
import { company } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers at Syntax Flow",
  description:
    "Work at Syntax Flow, an IT services and IT consulting company in Dallas, Texas. Apply for engineering, data, cloud, AI and security positions on our team.",
  alternates: { canonical: "/careers" },
};

const steps = [
  { title: "Apply", text: "Tell us about your skills, the positions you want and how you like to work." },
  { title: "Hear from us", text: "If your experience fits a position on our team, our hiring team contacts you." },
  { title: "Interview", text: "Conversations with the people you would work with, about the work itself." },
  { title: "Join Syntax Flow", text: "An offer, Form I-9 and E-Verify, then onboarding with your new team." },
];

const fields = ["Software engineering", "Data and analytics", "Cloud and DevOps", "AI and machine learning", "Cybersecurity", "QA and testing", "Product and project management", "Enterprise technology"];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build what’s next with us."
        lead="Syntax Flow is an IT services and IT consulting company in Dallas, Texas. We hire engineers and consultants to design, build and run the technology we deliver. Apply below and we will contact you when a position fits."
        motifSeed={83}
      >
        <ButtonLink href="#join">Apply Now</ButtonLink>
      </PageHero>

      <Section tone="white" aria-labelledby="careers-how">
        <Container>
          <SectionHeading id="careers-how" eyebrow="How it works" title="A hiring process that respects your time." />
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="reveal rounded-[var(--radius-card)] bg-paper p-6 ring-1 ring-ink-100">
                <p className="t-label text-flow-700">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-semibold text-ink-950">{s.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14">
            <h3 className="t-label text-ink-500">Areas we hire for</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {fields.map((f) => (
                <li key={f} className="flex items-center gap-2 rounded-full bg-paper px-4 py-2 text-sm font-medium text-ink-800 ring-1 ring-ink-100">
                  <span aria-hidden="true" className="size-2 rounded-full border-[1.5px] border-ink-800" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section tone="white" aria-label="Life in technology" className="pt-0 sm:pt-0 lg:pt-0">
        <Container>
          <PhotoFrame name="genDevelopers" fallback="software" className="aspect-[21/9] w-full max-sm:aspect-[4/3]" sizes="(min-width: 1280px) 1200px, 100vw" />
        </Container>
      </Section>

      <Section id="join" aria-labelledby="careers-join">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
            <SectionHeading
              id="careers-join"
              eyebrow="Apply"
              title="Tell us what you do best."
              lead="It takes about three minutes. You can send your resume once we have spoken."
            />
            <div className="mt-8 space-y-4">
              <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-ink-100">
                <h3 className="font-semibold text-ink-950">Open positions</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                  Open positions are not listed on this site yet. Apply here and we will contact you if a position on our team fits your experience.
                </p>
              </div>
              <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-ink-100">
                <h3 className="font-semibold text-ink-950">Protect yourself from job-offer scams</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                  {company.shortName} never asks applicants to pay a fee, buy equipment or share banking details to apply. Our hiring team uses
                  @syntaxflowllc.com email addresses. If you are unsure, email {company.email}.
                </p>
              </div>
              {company.eVerifyParticipant && (
                <div className="rounded-[var(--radius-card)] bg-white p-5 ring-1 ring-ink-100">
                  <h3 className="font-semibold text-ink-950">E-Verify® participating employer</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
                    {company.legalName} participates in E-Verify. E-Verify is used only after a job offer is accepted and Form I-9 is completed.
                  </p>
                </div>
              )}
              <ContentPending
                title="E-Verify and Right to Work notices"
                note="Download the official E-Verify Participation and IER Right to Work posters (English and Spanish) from your E-Verify account under View Essential Resources, and host them on this site. E-Verify does not permit linking official posters from external websites."
              />
            </div>
          </div>
          <div className="rounded-[var(--radius-panel)] bg-white p-6 shadow-soft ring-1 ring-ink-100 sm:p-10">
            <CareersForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
