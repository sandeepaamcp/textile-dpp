import { z } from "zod";

export const createProductSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  referenceCode: z.string().min(2),
  summary: z.string().min(10),
  description: z.string().min(20),
  category: z.string().min(2),
  brandId: z.string().uuid(),
  originCountry: z.string().min(2).optional().or(z.literal("")),
  manufactureCountry: z.string().min(2).optional().or(z.literal("")),
  circularityStrategy: z.string().min(2).optional().or(z.literal("")),
});

export type CreateProductInput = z.infer<typeof createProductSchema>;

const imageInputSchema = z.object({
  id: z.string().optional(),
  url: z.string().url(),
  altText: z.string().min(2),
  position: z.number().int().min(0).default(0),
  isPrimary: z.boolean().default(false),
});

const identifierInputSchema = z.object({
  id: z.string().optional(),
  type: z.enum(["QR_URL", "UUID", "SKU", "BATCH", "INTERNAL_REF"]),
  value: z.string().min(1),
  issuer: z.string().optional().or(z.literal("")),
  isPrimary: z.boolean().default(false),
});

const compositionInputSchema = z.object({
  id: z.string().optional(),
  material: z.string().min(1),
  percentage: z.number().int().min(0).max(100),
  originCountry: z.string().optional().or(z.literal("")),
  recycledContentPct: z.number().int().min(0).max(100).nullable().optional(),
  certifiedOrganic: z.boolean().default(false),
  notes: z.string().optional().or(z.literal("")),
});

const supplyChainStageInputSchema = z.object({
  id: z.string().optional(),
  stageType: z.enum([
    "MATERIAL_SOURCING",
    "SPINNING",
    "WEAVING",
    "KNITTING",
    "DYEING",
    "CUT_MAKE_TRIM",
    "ASSEMBLY",
    "FINISHING",
    "PACKAGING",
    "QUALITY_ASSURANCE",
    "DISTRIBUTION",
  ]),
  title: z.string().min(1),
  description: z.string().min(1),
  actorId: z.string().optional().or(z.literal("")),
  country: z.string().min(1),
  city: z.string().optional().or(z.literal("")),
  sequence: z.number().int().min(1),
  energyNotes: z.string().optional().or(z.literal("")),
  waterNotes: z.string().optional().or(z.literal("")),
  certificationNotes: z.string().optional().or(z.literal("")),
});

const transportRecordInputSchema = z.object({
  id: z.string().optional(),
  mode: z.enum(["SEA", "ROAD", "RAIL", "AIR"]),
  origin: z.string().min(1),
  destination: z.string().min(1),
  sequence: z.number().int().min(1),
  distanceKm: z.number().int().min(0).nullable().optional(),
  emissionsKgCo2: z.number().min(0).nullable().optional(),
  description: z.string().optional().or(z.literal("")),
});

const evaluationInputSchema = z.object({
  id: z.string().optional(),
  type: z.enum([
    "ENVIRONMENTAL",
    "SOCIAL",
    "HEALTH",
    "ANIMAL",
    "CIRCULARITY",
    "COMPLIANCE",
  ]),
  score: z.number().int().min(0).max(100).nullable().optional(),
  metricLabel: z.string().optional().or(z.literal("")),
  metricValue: z.string().optional().or(z.literal("")),
  summary: z.string().min(1),
  methodology: z.string().optional().or(z.literal("")),
});

const distributionInputSchema = z.object({
  id: z.string().optional(),
  channel: z.string().min(1),
  market: z.string().min(1),
  region: z.string().optional().or(z.literal("")),
  packagingType: z.string().optional().or(z.literal("")),
  note: z.string().optional().or(z.literal("")),
});

const careInstructionInputSchema = z.object({
  id: z.string().optional(),
  label: z.string().min(1),
  instruction: z.string().min(1),
  sortOrder: z.number().int().min(0),
});

const repairInputSchema = z.object({
  id: z.string().optional(),
  partnerId: z.string().optional().or(z.literal("")),
  serviceType: z.string().min(1),
  summary: z.string().min(1),
  region: z.string().optional().or(z.literal("")),
  turnaroundDays: z.number().int().min(0).nullable().optional(),
  availability: z.string().optional().or(z.literal("")),
});

const documentInputSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1),
  type: z.enum(["CERTIFICATE", "AUDIT", "REPORT", "CARE_GUIDE", "MANUAL", "DECLARATION"]),
  url: z.string().url(),
  summary: z.string().optional().or(z.literal("")),
});

export const adminProductEditorSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
  referenceCode: z.string().min(2),
  summary: z.string().min(10),
  description: z.string().min(20),
  category: z.string().min(2),
  subcategory: z.string().optional().or(z.literal("")),
  brandId: z.string().uuid(),
  originCountry: z.string().optional().or(z.literal("")),
  manufactureCountry: z.string().optional().or(z.literal("")),
  packaging: z.string().optional().or(z.literal("")),
  weightGrams: z.number().int().min(0).nullable().optional(),
  circularityStrategy: z.string().optional().or(z.literal("")),
  environmentalSummary: z.string().optional().or(z.literal("")),
  socialSummary: z.string().optional().or(z.literal("")),
  healthSummary: z.string().optional().or(z.literal("")),
  animalSummary: z.string().optional().or(z.literal("")),
  sustainabilityScore: z.number().int().min(0).max(100).nullable().optional(),
  demoNotice: z.string().optional().or(z.literal("")),
  images: z.array(imageInputSchema),
  identifiers: z.array(identifierInputSchema),
  compositionItems: z.array(compositionInputSchema),
  supplyChainStages: z.array(supplyChainStageInputSchema),
  transportRecords: z.array(transportRecordInputSchema),
  evaluations: z.array(evaluationInputSchema),
  certificationIds: z.array(z.string().uuid()),
  distributionRecords: z.array(distributionInputSchema),
  usageInfo: z.object({
    intendedUse: z.string().optional().or(z.literal("")),
    wearLifeExpectation: z.string().optional().or(z.literal("")),
    careSummary: z.string().optional().or(z.literal("")),
    fitNotes: z.string().optional().or(z.literal("")),
    safetyNotes: z.string().optional().or(z.literal("")),
  }),
  careInstructions: z.array(careInstructionInputSchema),
  repairServiceRecords: z.array(repairInputSchema),
  recyclingRecord: z.object({
    recycledContentPct: z.number().int().min(0).max(100).nullable().optional(),
    recyclablePct: z.number().int().min(0).max(100).nullable().optional(),
    primaryRoute: z.string().optional().or(z.literal("")),
    sortingGuidance: z.string().optional().or(z.literal("")),
    note: z.string().optional().or(z.literal("")),
  }),
  endOfLifeRecord: z.object({
    summary: z.string().optional().or(z.literal("")),
    takeBackProgram: z.string().optional().or(z.literal("")),
    materialSeparation: z.string().optional().or(z.literal("")),
    landfillAvoidance: z.string().optional().or(z.literal("")),
  }),
  documentAttachments: z.array(documentInputSchema),
});

export type AdminProductEditorInput = z.infer<typeof adminProductEditorSchema>;
export type AdminProductEditorFormValues = z.input<typeof adminProductEditorSchema>;
