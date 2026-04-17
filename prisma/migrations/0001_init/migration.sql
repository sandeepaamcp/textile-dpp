-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "public"."Visibility" AS ENUM ('PUBLIC', 'INTERNAL', 'REGULATOR', 'DEMO_ONLY');

-- CreateEnum
CREATE TYPE "public"."IdentifierType" AS ENUM ('QR_URL', 'UUID', 'SKU', 'BATCH', 'INTERNAL_REF');

-- CreateEnum
CREATE TYPE "public"."CompanyRole" AS ENUM ('BRAND', 'SUPPLIER', 'MILL', 'MANUFACTURER', 'LOGISTICS', 'DISTRIBUTOR', 'REPAIR_PARTNER', 'RECYCLER', 'CERTIFIER');

-- CreateEnum
CREATE TYPE "public"."StageType" AS ENUM ('MATERIAL_SOURCING', 'SPINNING', 'WEAVING', 'KNITTING', 'DYEING', 'CUT_MAKE_TRIM', 'ASSEMBLY', 'FINISHING', 'PACKAGING', 'QUALITY_ASSURANCE', 'DISTRIBUTION');

-- CreateEnum
CREATE TYPE "public"."TransportMode" AS ENUM ('SEA', 'ROAD', 'RAIL', 'AIR');

-- CreateEnum
CREATE TYPE "public"."EvaluationType" AS ENUM ('ENVIRONMENTAL', 'SOCIAL', 'HEALTH', 'ANIMAL', 'CIRCULARITY', 'COMPLIANCE');

-- CreateEnum
CREATE TYPE "public"."DocumentType" AS ENUM ('CERTIFICATE', 'AUDIT', 'REPORT', 'CARE_GUIDE', 'MANUAL', 'DECLARATION');

-- CreateTable
CREATE TABLE "public"."Brand" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "website" TEXT,
    "headquartersCountry" TEXT,
    "sustainabilityFocus" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Brand_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Product" (
    "id" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "referenceCode" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "subcategory" TEXT,
    "originCountry" TEXT,
    "manufactureCountry" TEXT,
    "packaging" TEXT,
    "weightGrams" INTEGER,
    "circularityStrategy" TEXT,
    "environmentalSummary" TEXT,
    "socialSummary" TEXT,
    "healthSummary" TEXT,
    "animalSummary" TEXT,
    "sustainabilityScore" INTEGER,
    "demoNotice" TEXT,
    "qrPayload" TEXT,
    "qrUrl" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',
    "lastVerifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "brandId" TEXT NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProductImage" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "altText" TEXT NOT NULL,
    "position" INTEGER NOT NULL DEFAULT 0,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ProductImage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProductIdentifier" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "type" "public"."IdentifierType" NOT NULL,
    "value" TEXT NOT NULL,
    "issuer" TEXT,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "ProductIdentifier_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProductCompositionItem" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "material" TEXT NOT NULL,
    "percentage" INTEGER NOT NULL,
    "originCountry" TEXT,
    "recycledContentPct" INTEGER,
    "certifiedOrganic" BOOLEAN NOT NULL DEFAULT false,
    "notes" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "ProductCompositionItem_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Company" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "role" "public"."CompanyRole" NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT,
    "description" TEXT,
    "website" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "Company_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SupplyChainStage" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "actorId" TEXT,
    "stageType" "public"."StageType" NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "city" TEXT,
    "sequence" INTEGER NOT NULL,
    "energyNotes" TEXT,
    "waterNotes" TEXT,
    "certificationNotes" TEXT,
    "startedAt" TIMESTAMP(3),
    "completedAt" TIMESTAMP(3),
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "SupplyChainStage_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."TransportRecord" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "mode" "public"."TransportMode" NOT NULL,
    "origin" TEXT NOT NULL,
    "destination" TEXT NOT NULL,
    "sequence" INTEGER NOT NULL,
    "distanceKm" INTEGER,
    "emissionsKgCo2" DOUBLE PRECISION,
    "description" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "TransportRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Evaluation" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "type" "public"."EvaluationType" NOT NULL,
    "score" INTEGER,
    "metricLabel" TEXT,
    "metricValue" TEXT,
    "summary" TEXT NOT NULL,
    "methodology" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "Evaluation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Certification" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "code" TEXT,
    "issuer" TEXT NOT NULL,
    "description" TEXT,
    "website" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "Certification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ProductCertification" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "scope" TEXT,
    "note" TEXT,
    "certifiedAt" TIMESTAMP(3),
    "expiresAt" TIMESTAMP(3),
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "ProductCertification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."DistributionRecord" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "channel" TEXT NOT NULL,
    "market" TEXT NOT NULL,
    "region" TEXT,
    "packagingType" TEXT,
    "note" TEXT,
    "launchedAt" TIMESTAMP(3),
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "DistributionRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."UsageInfo" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "intendedUse" TEXT NOT NULL,
    "wearLifeExpectation" TEXT,
    "careSummary" TEXT,
    "fitNotes" TEXT,
    "safetyNotes" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "UsageInfo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."CareInstruction" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "instruction" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "CareInstruction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."RepairServiceRecord" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "partnerId" TEXT,
    "serviceType" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "region" TEXT,
    "turnaroundDays" INTEGER,
    "availability" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "RepairServiceRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."EndOfLifeRecord" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "takeBackProgram" TEXT,
    "materialSeparation" TEXT,
    "landfillAvoidance" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "EndOfLifeRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."RecyclingRecord" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "recycledContentPct" INTEGER,
    "recyclablePct" INTEGER,
    "primaryRoute" TEXT NOT NULL,
    "sortingGuidance" TEXT NOT NULL,
    "note" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "RecyclingRecord_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."DocumentAttachment" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "type" "public"."DocumentType" NOT NULL,
    "url" TEXT NOT NULL,
    "summary" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'PUBLIC',

    CONSTRAINT "DocumentAttachment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PassportAccessRecord" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "stakeholderType" TEXT NOT NULL,
    "accessLevel" TEXT NOT NULL,
    "note" TEXT,
    "visibility" "public"."Visibility" NOT NULL DEFAULT 'INTERNAL',

    CONSTRAINT "PassportAccessRecord_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Brand_slug_key" ON "public"."Brand"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Product_slug_key" ON "public"."Product"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "Product_referenceCode_key" ON "public"."Product"("referenceCode");

-- CreateIndex
CREATE UNIQUE INDEX "Company_slug_key" ON "public"."Company"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "ProductCertification_productId_certificationId_key" ON "public"."ProductCertification"("productId", "certificationId");

-- CreateIndex
CREATE UNIQUE INDEX "UsageInfo_productId_key" ON "public"."UsageInfo"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "EndOfLifeRecord_productId_key" ON "public"."EndOfLifeRecord"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "RecyclingRecord_productId_key" ON "public"."RecyclingRecord"("productId");

-- AddForeignKey
ALTER TABLE "public"."Product" ADD CONSTRAINT "Product_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "public"."Brand"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductImage" ADD CONSTRAINT "ProductImage_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductIdentifier" ADD CONSTRAINT "ProductIdentifier_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductCompositionItem" ADD CONSTRAINT "ProductCompositionItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SupplyChainStage" ADD CONSTRAINT "SupplyChainStage_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SupplyChainStage" ADD CONSTRAINT "SupplyChainStage_actorId_fkey" FOREIGN KEY ("actorId") REFERENCES "public"."Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."TransportRecord" ADD CONSTRAINT "TransportRecord_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Evaluation" ADD CONSTRAINT "Evaluation_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductCertification" ADD CONSTRAINT "ProductCertification_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ProductCertification" ADD CONSTRAINT "ProductCertification_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "public"."Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DistributionRecord" ADD CONSTRAINT "DistributionRecord_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."UsageInfo" ADD CONSTRAINT "UsageInfo_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."CareInstruction" ADD CONSTRAINT "CareInstruction_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."RepairServiceRecord" ADD CONSTRAINT "RepairServiceRecord_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."RepairServiceRecord" ADD CONSTRAINT "RepairServiceRecord_partnerId_fkey" FOREIGN KEY ("partnerId") REFERENCES "public"."Company"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."EndOfLifeRecord" ADD CONSTRAINT "EndOfLifeRecord_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."RecyclingRecord" ADD CONSTRAINT "RecyclingRecord_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DocumentAttachment" ADD CONSTRAINT "DocumentAttachment_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PassportAccessRecord" ADD CONSTRAINT "PassportAccessRecord_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;

