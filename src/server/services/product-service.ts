import { env } from "@/lib/env";
import { prisma } from "@/lib/db";
import { productRepository } from "@/server/repositories/product-repository";
import { parseProductFilters, type ProductFilters } from "@/server/queries/product-filters";
import {
  toPassportMetrics,
  toPassportStages,
  toPassportTransport,
  toProductCard,
} from "@/server/serializers/product-serializers";
import {
  adminProductEditorSchema,
  createProductSchema,
  type AdminProductEditorInput,
  type CreateProductInput,
} from "@/server/services/product-contracts";

export const productService = {
  async getFeaturedProducts() {
    const products = await productRepository.findFeatured(4);
    return products.map(toProductCard);
  },

  async getProductListing(searchParams: Record<string, string | string[] | undefined>) {
    const filters = parseProductFilters(searchParams);
    const [products, filterOptions] = await Promise.all([
      productRepository.findAll(filters),
      productRepository.getFilterOptions(),
    ]);

    return {
      filters,
      filterOptions,
      products: products.map(toProductCard),
    };
  },

  async getPassportBySlug(slug: string) {
    const product = await productRepository.findBySlug(slug);

    if (!product) {
      return null;
    }

    const primaryImage = product.images.find((image) => image.isPrimary) ?? product.images[0];
    const passportUrl = `${env.NEXT_PUBLIC_APP_URL}/passport/${product.slug}`;

    return {
      ...product,
      primaryImage,
      passportUrl,
      qrPayload: product.qrPayload ?? passportUrl,
      metrics: toPassportMetrics(product),
      stages: toPassportStages(product),
      transport: toPassportTransport(product),
    };
  },

  getFilters(searchParams: Record<string, string | string[] | undefined>) {
    return parseProductFilters(searchParams);
  },

  async createProduct(input: CreateProductInput) {
    const parsed = createProductSchema.parse(input);
    const slug = parsed.slug.toLowerCase();

    return productRepository.create({
      slug,
      name: parsed.name,
      referenceCode: parsed.referenceCode,
      summary: parsed.summary,
      description: parsed.description,
      category: parsed.category,
      brand: {
        connect: {
          id: parsed.brandId,
        },
      },
      originCountry: parsed.originCountry || null,
      manufactureCountry: parsed.manufactureCountry || null,
      circularityStrategy: parsed.circularityStrategy || null,
      demoNotice:
        "Draft record created from the admin workflow. Enrich with lifecycle details before publishing.",
      qrPayload: `${env.NEXT_PUBLIC_APP_URL}/passport/${slug}`,
      qrUrl: `${env.NEXT_PUBLIC_APP_URL}/passport/${slug}`,
      usageInfo: {
        create: {
          intendedUse: "Public passport draft",
          careSummary: "Lifecycle and care details pending completion.",
        },
      },
      passportAccessRecords: {
        create: {
          stakeholderType: "admin",
          accessLevel: "draft",
          note: "Starter CRUD record for future admin workflows.",
        },
      },
    });
  },

  async updateProduct(id: string, input: Partial<CreateProductInput>) {
    return productRepository.update(id, {
      ...(input.name ? { name: input.name } : {}),
      ...(input.slug ? { slug: input.slug.toLowerCase() } : {}),
      ...(input.referenceCode ? { referenceCode: input.referenceCode } : {}),
      ...(input.summary ? { summary: input.summary } : {}),
      ...(input.description ? { description: input.description } : {}),
      ...(input.category ? { category: input.category } : {}),
      ...(input.originCountry !== undefined
        ? { originCountry: input.originCountry || null }
        : {}),
      ...(input.manufactureCountry !== undefined
        ? { manufactureCountry: input.manufactureCountry || null }
        : {}),
      ...(input.circularityStrategy !== undefined
        ? { circularityStrategy: input.circularityStrategy || null }
        : {}),
    });
  },

  async deleteProduct(id: string) {
    return productRepository.remove(id);
  },

  async getAdminBootstrap() {
    const [brands, products] = await Promise.all([
      productRepository.listBrands(),
      productRepository.findAll({} satisfies ProductFilters),
    ]);

    return {
      brands,
      products: products.map(toProductCard),
    };
  },

  async getAdminEditorData(id: string) {
    const [product, brands, companies, certifications] = await Promise.all([
      productRepository.findById(id),
      productRepository.listBrands(),
      productRepository.listCompanies(),
      productRepository.listCertifications(),
    ]);

    if (!product) return null;

    return {
      product,
      brands,
      companies,
      certifications,
    };
  },

  async replaceProductPassport(id: string, input: AdminProductEditorInput) {
    const parsed = adminProductEditorSchema.parse(input);
    const passportUrl = `${env.NEXT_PUBLIC_APP_URL}/passport/${parsed.slug.toLowerCase()}`;

    return prisma.$transaction(async (tx) => {
      await tx.product.update({
        where: { id },
        data: {
          name: parsed.name,
          slug: parsed.slug.toLowerCase(),
          referenceCode: parsed.referenceCode,
          summary: parsed.summary,
          description: parsed.description,
          category: parsed.category,
          subcategory: parsed.subcategory || null,
          brandId: parsed.brandId,
          originCountry: parsed.originCountry || null,
          manufactureCountry: parsed.manufactureCountry || null,
          packaging: parsed.packaging || null,
          weightGrams: parsed.weightGrams ?? null,
          circularityStrategy: parsed.circularityStrategy || null,
          environmentalSummary: parsed.environmentalSummary || null,
          socialSummary: parsed.socialSummary || null,
          healthSummary: parsed.healthSummary || null,
          animalSummary: parsed.animalSummary || null,
          sustainabilityScore: parsed.sustainabilityScore ?? null,
          demoNotice: parsed.demoNotice || null,
          qrPayload: passportUrl,
          qrUrl: passportUrl,
        },
      });

      await Promise.all([
        tx.productImage.deleteMany({ where: { productId: id } }),
        tx.productIdentifier.deleteMany({ where: { productId: id } }),
        tx.productCompositionItem.deleteMany({ where: { productId: id } }),
        tx.supplyChainStage.deleteMany({ where: { productId: id } }),
        tx.transportRecord.deleteMany({ where: { productId: id } }),
        tx.evaluation.deleteMany({ where: { productId: id } }),
        tx.productCertification.deleteMany({ where: { productId: id } }),
        tx.distributionRecord.deleteMany({ where: { productId: id } }),
        tx.careInstruction.deleteMany({ where: { productId: id } }),
        tx.repairServiceRecord.deleteMany({ where: { productId: id } }),
        tx.documentAttachment.deleteMany({ where: { productId: id } }),
        tx.usageInfo.deleteMany({ where: { productId: id } }),
        tx.recyclingRecord.deleteMany({ where: { productId: id } }),
        tx.endOfLifeRecord.deleteMany({ where: { productId: id } }),
      ]);

      if (parsed.images.length > 0) {
        await tx.productImage.createMany({
          data: parsed.images.map((image, index) => ({
            productId: id,
            url: image.url,
            altText: image.altText,
            position: image.position ?? index,
            isPrimary: image.isPrimary,
          })),
        });
      }

      if (parsed.identifiers.length > 0) {
        await tx.productIdentifier.createMany({
          data: parsed.identifiers.map((identifier) => ({
            productId: id,
            type: identifier.type,
            value: identifier.value,
            issuer: identifier.issuer || null,
            isPrimary: identifier.isPrimary,
          })),
        });
      }

      if (parsed.compositionItems.length > 0) {
        await tx.productCompositionItem.createMany({
          data: parsed.compositionItems.map((item) => ({
            productId: id,
            material: item.material,
            percentage: item.percentage,
            originCountry: item.originCountry || null,
            recycledContentPct: item.recycledContentPct ?? null,
            certifiedOrganic: item.certifiedOrganic,
            notes: item.notes || null,
          })),
        });
      }

      if (parsed.supplyChainStages.length > 0) {
        await tx.supplyChainStage.createMany({
          data: parsed.supplyChainStages.map((stage) => ({
            productId: id,
            actorId: stage.actorId || null,
            stageType: stage.stageType,
            title: stage.title,
            description: stage.description,
            country: stage.country,
            city: stage.city || null,
            sequence: stage.sequence,
            energyNotes: stage.energyNotes || null,
            waterNotes: stage.waterNotes || null,
            certificationNotes: stage.certificationNotes || null,
          })),
        });
      }

      if (parsed.transportRecords.length > 0) {
        await tx.transportRecord.createMany({
          data: parsed.transportRecords.map((record) => ({
            productId: id,
            mode: record.mode,
            origin: record.origin,
            destination: record.destination,
            sequence: record.sequence,
            distanceKm: record.distanceKm ?? null,
            emissionsKgCo2: record.emissionsKgCo2 ?? null,
            description: record.description || null,
          })),
        });
      }

      if (parsed.evaluations.length > 0) {
        await tx.evaluation.createMany({
          data: parsed.evaluations.map((evaluation) => ({
            productId: id,
            type: evaluation.type,
            score: evaluation.score ?? null,
            metricLabel: evaluation.metricLabel || null,
            metricValue: evaluation.metricValue || null,
            summary: evaluation.summary,
            methodology: evaluation.methodology || null,
          })),
        });
      }

      if (parsed.certificationIds.length > 0) {
        await tx.productCertification.createMany({
          data: parsed.certificationIds.map((certificationId) => ({
            productId: id,
            certificationId,
            scope: "Public passport",
          })),
        });
      }

      if (parsed.distributionRecords.length > 0) {
        await tx.distributionRecord.createMany({
          data: parsed.distributionRecords.map((record) => ({
            productId: id,
            channel: record.channel,
            market: record.market,
            region: record.region || null,
            packagingType: record.packagingType || null,
            note: record.note || null,
          })),
        });
      }

      if (parsed.usageInfo.intendedUse || parsed.usageInfo.careSummary || parsed.usageInfo.wearLifeExpectation || parsed.usageInfo.fitNotes || parsed.usageInfo.safetyNotes) {
        await tx.usageInfo.create({
          data: {
            productId: id,
            intendedUse: parsed.usageInfo.intendedUse || "Not specified",
            wearLifeExpectation: parsed.usageInfo.wearLifeExpectation || null,
            careSummary: parsed.usageInfo.careSummary || null,
            fitNotes: parsed.usageInfo.fitNotes || null,
            safetyNotes: parsed.usageInfo.safetyNotes || null,
          },
        });
      }

      if (parsed.careInstructions.length > 0) {
        await tx.careInstruction.createMany({
          data: parsed.careInstructions.map((instruction) => ({
            productId: id,
            label: instruction.label,
            instruction: instruction.instruction,
            sortOrder: instruction.sortOrder,
          })),
        });
      }

      if (parsed.repairServiceRecords.length > 0) {
        await tx.repairServiceRecord.createMany({
          data: parsed.repairServiceRecords.map((record) => ({
            productId: id,
            partnerId: record.partnerId || null,
            serviceType: record.serviceType,
            summary: record.summary,
            region: record.region || null,
            turnaroundDays: record.turnaroundDays ?? null,
            availability: record.availability || null,
          })),
        });
      }

      if (
        parsed.recyclingRecord.primaryRoute ||
        parsed.recyclingRecord.sortingGuidance ||
        parsed.recyclingRecord.recyclablePct !== null ||
        parsed.recyclingRecord.recycledContentPct !== null
      ) {
        await tx.recyclingRecord.create({
          data: {
            productId: id,
            recycledContentPct: parsed.recyclingRecord.recycledContentPct ?? null,
            recyclablePct: parsed.recyclingRecord.recyclablePct ?? null,
            primaryRoute: parsed.recyclingRecord.primaryRoute || "Not specified",
            sortingGuidance: parsed.recyclingRecord.sortingGuidance || "Not specified",
            note: parsed.recyclingRecord.note || null,
          },
        });
      }

      if (
        parsed.endOfLifeRecord.summary ||
        parsed.endOfLifeRecord.takeBackProgram ||
        parsed.endOfLifeRecord.materialSeparation ||
        parsed.endOfLifeRecord.landfillAvoidance
      ) {
        await tx.endOfLifeRecord.create({
          data: {
            productId: id,
            summary: parsed.endOfLifeRecord.summary || "Not specified",
            takeBackProgram: parsed.endOfLifeRecord.takeBackProgram || null,
            materialSeparation: parsed.endOfLifeRecord.materialSeparation || null,
            landfillAvoidance: parsed.endOfLifeRecord.landfillAvoidance || null,
          },
        });
      }

      if (parsed.documentAttachments.length > 0) {
        await tx.documentAttachment.createMany({
          data: parsed.documentAttachments.map((document) => ({
            productId: id,
            title: document.title,
            type: document.type,
            url: document.url,
            summary: document.summary || null,
          })),
        });
      }

      return productRepository.findById(id);
    });
  },
};
