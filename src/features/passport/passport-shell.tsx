import { Badge } from "@/components/ui/badge";
import { ProgressMeter } from "@/components/ui/progress-meter";
import { SectionCard } from "@/components/ui/section-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatBlock } from "@/components/ui/stat-block";
import { formatDate, formatPercent, formatWeight } from "@/lib/format";
import { toTitleCase } from "@/lib/utils";
import type { productService } from "@/server/services/product-service";
import { ArrowRight, Leaf, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { ImageGallery } from "./image-gallery";

type PassportData = NonNullable<Awaited<ReturnType<typeof productService.getPassportBySlug>>>;

export function PassportShell({ passport }: { passport: PassportData }) {
  const primaryIdentifier = passport.identifiers.find((item) => item.isPrimary) ?? passport.identifiers[0];
  const qrDisplayValue =
    primaryIdentifier?.type === "QR_URL"
      ? passport.referenceCode
      : primaryIdentifier?.value ?? passport.id.slice(0, 8);

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <ImageGallery images={passport.images} />
        <SectionCard className="relative overflow-hidden bg-ink-950 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(74,222,128,0.2),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(96,165,250,0.15),transparent_40%)]" />
          <div className="relative space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <Badge tone="muted">Public textile passport</Badge>
            </div>
            <div className="space-y-4">
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">{passport.brand.name}</p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{passport.name}</h1>
              <p className="max-w-2xl text-base leading-8 text-white/78">{passport.summary}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <StatBlock label="Reference" value={passport.referenceCode} helper="Commercial reference/SKU" />
              <StatBlock
                label="QR-linked ID"
                value={qrDisplayValue}
                helper={primaryIdentifier ? toTitleCase(primaryIdentifier.type) : "Generated product ID"}
              />
              <StatBlock label="Weight" value={formatWeight(passport.weightGrams)} helper="Finished garment estimate" />
              <StatBlock label="Verified" value={formatDate(passport.lastVerifiedAt)} helper="Latest verification date" />
            </div>
            <div className="space-y-4 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-white/55">Trust snapshot</p>
                  <p className="text-lg font-semibold">Compliance overview</p>
                </div>
                <div className="rounded-full bg-white/10 px-4 py-2 text-lg font-semibold">
                  {passport.sustainabilityScore ?? 0}/100
                </div>
              </div>
              <div className="space-y-4">
                {passport.metrics.slice(0, 4).map((metric) => (
                  <ProgressMeter
                    key={metric.type}
                    label={toTitleCase(metric.type)}
                    value={metric.score ?? 42}
                    tone="soft"
                    helper={metric.summary}
                  />
                ))}
              </div>
              <div className="grid gap-4 md:grid-cols-[152px_1fr] md:items-center">
                <div className="rounded-[24px] bg-white p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/passport/${passport.slug}/qr`}
                    alt={`QR code for ${passport.name}`}
                    className="h-full w-full rounded-2xl"
                  />
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.28em] text-white/55">Scan passport</p>
                    <p className="mt-2 text-sm leading-7 text-white/80">
                      Scan to open the product passport directly on mobile or on-pack experiences.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-white/80">
                    <Link
                      href={`/api/passport/${passport.slug}/qr`}
                      className="rounded-full bg-white px-4 py-2 font-medium text-ink-950"
                    >
                      Open QR SVG
                    </Link>
                    <Link
                      href={`/api/passport/${passport.slug}/pdf`}
                      className="rounded-full border border-white/15 px-4 py-2 font-medium"
                    >
                      Export PDF
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard>
        <SectionHeading
          eyebrow="Overview"
          title="Digital identity for the garment"
          description={
            passport.description ||
            "This public view is designed for consumer-facing transparency and can be extended with role-based access later."
          }
        />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatBlock label="Origin" value={passport.originCountry ?? "Not provided"} helper="Fibre or main material origin" />
          <StatBlock label="Manufacture" value={passport.manufactureCountry ?? "Not provided"} helper="Final assembly country" />
          <StatBlock label="Packaging" value={passport.packaging ?? "Not provided"} helper="Current packaged product format" />
          <StatBlock label="Circularity" value={passport.circularityStrategy ?? "Not provided"} helper="Primary circularity strategy" />
        </div>
      </SectionCard>

      <SectionCard>
        <SectionHeading eyebrow="Composition" title="Materials and substance profile" />
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {passport.compositionItems.map((item) => (
            <div key={item.id} className="rounded-3xl border border-sand-200 bg-sand-50/80 p-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-xl font-semibold text-ink-950">{item.material}</h3>
                <Badge tone="accent">{item.percentage}%</Badge>
              </div>
              <div className="mt-4 space-y-2 text-sm text-ink-700">
                <p>Origin: {item.originCountry ?? "Not provided"}</p>
                <p>Recycled content: {formatPercent(item.recycledContentPct)}</p>
                <p>{item.notes ?? "Material note pending."}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <div className="grid gap-8 xl:grid-cols-2">
        <SectionCard>
          <SectionHeading eyebrow="Production" title="Supply chain and production stages" />
          <div className="mt-8 space-y-5">
            {passport.stages.map((stage, index) => (
              <div key={`${stage.sequence}-${stage.title}`} className="relative pl-8">
                {index < passport.stages.length - 1 ? <div className="absolute left-[11px] top-8 h-[calc(100%+0.75rem)] w-px bg-sand-300" /> : null}
                <div className="absolute left-0 top-2 h-6 w-6 rounded-full bg-forest-700 ring-4 ring-forest-100" />
                <div className="space-y-2 rounded-3xl border border-sand-200 p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge>{toTitleCase(stage.stageType)}</Badge>
                    <p className="text-sm text-ink-500">{stage.location}</p>
                  </div>
                  <h3 className="text-lg font-semibold text-ink-950">{stage.title}</h3>
                  <p className="text-sm leading-7 text-ink-600">{stage.description}</p>
                  <div className="grid gap-2 text-sm text-ink-700">
                    <p>Actor: {stage.actorName ?? "Not disclosed in public view"}</p>
                    <p>Energy note: {stage.energyNotes ?? "Not provided"}</p>
                    <p>Water note: {stage.waterNotes ?? "Not provided"}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard>
          <SectionHeading eyebrow="Transport" title="Movement and logistics record" />
          <div className="mt-8 space-y-4">
            {passport.transport.map((item) => (
              <div key={`${item.sequence}-${item.origin}-${item.destination}`} className="rounded-3xl border border-sand-200 bg-sand-50/80 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-white p-3 text-forest-700 shadow-sm">
                      <Truck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-ink-500">{toTitleCase(item.mode)}</p>
                      <h3 className="text-lg font-semibold text-ink-950">{item.origin} <ArrowRight className="inline h-4 w-4" /> {item.destination}</h3>
                    </div>
                  </div>
                  <Badge>{item.distanceKm ? `${item.distanceKm} km` : "Distance pending"}</Badge>
                </div>
                <div className="mt-4 grid gap-2 text-sm text-ink-700">
                  <p>Estimated emissions: {item.emissionsKgCo2 ? `${item.emissionsKgCo2} kg CO2e` : "Not provided"}</p>
                  <p>{item.description ?? "Transport notes pending."}</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-8 xl:grid-cols-2">
        <SectionCard>
          <SectionHeading eyebrow="Evaluations" title="Environmental and social assessment" />
          <div className="mt-8 grid gap-5">
            {passport.metrics.map((metric) => (
              <div key={metric.type} className="rounded-3xl border border-sand-200 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink-950">{toTitleCase(metric.type)}</p>
                    <p className="mt-2 text-sm leading-7 text-ink-600">{metric.summary}</p>
                  </div>
                  <div className="rounded-full bg-forest-50 px-4 py-2 text-lg font-semibold text-forest-900">
                    {metric.score ?? "--"}
                  </div>
                </div>
                {metric.metricLabel && metric.metricValue ? (
                  <p className="mt-3 text-sm text-ink-700">
                    {metric.metricLabel}: <span className="font-semibold">{metric.metricValue}</span>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard>
          <SectionHeading eyebrow="Distribution" title="Market availability and documentation" />
          <div className="mt-8 grid gap-4">
            {passport.distributionRecords.map((record) => (
              <div key={record.id} className="rounded-3xl border border-sand-200 bg-sand-50/70 p-5">
                <p className="text-sm uppercase tracking-[0.25em] text-ink-500">{record.channel}</p>
                <h3 className="mt-2 text-xl font-semibold text-ink-950">{record.market}</h3>
                <p className="mt-2 text-sm text-ink-700">{record.note ?? "Distribution note pending."}</p>
              </div>
            ))}
            <div className="rounded-3xl border border-sand-200 p-5">
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-forest-700" />
                <h3 className="text-lg font-semibold text-ink-950">Certifications and audits</h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {passport.productCertifications.map((item) => (
                  <Badge key={item.id} tone="accent">{item.certification.name}</Badge>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </div>

      <div className="grid gap-8 xl:grid-cols-3">
        <SectionCard className="xl:col-span-1">
          <SectionHeading eyebrow="Usage" title="Usage and care" />
          <div className="mt-6 space-y-4 text-sm leading-7 text-ink-700">
            <p>{passport.usageInfo?.intendedUse ?? "Usage details pending."}</p>
            <p>{passport.usageInfo?.careSummary ?? "Care summary pending."}</p>
            <p>Wear life expectation: {passport.usageInfo?.wearLifeExpectation ?? "Not provided"}</p>
          </div>
          <div className="mt-6 space-y-3">
            {passport.careInstructions.map((item) => (
              <div key={item.id} className="rounded-2xl border border-sand-200 px-4 py-3">
                <p className="text-sm font-semibold text-ink-900">{item.label}</p>
                <p className="mt-1 text-sm text-ink-600">{item.instruction}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="xl:col-span-1">
          <SectionHeading eyebrow="Repair" title="Repair, cleaning, modification" />
          <div className="mt-6 space-y-4">
            {passport.repairServiceRecords.map((item) => (
              <div key={item.id} className="rounded-2xl border border-sand-200 p-4">
                <p className="text-sm uppercase tracking-[0.25em] text-ink-500">{item.serviceType}</p>
                <h3 className="mt-2 text-lg font-semibold text-ink-950">{item.partner?.name ?? "Partner network"}</h3>
                <p className="mt-2 text-sm text-ink-600">{item.summary}</p>
                <p className="mt-2 text-sm text-ink-700">Availability: {item.availability ?? item.region ?? "Not provided"}</p>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard className="xl:col-span-1">
          <SectionHeading eyebrow="End of life" title="Recycling and next-life routes" />
          <div className="mt-6 space-y-4 text-sm leading-7 text-ink-700">
            <div className="rounded-2xl border border-sand-200 p-4">
              <p className="font-semibold text-ink-950">Recycling</p>
              <p className="mt-2">{passport.recyclingRecord?.primaryRoute ?? "Recycling route pending."}</p>
              <p className="mt-2">Recyclable share: {formatPercent(passport.recyclingRecord?.recyclablePct)}</p>
              <p className="mt-2">{passport.recyclingRecord?.sortingGuidance ?? "Sorting guidance pending."}</p>
            </div>
            <div className="rounded-2xl border border-sand-200 p-4">
              <p className="font-semibold text-ink-950">End-of-life guidance</p>
              <p className="mt-2">{passport.endOfLifeRecord?.summary ?? "End-of-life summary pending."}</p>
              <p className="mt-2">{passport.endOfLifeRecord?.takeBackProgram ?? "Take-back program details pending."}</p>
            </div>
          </div>
        </SectionCard>
      </div>

      <SectionCard>
        <SectionHeading eyebrow="Attached data" title="Documents and passport metadata" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatBlock label="Brand site" value={passport.brand.website ? "Available" : "Pending"} helper={passport.brand.website ?? "No public link"} />
          <StatBlock label="Visibility" value={passport.visibility} helper="Architecture supports future selective access" />
          <StatBlock label="QR payload" value="Enabled" helper={passport.qrPayload} />
          <StatBlock label="Documents" value={String(passport.documentAttachments.length)} helper="Reports, care guides, certificates" />
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {passport.documentAttachments.map((doc) => (
            <a key={doc.id} href={doc.url} className="rounded-3xl border border-sand-200 p-5 transition hover:border-forest-400 hover:bg-sand-50">
              <div className="flex items-start gap-3">
                <div className="rounded-2xl bg-forest-50 p-3 text-forest-700">
                  <Leaf className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-950">{doc.title}</p>
                  <p className="mt-1 text-sm text-ink-600">{doc.summary ?? "Supporting document"}</p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}
