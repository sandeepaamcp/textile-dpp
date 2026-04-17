import { PDFDocument, PDFPage, StandardFonts, rgb } from "pdf-lib";
import { createQrDataUrl } from "@/lib/qr";
import { formatDate, formatPercent, formatWeight } from "@/lib/format";
import { productService } from "@/server/services/product-service";

function unwrapDataUrl(dataUrl: string) {
  const [, base64] = dataUrl.split(",", 2);
  return Buffer.from(base64, "base64");
}

function drawWrappedText(
  page: PDFPage,
  text: string,
  options: {
    x: number;
    y: number;
    maxWidth: number;
    font: Awaited<ReturnType<PDFDocument["embedFont"]>>;
    size: number;
    color?: ReturnType<typeof rgb>;
    lineHeight?: number;
  },
) {
  const { x, y, maxWidth, font, size, color = rgb(0.12, 0.12, 0.12), lineHeight = size + 4 } = options;

  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }

  if (current) lines.push(current);

  lines.forEach((line, index) => {
    page.drawText(line, {
      x,
      y: y - index * lineHeight,
      size,
      font,
      color,
    });
  });

  return y - lines.length * lineHeight;
}

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const passport = await productService.getPassportBySlug(slug);

  if (!passport) {
    return new Response("Passport not found", { status: 404 });
  }

  const pdf = await PDFDocument.create();
  const page = pdf.addPage([842, 595]);
  const [serif, sans, sansBold] = await Promise.all([
    pdf.embedFont(StandardFonts.TimesRomanBold),
    pdf.embedFont(StandardFonts.Helvetica),
    pdf.embedFont(StandardFonts.HelveticaBold),
  ]);
  const qrPng = await pdf.embedPng(unwrapDataUrl(await createQrDataUrl(passport.qrPayload)));

  page.drawRectangle({
    x: 0,
    y: 0,
    width: 842,
    height: 595,
    color: rgb(0.95, 0.94, 0.91),
  });

  page.drawRectangle({
    x: 24,
    y: 24,
    width: 794,
    height: 547,
    color: rgb(1, 1, 1),
    borderColor: rgb(0.85, 0.82, 0.76),
    borderWidth: 1,
  });

  page.drawText(passport.brand.name.toUpperCase(), {
    x: 48,
    y: 534,
    size: 11,
    font: sansBold,
    color: rgb(0.36, 0.37, 0.34),
  });

  page.drawText(passport.name, {
    x: 48,
    y: 500,
    size: 28,
    font: serif,
    color: rgb(0.08, 0.08, 0.07),
  });

  const afterSummaryY = drawWrappedText(page, passport.summary, {
    x: 48,
    y: 468,
    maxWidth: 470,
    font: sans,
    size: 12,
    color: rgb(0.24, 0.25, 0.23),
    lineHeight: 18,
  });

  page.drawImage(qrPng, {
    x: 634,
    y: 420,
    width: 140,
    height: 140,
  });

  page.drawText("Scan Passport", {
    x: 654,
    y: 402,
    size: 11,
    font: sansBold,
    color: rgb(0.07, 0.19, 0.16),
  });

  const cards = [
    ["Reference", passport.referenceCode],
    ["QR-linked ID", passport.referenceCode],
    ["Weight", formatWeight(passport.weightGrams)],
    ["Verified", formatDate(passport.lastVerifiedAt)],
  ];
  const cardHeight = 62;
  const cardRowGap = 16;
  const cardsTopY = afterSummaryY - 10;

  cards.forEach(([label, value], index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 48 + col * 220;
    const y = cardsTopY - cardHeight - row * (cardHeight + cardRowGap);

    page.drawRectangle({
      x,
      y,
      width: 196,
      height: cardHeight,
      color: rgb(0.95, 0.94, 0.91),
      borderColor: rgb(0.87, 0.84, 0.79),
      borderWidth: 1,
    });

    page.drawText(label.toUpperCase(), {
      x: x + 14,
      y: y + 45,
      size: 8,
      font: sansBold,
      color: rgb(0.42, 0.42, 0.39),
    });

    page.drawText(value, {
      x: x + 14,
      y: y + 21,
      size: 15,
      font: sansBold,
      color: rgb(0.11, 0.11, 0.1),
    });
  });

  const cardsBottomY = cardsTopY - cardHeight * 2 - cardRowGap;
  let cursorY = cardsBottomY - 34;

  const sectionTitle = (title: string) => {
    page.drawText(title, {
      x: 48,
      y: cursorY,
      size: 13,
      font: sansBold,
      color: rgb(0.07, 0.19, 0.16),
    });
    cursorY -= 18;
  };

  sectionTitle("Composition");
  cursorY = drawWrappedText(
    page,
    passport.compositionItems
      .map((item) => `${item.percentage}% ${item.material}${item.originCountry ? ` (${item.originCountry})` : ""}`)
      .join(" • "),
    {
      x: 48,
      y: cursorY,
      maxWidth: 746,
      font: sans,
      size: 11,
      lineHeight: 16,
      color: rgb(0.22, 0.22, 0.2),
    },
  ) - 12;

  sectionTitle("Supply Chain");
  cursorY = drawWrappedText(
    page,
    passport.stages
      .slice(0, 3)
      .map((stage) => `${stage.sequence}. ${stage.title} - ${stage.location}`)
      .join("   "),
    {
      x: 48,
      y: cursorY,
      maxWidth: 746,
      font: sans,
      size: 11,
      lineHeight: 16,
      color: rgb(0.22, 0.22, 0.2),
    },
  ) - 12;

  sectionTitle("Care and Circularity");
  cursorY = drawWrappedText(
    page,
    [
      passport.usageInfo?.careSummary,
      `Recyclable share: ${formatPercent(passport.recyclingRecord?.recyclablePct)}`,
      passport.endOfLifeRecord?.summary,
    ]
      .filter(Boolean)
      .join("   "),
    {
      x: 48,
      y: cursorY,
      maxWidth: 746,
      font: sans,
      size: 11,
      lineHeight: 16,
      color: rgb(0.22, 0.22, 0.2),
    },
  ) - 12;

  sectionTitle("Passport URL");
  drawWrappedText(page, passport.passportUrl, {
    x: 48,
    y: cursorY,
    maxWidth: 746,
    font: sans,
    size: 10,
    lineHeight: 14,
    color: rgb(0.22, 0.22, 0.2),
  });

  const bytes = await pdf.save();

  return new Response(Buffer.from(bytes), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${slug}-passport.pdf"`,
    },
  });
}
