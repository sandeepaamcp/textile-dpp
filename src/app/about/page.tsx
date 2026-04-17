import { Container } from "@/components/ui/container";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";

export default function AboutPage() {
  return (
    <Container className="space-y-10 py-10 sm:py-14">
      <SectionHeading
        eyebrow="About the platform"
        title="Textile DPP architecture focused on real-world extension"
        description="The platform centers on the public-facing garment passport while keeping the backend normalized enough for future supplier, brand, and regulator views."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {[
          {
            title: "Consumer-first public passport",
            description:
              "The current experience prioritizes discoverable product identity, lifecycle transparency, trust signals, and practical care and recycling guidance.",
          },
          {
            title: "Selective visibility support",
            description:
              "Core tables include visibility-aware records so more sensitive business or compliance data can be layered on without redesigning the domain model.",
          },
          {
            title: "Operational foundation",
            description:
              "The app already includes CRUD-capable route handlers, a repository/service layer, and an admin console foundation for future internal workflows.",
          },
        ].map((item) => (
          <SectionCard key={item.title}>
            <h2 className="text-2xl font-semibold text-ink-950">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-ink-600">{item.description}</p>
          </SectionCard>
        ))}
      </div>
    </Container>
  );
}
