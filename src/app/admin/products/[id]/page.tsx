import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductEditorForm } from "@/features/admin/product-editor-form";
import { isAdminAuthenticated } from "@/server/auth/admin-access";
import { productService } from "@/server/services/product-service";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AdminProductEditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await isAdminAuthenticated())) {
    redirect("/login?next=/admin");
  }

  const { id } = await params;
  const editorData = await productService.getAdminEditorData(id);

  if (!editorData) {
    notFound();
  }

  const product = editorData.product;

  return (
    <Container className="space-y-8 py-10 sm:py-14">
      <SectionHeading
        eyebrow="Administration"
        title={`Edit ${product.name}`}
        description="Update the product passport across imagery, lifecycle stages, transport, evaluations, and circularity records."
      />
      <ProductEditorForm
        product={{
          id: product.id,
          name: product.name,
          slug: product.slug,
          referenceCode: product.referenceCode,
          summary: product.summary,
          description: product.description,
          category: product.category,
          subcategory: product.subcategory ?? "",
          brandId: product.brandId,
          originCountry: product.originCountry ?? "",
          manufactureCountry: product.manufactureCountry ?? "",
          packaging: product.packaging ?? "",
          weightGrams: product.weightGrams ?? null,
          circularityStrategy: product.circularityStrategy ?? "",
          environmentalSummary: product.environmentalSummary ?? "",
          socialSummary: product.socialSummary ?? "",
          healthSummary: product.healthSummary ?? "",
          animalSummary: product.animalSummary ?? "",
          sustainabilityScore: product.sustainabilityScore ?? null,
          demoNotice: product.demoNotice ?? "",
          images: product.images.map((image) => ({
            id: image.id,
            url: image.url,
            altText: image.altText,
            position: image.position,
            isPrimary: image.isPrimary,
          })),
          identifiers: product.identifiers.map((identifier) => ({
            id: identifier.id,
            type: identifier.type,
            value: identifier.value,
            issuer: identifier.issuer ?? "",
            isPrimary: identifier.isPrimary,
          })),
          compositionItems: product.compositionItems.map((item) => ({
            id: item.id,
            material: item.material,
            percentage: item.percentage,
            originCountry: item.originCountry ?? "",
            recycledContentPct: item.recycledContentPct ?? null,
            certifiedOrganic: item.certifiedOrganic,
            notes: item.notes ?? "",
          })),
          supplyChainStages: product.supplyChainStages.map((stage) => ({
            id: stage.id,
            stageType: stage.stageType,
            title: stage.title,
            description: stage.description,
            actorId: stage.actorId ?? "",
            country: stage.country,
            city: stage.city ?? "",
            sequence: stage.sequence,
            energyNotes: stage.energyNotes ?? "",
            waterNotes: stage.waterNotes ?? "",
            certificationNotes: stage.certificationNotes ?? "",
          })),
          transportRecords: product.transportRecords.map((record) => ({
            id: record.id,
            mode: record.mode,
            origin: record.origin,
            destination: record.destination,
            sequence: record.sequence,
            distanceKm: record.distanceKm ?? null,
            emissionsKgCo2: record.emissionsKgCo2 ?? null,
            description: record.description ?? "",
          })),
          evaluations: product.evaluations.map((evaluation) => ({
            id: evaluation.id,
            type: evaluation.type,
            score: evaluation.score ?? null,
            metricLabel: evaluation.metricLabel ?? "",
            metricValue: evaluation.metricValue ?? "",
            summary: evaluation.summary,
            methodology: evaluation.methodology ?? "",
          })),
          certificationIds: product.productCertifications.map((item) => item.certificationId),
          distributionRecords: product.distributionRecords.map((record) => ({
            id: record.id,
            channel: record.channel,
            market: record.market,
            region: record.region ?? "",
            packagingType: record.packagingType ?? "",
            note: record.note ?? "",
          })),
          usageInfo: {
            intendedUse: product.usageInfo?.intendedUse ?? "",
            wearLifeExpectation: product.usageInfo?.wearLifeExpectation ?? "",
            careSummary: product.usageInfo?.careSummary ?? "",
            fitNotes: product.usageInfo?.fitNotes ?? "",
            safetyNotes: product.usageInfo?.safetyNotes ?? "",
          },
          careInstructions: product.careInstructions.map((instruction) => ({
            id: instruction.id,
            label: instruction.label,
            instruction: instruction.instruction,
            sortOrder: instruction.sortOrder,
          })),
          repairServiceRecords: product.repairServiceRecords.map((record) => ({
            id: record.id,
            partnerId: record.partnerId ?? "",
            serviceType: record.serviceType,
            summary: record.summary,
            region: record.region ?? "",
            turnaroundDays: record.turnaroundDays ?? null,
            availability: record.availability ?? "",
          })),
          recyclingRecord: {
            recycledContentPct: product.recyclingRecord?.recycledContentPct ?? null,
            recyclablePct: product.recyclingRecord?.recyclablePct ?? null,
            primaryRoute: product.recyclingRecord?.primaryRoute ?? "",
            sortingGuidance: product.recyclingRecord?.sortingGuidance ?? "",
            note: product.recyclingRecord?.note ?? "",
          },
          endOfLifeRecord: {
            summary: product.endOfLifeRecord?.summary ?? "",
            takeBackProgram: product.endOfLifeRecord?.takeBackProgram ?? "",
            materialSeparation: product.endOfLifeRecord?.materialSeparation ?? "",
            landfillAvoidance: product.endOfLifeRecord?.landfillAvoidance ?? "",
          },
          documentAttachments: product.documentAttachments.map((document) => ({
            id: document.id,
            title: document.title,
            type: document.type,
            url: document.url,
            summary: document.summary ?? "",
          })),
        }}
        brands={editorData.brands}
        companies={editorData.companies}
        certifications={editorData.certifications}
      />
    </Container>
  );
}
