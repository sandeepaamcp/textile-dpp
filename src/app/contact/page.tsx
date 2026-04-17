import { Container } from "@/components/ui/container";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function ContactPage() {
  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <SectionHeading
        eyebrow="Contact"
        title="Get in touch"
        description="For product inquiries, implementation support, partnership discussions, or transparency requests, please contact MBP Systems."
      />
      <SectionCard className="space-y-6 text-sm leading-7 text-ink-700">
        {/* <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink-500">
            Owner
          </p>
          <p className="mt-2 text-base font-medium text-ink-900">Bart, MBP Systems</p>
        </div> */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink-500">
            Primary Contact
          </p>
          <p className="mt-2">
            Email:{" "}
            <a
              href="mailto:bart@mbpsystems.com"
              className="font-medium text-forest-700 transition hover:text-forest-900"
            >
              bart@mbpsystems.com
            </a>
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink-500">
            Company Website
          </p>
          <p className="mt-2">
            <a
              href="https://www.mbpsystems.com"
              target="_blank"
              rel="noreferrer"
              className="font-medium text-forest-700 transition hover:text-forest-900"
            >
              www.mbpsystems.com
            </a>
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ink-500">
            Typical Requests
          </p>
          <p className="mt-2">
            Product onboarding, enterprise deployment, digital product passport implementation,
            textile traceability workflows, and privacy or compliance inquiries.
          </p>
        </div>
      </SectionCard>
    </Container>
  );
}
