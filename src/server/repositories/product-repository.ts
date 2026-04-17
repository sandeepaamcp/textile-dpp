import { prisma } from "@/lib/db";
import type { ProductFilters } from "@/server/queries/product-filters";
import type { Prisma } from "@prisma/client";

const productInclude = {
  brand: true,
  images: {
    orderBy: {
      position: "asc",
    },
  },
  identifiers: true,
  compositionItems: true,
  supplyChainStages: {
    include: {
      actor: true,
    },
    orderBy: {
      sequence: "asc",
    },
  },
  transportRecords: {
    orderBy: {
      sequence: "asc",
    },
  },
  evaluations: true,
  productCertifications: {
    include: {
      certification: true,
    },
  },
  distributionRecords: true,
  usageInfo: true,
  careInstructions: {
    orderBy: {
      sortOrder: "asc",
    },
  },
  repairServiceRecords: {
    include: {
      partner: true,
    },
  },
  endOfLifeRecord: true,
  recyclingRecord: true,
  documentAttachments: true,
  passportAccessRecords: true,
} satisfies Prisma.ProductInclude;

export type ProductWithRelations = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

function createWhere(filters: ProductFilters): Prisma.ProductWhereInput {
  return {
    AND: [
      filters.q
        ? {
            OR: [
              { name: { contains: filters.q, mode: "insensitive" } },
              { summary: { contains: filters.q, mode: "insensitive" } },
              { referenceCode: { contains: filters.q, mode: "insensitive" } },
              { description: { contains: filters.q, mode: "insensitive" } },
            ],
          }
        : {},
      filters.brand
        ? { brand: { slug: filters.brand } }
        : {},
      filters.material
        ? {
            compositionItems: {
              some: {
                material: { contains: filters.material, mode: "insensitive" },
              },
            },
          }
        : {},
      filters.country
        ? {
            OR: [
              { originCountry: { equals: filters.country, mode: "insensitive" } },
              {
                supplyChainStages: {
                  some: {
                    country: { equals: filters.country, mode: "insensitive" },
                  },
                },
              },
            ],
          }
        : {},
      filters.certification
        ? {
            productCertifications: {
              some: {
                certification: {
                  name: {
                    contains: filters.certification,
                    mode: "insensitive",
                  },
                },
              },
            },
          }
        : {},
      filters.circularity
        ? {
            circularityStrategy: {
              contains: filters.circularity,
              mode: "insensitive",
            },
          }
        : {},
      filters.recyclable
        ? {
            recyclingRecord: {
              recyclablePct: {
                gte: 50,
              },
            },
          }
        : {},
    ],
  };
}

export const productRepository = {
  findFeatured(limit = 4) {
    return prisma.product.findMany({
      take: limit,
      orderBy: [{ sustainabilityScore: "desc" }, { updatedAt: "desc" }],
      include: productInclude,
    });
  },

  findAll(filters: ProductFilters = {}) {
    return prisma.product.findMany({
      where: createWhere(filters),
      orderBy: [{ updatedAt: "desc" }, { name: "asc" }],
      include: productInclude,
    });
  },

  findBySlug(slug: string) {
    return prisma.product.findUnique({
      where: { slug },
      include: productInclude,
    });
  },

  findById(id: string) {
    return prisma.product.findUnique({
      where: { id },
      include: productInclude,
    });
  },

  async getFilterOptions() {
    const [brands, materials, countries, certifications, strategies] = await Promise.all([
      prisma.brand.findMany({ orderBy: { name: "asc" }, select: { slug: true, name: true } }),
      prisma.productCompositionItem.findMany({
        distinct: ["material"],
        orderBy: { material: "asc" },
        select: { material: true },
      }),
      prisma.supplyChainStage.findMany({
        distinct: ["country"],
        orderBy: { country: "asc" },
        select: { country: true },
      }),
      prisma.certification.findMany({
        orderBy: { name: "asc" },
        select: { name: true },
      }),
      prisma.product.findMany({
        where: { circularityStrategy: { not: null } },
        distinct: ["circularityStrategy"],
        orderBy: { circularityStrategy: "asc" },
        select: { circularityStrategy: true },
      }),
    ]);

    return {
      brands: brands.map((brand) => `${brand.slug}|${brand.name}`),
      materials: materials.map((item) => item.material),
      countries: countries.map((item) => item.country),
      certifications: certifications.map((item) => item.name),
      circularityStrategies: strategies
        .map((item) => item.circularityStrategy)
        .filter((item): item is string => Boolean(item)),
    };
  },

  create(data: Prisma.ProductCreateInput) {
    return prisma.product.create({
      data,
      include: productInclude,
    });
  },

  update(id: string, data: Prisma.ProductUpdateInput) {
    return prisma.product.update({
      where: { id },
      data,
      include: productInclude,
    });
  },

  remove(id: string) {
    return prisma.product.delete({
      where: { id },
    });
  },

  listBrands() {
    return prisma.brand.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true },
    });
  },

  listCompanies() {
    return prisma.company.findMany({
      orderBy: [{ name: "asc" }],
      select: { id: true, name: true, role: true, country: true },
    });
  },

  listCertifications() {
    return prisma.certification.findMany({
      orderBy: { name: "asc" },
      select: { id: true, name: true, issuer: true },
    });
  },
};
