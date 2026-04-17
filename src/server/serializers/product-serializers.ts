import type { ProductWithRelations } from "@/server/repositories/product-repository";
import type {
  PassportMetricView,
  PassportStageView,
  PassportTransportView,
  ProductCardView,
} from "@/types/product";

export function toProductCard(product: ProductWithRelations): ProductCardView {
  const primaryImage = product.images.find((image) => image.isPrimary) ?? product.images[0];

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    referenceCode: product.referenceCode,
    brandName: product.brand.name,
    summary: product.summary,
    category: product.category,
    imageUrl:
      primaryImage?.url ??
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    imageAlt: primaryImage?.altText ?? product.name,
    materials: product.compositionItems.map((item) => item.material),
    countries: [...new Set(product.supplyChainStages.map((stage) => stage.country))],
    certifications: product.productCertifications.map(
      ({ certification }) => certification.name,
    ),
    circularityStrategy: product.circularityStrategy,
    recyclablePct: product.recyclingRecord?.recyclablePct ?? null,
  };
}

export function toPassportMetrics(product: ProductWithRelations): PassportMetricView[] {
  return product.evaluations.map((item) => ({
    type: item.type,
    score: item.score,
    summary: item.summary,
    metricLabel: item.metricLabel,
    metricValue: item.metricValue,
  }));
}

export function toPassportStages(product: ProductWithRelations): PassportStageView[] {
  return product.supplyChainStages.map((stage) => ({
    title: stage.title,
    stageType: stage.stageType,
    description: stage.description,
    actorName: stage.actor?.name ?? null,
    location: [stage.city, stage.country].filter(Boolean).join(", "),
    sequence: stage.sequence,
    certificationNotes: stage.certificationNotes,
    energyNotes: stage.energyNotes,
    waterNotes: stage.waterNotes,
  }));
}

export function toPassportTransport(product: ProductWithRelations): PassportTransportView[] {
  return product.transportRecords.map((item) => ({
    mode: item.mode,
    origin: item.origin,
    destination: item.destination,
    distanceKm: item.distanceKm,
    emissionsKgCo2: item.emissionsKgCo2,
    description: item.description,
    sequence: item.sequence,
  }));
}
