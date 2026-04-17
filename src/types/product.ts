import type { EvaluationType, TransportMode } from "@prisma/client";

export type ProductCardView = {
  id: string;
  slug: string;
  name: string;
  referenceCode: string;
  brandName: string;
  summary: string;
  category: string;
  imageUrl: string;
  imageAlt: string;
  materials: string[];
  countries: string[];
  certifications: string[];
  circularityStrategy: string | null;
  recyclablePct: number | null;
};

export type FilterOptions = {
  brands: string[];
  materials: string[];
  countries: string[];
  certifications: string[];
  circularityStrategies: string[];
};

export type PassportMetricView = {
  type: EvaluationType;
  score: number | null;
  summary: string;
  metricLabel: string | null;
  metricValue: string | null;
};

export type PassportStageView = {
  title: string;
  stageType: string;
  description: string;
  actorName: string | null;
  location: string;
  sequence: number;
  certificationNotes: string | null;
  energyNotes: string | null;
  waterNotes: string | null;
};

export type PassportTransportView = {
  mode: TransportMode;
  origin: string;
  destination: string;
  distanceKm: number | null;
  emissionsKgCo2: number | null;
  description: string | null;
  sequence: number;
};
