import { describe, expect, it } from "vitest";
import { createQrSvg } from "@/lib/qr";

describe("createQrSvg", () => {
  it("returns a valid svg payload", async () => {
    const svg = await createQrSvg("https://example.com/passport/demo");

    expect(svg.startsWith("<svg")).toBe(true);
    expect(svg.includes("</svg>")).toBe(true);
  });
});
