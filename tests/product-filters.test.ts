import { describe, expect, it } from "vitest";
import { validateAdminCredentials } from "@/server/auth/admin-access";
import { parseProductFilters } from "@/server/queries/product-filters";

describe("parseProductFilters", () => {
  it("normalizes array search params into a single filter object", () => {
    const result = parseProductFilters({
      q: ["tee"],
      recyclable: ["true"],
      brand: "studio-meridian",
    });

    expect(result).toEqual({
      q: "tee",
      recyclable: true,
      brand: "studio-meridian",
    });
  });
});

describe("validateAdminCredentials", () => {
  it("only accepts the configured username and password", () => {
    expect(validateAdminCredentials("admin", "admin")).toBe(true);
    expect(validateAdminCredentials("admin", "wrong-password")).toBe(false);
  });
});
