import { z } from "zod";

const searchParamSchema = z.object({
  q: z.string().trim().optional(),
  brand: z.string().trim().optional(),
  material: z.string().trim().optional(),
  country: z.string().trim().optional(),
  certification: z.string().trim().optional(),
  circularity: z.string().trim().optional(),
  recyclable: z
    .enum(["true", "false"])
    .transform((value) => value === "true")
    .optional(),
});

export type ProductFilters = z.infer<typeof searchParamSchema>;

export function parseProductFilters(
  searchParams: Record<string, string | string[] | undefined>,
) {
  const normalized = Object.fromEntries(
    Object.entries(searchParams).map(([key, value]) => [
      key,
      Array.isArray(value) ? value[0] : value,
    ]),
  );

  return searchParamSchema.parse(normalized);
}
