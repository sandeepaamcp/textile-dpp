import {
  CompanyRole,
  DocumentType,
  EvaluationType,
  IdentifierType,
  PrismaClient,
  StageType,
  TransportMode,
} from "@prisma/client";

const prisma = new PrismaClient();

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

const imageSets = {
  tshirt: [
    "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1200&q=80",
  ],
  hoodie: [
    "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=1200&q=80",
  ],
  jeans: [
    "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=80",
  ],
  jacket: [
    "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
  ],
  wool: [
    "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80",
  ],
};

async function main() {
  await prisma.passportAccessRecord.deleteMany();
  await prisma.documentAttachment.deleteMany();
  await prisma.recyclingRecord.deleteMany();
  await prisma.endOfLifeRecord.deleteMany();
  await prisma.repairServiceRecord.deleteMany();
  await prisma.careInstruction.deleteMany();
  await prisma.usageInfo.deleteMany();
  await prisma.distributionRecord.deleteMany();
  await prisma.productCertification.deleteMany();
  await prisma.certification.deleteMany();
  await prisma.evaluation.deleteMany();
  await prisma.transportRecord.deleteMany();
  await prisma.supplyChainStage.deleteMany();
  await prisma.productCompositionItem.deleteMany();
  await prisma.productIdentifier.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.company.deleteMany();
  await prisma.brand.deleteMany();

  const [brandA, brandB, brandC] = await Promise.all([
    prisma.brand.create({
      data: {
        name: "Loom & Line",
        slug: "loom-and-line",
        description: "Contemporary essentials brand focused on low-impact everyday textiles.",
        website: "https://example.com/loom-and-line",
        headquartersCountry: "Netherlands",
        sustainabilityFocus: "Fibre traceability, care literacy, and longer garment use.",
      },
    }),
    prisma.brand.create({
      data: {
        name: "North Harbor Atelier",
        slug: "north-harbor-atelier",
        description: "Outerwear and knitwear label exploring premium circular material loops.",
        website: "https://example.com/north-harbor",
        headquartersCountry: "Sweden",
        sustainabilityFocus: "Repair services, recycled fibres, and resilient premium product design.",
      },
    }),
    prisma.brand.create({
      data: {
        name: "Studio Meridian",
        slug: "studio-meridian",
        description: "Urban basics brand building lifecycle data into product storytelling.",
        website: "https://example.com/studio-meridian",
        headquartersCountry: "Germany",
        sustainabilityFocus: "Data-backed design, certification coverage, and recyclable mono-material pathways.",
      },
    }),
  ]);

  const companies = await Promise.all([
    prisma.company.create({ data: { name: "Aegean Organic Cotton Cooperative", slug: "aegean-organic-cotton", role: CompanyRole.SUPPLIER, country: "Turkey", city: "Izmir", description: "Traceable organic cotton farming cooperative." } }),
    prisma.company.create({ data: { name: "Prato Regeneration Mill", slug: "prato-regeneration-mill", role: CompanyRole.MILL, country: "Italy", city: "Prato", description: "Recycled fibre and yarn specialist for textile blends." } }),
    prisma.company.create({ data: { name: "Porto Circular Knits", slug: "porto-circular-knits", role: CompanyRole.MANUFACTURER, country: "Portugal", city: "Porto", description: "Cut-make-trim and knitting partner with repair-ready assembly standards." } }),
    prisma.company.create({ data: { name: "Tallinn Trace Logistics", slug: "tallinn-trace-logistics", role: CompanyRole.LOGISTICS, country: "Estonia", city: "Tallinn", description: "Regional logistics partner with multimodal tracking support." } }),
    prisma.company.create({ data: { name: "Stockholm Care Atelier", slug: "stockholm-care-atelier", role: CompanyRole.REPAIR_PARTNER, country: "Sweden", city: "Stockholm", description: "Premium repair and alteration partner." } }),
    prisma.company.create({ data: { name: "Rijn Circular Recovery", slug: "rijn-circular-recovery", role: CompanyRole.RECYCLER, country: "Netherlands", city: "Rotterdam", description: "Mechanical textile sorting and fibre recovery partner." } }),
  ]);

  const certifications = await Promise.all([
    prisma.certification.create({ data: { name: "GOTS", code: "GOTS", issuer: "Global Organic Textile Standard", description: "Organic fibres and processing criteria." } }),
    prisma.certification.create({ data: { name: "GRS", code: "GRS", issuer: "Textile Exchange", description: "Recycled material chain of custody and processing standard." } }),
    prisma.certification.create({ data: { name: "OEKO-TEX Standard 100", code: "OEKO-TEX", issuer: "OEKO-TEX", description: "Tested for harmful substances." } }),
    prisma.certification.create({ data: { name: "RWS", code: "RWS", issuer: "Textile Exchange", description: "Responsible Wool Standard." } }),
  ]);

  const [cottonSupplier, regenerationMill, manufacturer, logistics, repairPartner, recycler] = companies;
  const [gots, grs, oekoTex, rws] = certifications;

  const products = [
    {
      slug: "essential-organic-tee",
      name: "Essential Organic Tee",
      referenceCode: "LL-TEE-001",
      summary: "Midweight everyday T-shirt in combed organic cotton with a repair-friendly single jersey construction.",
      description: "A versatile staple built for frequent wear, easy care, and straightforward fibre recovery. Sample lifecycle values are illustrative for demo purposes.",
      category: "T-Shirt",
      brandId: brandA.id,
      originCountry: "Turkey",
      manufactureCountry: "Portugal",
      packaging: "Recycled paper band and FSC mailer",
      weightGrams: 180,
      circularityStrategy: "Mono-material cotton pathway with take-back guidance",
      environmentalSummary: "Lower-impact cotton sourcing and reduced trim complexity support easier recovery.",
      socialSummary: "Tiered supplier relationships and annual labor review sample.",
      healthSummary: "Chemical safety aligned to restricted substances sample policy.",
      animalSummary: "No animal-derived materials.",
      sustainabilityScore: 86,
      demoNotice: "Sample/demo data for stakeholder presentation. Not a regulatory declaration.",
      lastVerifiedAt: new Date("2026-02-12"),
      images: imageSets.tshirt,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/essential-organic-tee`, isPrimary: true },
        { type: IdentifierType.SKU, value: "LL-TEE-001", isPrimary: false },
      ],
      composition: [
        { material: "Organic cotton", percentage: 100, originCountry: "Turkey", recycledContentPct: 0, notes: "Long-staple combed cotton yarn." },
      ],
      stages: [
        { stageType: StageType.MATERIAL_SOURCING, title: "Cotton farming and ginning", description: "Certified organic cotton cultivated with drip-irrigation guidance.", actorId: cottonSupplier.id, country: "Turkey", city: "Izmir", sequence: 1, energyNotes: "Farm electricity mix partially solar-backed.", waterNotes: "Irrigation efficiency program active." },
        { stageType: StageType.KNITTING, title: "Fabric knitting", description: "Single jersey knitted close to finishing partner to reduce intermediate transport.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 2, energyNotes: "Mill reports renewable electricity share in demo data.", waterNotes: "Low-water knitting stage." },
        { stageType: StageType.CUT_MAKE_TRIM, title: "Assembly and quality finishing", description: "Pattern cutting and stitching optimized for material yield and durability.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 3, energyNotes: "Production floor LED retrofit complete.", waterNotes: "Minimal water use in assembly." },
      ],
      transport: [
        { mode: TransportMode.ROAD, origin: "Izmir, Turkey", destination: "Porto, Portugal", sequence: 1, distanceKm: 3570, emissionsKgCo2: 182, description: "Yarn and fibre lots consolidated into regional freight." },
        { mode: TransportMode.ROAD, origin: "Porto, Portugal", destination: "Amsterdam, Netherlands", sequence: 2, distanceKm: 2210, emissionsKgCo2: 96, description: "Finished goods distribution to EU fulfillment hub." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 88, metricLabel: "Water intensity", metricValue: "Low for category", summary: "Organic fibre input and simple trim profile reduce environmental complexity." },
        { type: EvaluationType.SOCIAL, score: 80, metricLabel: "Supplier engagement", metricValue: "Annual review cycle", summary: "Longer-term supplier relationships and documented labor checks are modeled." },
        { type: EvaluationType.HEALTH, score: 89, metricLabel: "Chemical compliance", metricValue: "RSL aligned", summary: "Restricted substances testing sample shows strong pass coverage." },
        { type: EvaluationType.CIRCULARITY, score: 84, metricLabel: "Fibre recovery", metricValue: "High potential", summary: "Mono-material construction supports easier fibre sorting and recycling." },
      ],
      certifications: [gots.id, oekoTex.id],
      distribution: [{ channel: "Direct-to-consumer", market: "EU online", note: "Shipped from Amsterdam fulfillment node.", packagingType: "Recycled kraft mailer" }],
      usageInfo: { intendedUse: "Daily casual wear across multi-season wardrobes.", wearLifeExpectation: "80+ wears with standard care", careSummary: "Wash cool, line dry where possible, and repair seams early to extend use." },
      care: [
        { label: "Wash", instruction: "Machine wash at 30°C with similar colors.", sortOrder: 1 },
        { label: "Dry", instruction: "Line dry preferred to reduce energy use and shrink risk.", sortOrder: 2 },
        { label: "Repair", instruction: "Reinforce neckline and shoulder seam at first signs of strain.", sortOrder: 3 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Seam repair", summary: "Neckline restitch and minor seam reinforcement available via regional partner.", availability: "EU service mail-in" }],
      recycling: { recycledContentPct: 0, recyclablePct: 92, primaryRoute: "Mechanical cotton recycling where accepted.", sortingGuidance: "Remove care label if required by recycler and keep garment dry for collection." },
      endOfLife: { summary: "Prioritize reuse, resale, or donation before fibre recovery.", takeBackProgram: "Brand pilot take-back at selected EU hubs.", materialSeparation: "Mono-material body simplifies sorting." },
    },
    {
      slug: "reloop-hoodie",
      name: "Reloop Hoodie",
      referenceCode: "SM-HDY-207",
      summary: "Relaxed hoodie built from recycled and organic cotton fleece for lower-impact comfort.",
      description: "A soft brushed fleece hoodie with simplified trims, take-back messaging, and a serviceable drawcord construction.",
      category: "Hoodie",
      brandId: brandC.id,
      originCountry: "Italy",
      manufactureCountry: "Portugal",
      packaging: "Recycled polybag and FSC carton",
      weightGrams: 620,
      circularityStrategy: "Recycled-content fleece with repair-first care pathway",
      environmentalSummary: "High recycled fibre share and durable brushed fleece construction.",
      socialSummary: "Supplier transparency and worker engagement sample data included.",
      healthSummary: "Dyestuff screening and substance testing modeled.",
      animalSummary: "No animal-derived materials.",
      sustainabilityScore: 82,
      demoNotice: "Illustrative metrics for demo storytelling.",
      lastVerifiedAt: new Date("2026-01-20"),
      images: imageSets.hoodie,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/reloop-hoodie`, isPrimary: true },
        { type: IdentifierType.UUID, value: "b1f2f936-ff9c-4cc0-9fb0-3124a1660197", isPrimary: false },
      ],
      composition: [
        { material: "Recycled cotton", percentage: 65, originCountry: "Italy", recycledContentPct: 65, notes: "Post-industrial cotton cutting waste." },
        { material: "Organic cotton", percentage: 35, originCountry: "Turkey", recycledContentPct: 0, notes: "Blended for strength and comfort." },
      ],
      stages: [
        { stageType: StageType.MATERIAL_SOURCING, title: "Fibre regeneration and yarn blending", description: "Recovered cotton fibre blended with organic cotton for performance stability.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 1, energyNotes: "Mill heat recovery modeled in sample.", waterNotes: "Mechanical recycling reduces wet processing demand." },
        { stageType: StageType.KNITTING, title: "Fleece knitting and brushing", description: "Heavyweight fleece knitted and brushed for thermal comfort.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 2, energyNotes: "Electric knitting fleet with sample renewable share.", waterNotes: "Brush finishing water demand controlled." },
        { stageType: StageType.CUT_MAKE_TRIM, title: "Garment assembly", description: "Panel construction with double-needle reinforcement at key stress points.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 3, energyNotes: "Operator training and defect reduction sample program.", waterNotes: "Assembly water use negligible." },
      ],
      transport: [
        { mode: TransportMode.ROAD, origin: "Prato, Italy", destination: "Porto, Portugal", sequence: 1, distanceKm: 1900, emissionsKgCo2: 101, description: "Bulk yarn pallets moved by consolidated road freight." },
        { mode: TransportMode.RAIL, origin: "Porto, Portugal", destination: "Berlin, Germany", sequence: 2, distanceKm: 2750, emissionsKgCo2: 72, description: "Finished product dispatched through combined rail-road route." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 81, metricLabel: "Recycled fibre share", metricValue: "65%", summary: "Recycled cotton content lowers virgin fibre demand in the sample model." },
        { type: EvaluationType.SOCIAL, score: 78, metricLabel: "Supplier continuity", metricValue: "3 core partners", summary: "Longer-term partner network modeled with annual review checkpoints." },
        { type: EvaluationType.HEALTH, score: 86, metricLabel: "Substance screening", metricValue: "Pass", summary: "Sample test results reflect restricted substances conformance." },
        { type: EvaluationType.CIRCULARITY, score: 83, metricLabel: "Repairability", metricValue: "High", summary: "Serviceable seams and simple trims support repair-first use." },
      ],
      certifications: [grs.id, oekoTex.id],
      distribution: [{ channel: "Wholesale + DTC", market: "EU retail", note: "Merchandised in flagship stores and online." }],
      usageInfo: { intendedUse: "Cool-weather layering and everyday city wear.", wearLifeExpectation: "100+ wears", careSummary: "Wash inside out at low temperature and avoid tumble drying when possible." },
      care: [
        { label: "Wash", instruction: "Wash at 30°C on a gentle cycle.", sortOrder: 1 },
        { label: "Dry", instruction: "Reshape while damp and flat dry to preserve fleece loft.", sortOrder: 2 },
        { label: "Modify", instruction: "Drawcord and cuff replacement available through repair partner.", sortOrder: 3 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Cuff and drawcord replacement", summary: "Mail-in replacement for worn rib cuffs or missing drawcords.", availability: "Nordics and EU core markets" }],
      recycling: { recycledContentPct: 65, recyclablePct: 78, primaryRoute: "Mechanical recycling after trim separation.", sortingGuidance: "Remove metal eyelets and separate drawcord before recycling where possible." },
      endOfLife: { summary: "Repair and resale are preferred before fibre recovery.", takeBackProgram: "Retail drop-off planned for future release.", materialSeparation: "Separate trim hardware for optimal recovery." },
    },
    {
      slug: "harbor-denim-straight",
      name: "Harbor Denim Straight",
      referenceCode: "NH-JNS-118",
      summary: "Straight-fit jeans combining recycled cotton and organic cotton with durable construction.",
      description: "Designed as a long-life denim staple with visible repair support and recycling instructions for blended denim systems.",
      category: "Jeans",
      brandId: brandB.id,
      originCountry: "Italy",
      manufactureCountry: "Portugal",
      packaging: "FSC swing tag and reusable shipment bag",
      weightGrams: 740,
      circularityStrategy: "Repair-first denim with recycled cotton content and take-back notes",
      environmentalSummary: "Recycled fibre use and lower-impact wash sample.",
      socialSummary: "Supplier mapping included for major cut-make-trim stages.",
      healthSummary: "Sample restricted substances and finishing oversight.",
      animalSummary: "Contains no animal fibres.",
      sustainabilityScore: 79,
      demoNotice: "Demo denim passport values are illustrative.",
      lastVerifiedAt: new Date("2026-02-04"),
      images: imageSets.jeans,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/harbor-denim-straight`, isPrimary: true },
        { type: IdentifierType.SKU, value: "NH-JNS-118", isPrimary: false },
      ],
      composition: [
        { material: "Organic cotton", percentage: 72, originCountry: "Turkey", recycledContentPct: 0, notes: "Warp yarn." },
        { material: "Recycled cotton", percentage: 26, originCountry: "Italy", recycledContentPct: 26, notes: "Weft yarn from recovered pre-consumer scraps." },
        { material: "Elastane", percentage: 2, originCountry: "Germany", recycledContentPct: 0, notes: "Comfort stretch; impacts recycling purity." },
      ],
      stages: [
        { stageType: StageType.WEAVING, title: "Denim weaving", description: "Warp and weft woven into midweight denim fabric.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 1, energyNotes: "Weaving electricity sample tracked.", waterNotes: "Water mainly linked to finishing stage." },
        { stageType: StageType.DYEING, title: "Indigo dye and low-impact finishing", description: "Sample dye process uses reduced chemistry and controlled wash stage.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 2, energyNotes: "Steam demand sample available.", waterNotes: "Water reuse process modeled." },
        { stageType: StageType.CUT_MAKE_TRIM, title: "Jeans assembly", description: "Rivets minimized and stitch lines reinforced for repair longevity.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 3, energyNotes: "Sample defect reduction lowers waste.", waterNotes: "Assembly water use limited." },
      ],
      transport: [
        { mode: TransportMode.ROAD, origin: "Prato, Italy", destination: "Porto, Portugal", sequence: 1, distanceKm: 1900, emissionsKgCo2: 113, description: "Fabric rolls transported by road." },
        { mode: TransportMode.SEA, origin: "Porto, Portugal", destination: "Rotterdam, Netherlands", sequence: 2, distanceKm: 1650, emissionsKgCo2: 48, description: "Finished goods moved through short-sea route for distribution." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 75, metricLabel: "Water use", metricValue: "Moderate", summary: "Denim processing remains impactful despite lower-impact wash improvements." },
        { type: EvaluationType.SOCIAL, score: 79, metricLabel: "Tier visibility", metricValue: "Tier 1-2", summary: "Core production and material partners are captured in the sample dataset." },
        { type: EvaluationType.HEALTH, score: 82, metricLabel: "Finishing controls", metricValue: "Pass", summary: "Chemical screening sample indicates safe finishing parameters." },
        { type: EvaluationType.CIRCULARITY, score: 69, metricLabel: "Blend complexity", metricValue: "Medium", summary: "Stretch fibre and rivets reduce full recyclability, but repair potential is strong." },
      ],
      certifications: [grs.id, oekoTex.id],
      distribution: [{ channel: "Retail partners", market: "EU + UK", note: "Distributed through premium stockists and online." }],
      usageInfo: { intendedUse: "Daily denim wear with all-season styling.", wearLifeExpectation: "150+ wears", careSummary: "Wash sparingly, air between uses, and repair abrasion at knees or hems early." },
      care: [
        { label: "Wash", instruction: "Wash infrequently at 30°C inside out.", sortOrder: 1 },
        { label: "Dry", instruction: "Avoid tumble drying to preserve shape and reduce energy.", sortOrder: 2 },
        { label: "Repair", instruction: "Patch knee abrasion and reinforce hems for longer use.", sortOrder: 3 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Denim darning", summary: "Visible mending and hem reinforcement service.", availability: "EU urban markets" }],
      recycling: { recycledContentPct: 26, recyclablePct: 61, primaryRoute: "Specialized denim fibre recovery where elastane blends are accepted.", sortingGuidance: "Remove metal trims where feasible; blended fibre route required." },
      endOfLife: { summary: "Resale and repair strongly preferred; textile recycling is secondary.", takeBackProgram: "In-store denim take-back campaign.", materialSeparation: "Metal trims and blended fibres complicate sorting." },
    },
    {
      slug: "field-shell-jacket",
      name: "Field Shell Jacket",
      referenceCode: "NH-JKT-302",
      summary: "Lightweight urban shell jacket with recycled nylon face fabric and repair-service support.",
      description: "A weather-ready layer designed with spare-part repairability in mind and a visible transport and packaging profile for demo use.",
      category: "Jacket",
      brandId: brandB.id,
      originCountry: "Italy",
      manufactureCountry: "Portugal",
      packaging: "Minimal recycled poly mailer",
      weightGrams: 420,
      circularityStrategy: "Long-life repairable shell with mono-material aspirations",
      environmentalSummary: "Recycled synthetic input reduces virgin demand but lamination limits recycling today.",
      socialSummary: "Sample supplier engagement and logistics transparency included.",
      healthSummary: "Restricted chemical management modeled for coatings.",
      animalSummary: "No animal-derived materials.",
      sustainabilityScore: 74,
      demoNotice: "Illustrative shellwear data only.",
      lastVerifiedAt: new Date("2026-02-26"),
      images: imageSets.jacket,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/field-shell-jacket`, isPrimary: true },
        { type: IdentifierType.BATCH, value: "FSJ-2026-B02", isPrimary: false },
      ],
      composition: [
        { material: "Recycled nylon", percentage: 92, originCountry: "Italy", recycledContentPct: 92, notes: "Face fabric." },
        { material: "Elastane", percentage: 8, originCountry: "Germany", recycledContentPct: 0, notes: "Stretch backer." },
      ],
      stages: [
        { stageType: StageType.MATERIAL_SOURCING, title: "Recycled nylon preparation", description: "Recovered nylon chips converted into yarn for shell fabric.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 1, energyNotes: "Sample energy monitoring enabled.", waterNotes: "No significant wet processing at this stage." },
        { stageType: StageType.FINISHING, title: "Lamination and weather finish", description: "Fabric laminated for weather resistance; chemistry managed under sample restricted list.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 2, energyNotes: "Thermal curing tracked in demo data.", waterNotes: "Water use limited relative to dyed fabrics." },
        { stageType: StageType.ASSEMBLY, title: "Technical garment assembly", description: "Zips, seam tape, and modular components assembled for serviceability.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 3, energyNotes: "Operator training sample includes defect reduction.", waterNotes: "Assembly water use negligible." },
      ],
      transport: [
        { mode: TransportMode.ROAD, origin: "Prato, Italy", destination: "Porto, Portugal", sequence: 1, distanceKm: 1900, emissionsKgCo2: 109, description: "Fabric and trims delivered on consolidated route." },
        { mode: TransportMode.ROAD, origin: "Porto, Portugal", destination: "Stockholm, Sweden", sequence: 2, distanceKm: 3270, emissionsKgCo2: 140, description: "Distribution to Nordic hub." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 72, metricLabel: "Virgin synthetic reduction", metricValue: "High", summary: "Recycled nylon improves input profile, but composite construction constrains end-of-life routes." },
        { type: EvaluationType.SOCIAL, score: 77, metricLabel: "Assembly oversight", metricValue: "Active", summary: "Core stage mapping and sample review cadence are documented." },
        { type: EvaluationType.HEALTH, score: 79, metricLabel: "Coating compliance", metricValue: "Managed", summary: "Sample chemistry governance supports safer finishing decisions." },
        { type: EvaluationType.CIRCULARITY, score: 64, metricLabel: "Repair pathway", metricValue: "Strong", summary: "Repairability is high even though full recyclability is limited." },
      ],
      certifications: [grs.id, oekoTex.id],
      distribution: [{ channel: "Premium outdoor retail", market: "Nordics + EU online", note: "Nordic regional hub used for fulfillment." }],
      usageInfo: { intendedUse: "Urban commuting and light weather protection.", wearLifeExpectation: "5+ years under standard use", careSummary: "Spot clean first, wash infrequently, and reproof after repeated laundering." },
      care: [
        { label: "Wash", instruction: "Machine wash at 30°C without fabric softener.", sortOrder: 1 },
        { label: "Dry", instruction: "Low tumble optional to reactivate finish, if care label permits.", sortOrder: 2 },
        { label: "Repair", instruction: "Zip and seam tape repairs should be handled by specialist service.", sortOrder: 3 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Technical repair", summary: "Zip swap, seam tape patching, and cuff replacement.", availability: "Nordic region and mail-in" }],
      recycling: { recycledContentPct: 92, recyclablePct: 38, primaryRoute: "Specialized synthetic textile recovery pilot.", sortingGuidance: "Composite construction requires specialist recycler acceptance." },
      endOfLife: { summary: "Repair and resale are preferred pathways due to complex material system.", takeBackProgram: "Brand mail-in pilot for technical outerwear.", materialSeparation: "Remove zipper and toggles where feasible." },
    },
    {
      slug: "trace-merino-knit",
      name: "Trace Merino Knit",
      referenceCode: "NH-KNT-512",
      summary: "Premium crewneck knit in certified wool with long-life care and specialist repair guidance.",
      description: "A premium knitwear example showing how higher-value garments can pair transparent sourcing with care and repair services.",
      category: "Knitwear",
      brandId: brandB.id,
      originCountry: "New Zealand",
      manufactureCountry: "Portugal",
      packaging: "Reusable cloth bag and FSC information card",
      weightGrams: 410,
      circularityStrategy: "Premium longevity supported by repair and resale",
      environmentalSummary: "Long-life use model and repair support offset higher-impact natural fibre complexity in the sample story.",
      socialSummary: "Certified wool sourcing and supplier transparency modeled.",
      healthSummary: "Low-residue dye chemistry and skin-contact comfort sample.",
      animalSummary: "Responsible Wool Standard certified supply sample.",
      sustainabilityScore: 84,
      demoNotice: "Illustrative premium wool passport.",
      lastVerifiedAt: new Date("2026-03-01"),
      images: imageSets.wool,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/trace-merino-knit`, isPrimary: true },
        { type: IdentifierType.UUID, value: "c3fa00bc-e1e0-49dc-8046-27b67b2c3e2f", isPrimary: false },
      ],
      composition: [
        { material: "Responsible wool", percentage: 100, originCountry: "New Zealand", recycledContentPct: 0, notes: "Fine merino wool from certified farms." },
      ],
      stages: [
        { stageType: StageType.MATERIAL_SOURCING, title: "Merino wool sourcing", description: "Certified farms provide traceable wool clips under animal welfare requirements.", country: "New Zealand", city: "Canterbury", sequence: 1, certificationNotes: "RWS sample chain-of-custody." },
        { stageType: StageType.SPINNING, title: "Yarn spinning", description: "Merino fibre spun into fine gauge yarn.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 2, energyNotes: "Fine-gauge spinning sample monitored.", waterNotes: "Limited water use during spinning." },
        { stageType: StageType.KNITTING, title: "Knitwear linking and finishing", description: "Fully fashioned knit assembly reduces cutting waste.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 3, energyNotes: "Sample renewable electricity allocation.", waterNotes: "Gentle finishing process modeled." },
      ],
      transport: [
        { mode: TransportMode.SEA, origin: "Canterbury, New Zealand", destination: "Livorno, Italy", sequence: 1, distanceKm: 18500, emissionsKgCo2: 205, description: "Raw fibre shipped by sea for spinning." },
        { mode: TransportMode.ROAD, origin: "Prato, Italy", destination: "Porto, Portugal", sequence: 2, distanceKm: 1900, emissionsKgCo2: 84, description: "Spun yarn moved to knitwear assembly partner." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 79, metricLabel: "Longevity value", metricValue: "High", summary: "Extended use and repairability are central to the sample sustainability case." },
        { type: EvaluationType.SOCIAL, score: 82, metricLabel: "Certified sourcing", metricValue: "RWS chain", summary: "Animal welfare and sourcing transparency are modeled through certification." },
        { type: EvaluationType.ANIMAL, score: 88, metricLabel: "Welfare assurance", metricValue: "RWS", summary: "Animal impact narrative is supported by certified sourcing in the sample data." },
        { type: EvaluationType.CIRCULARITY, score: 77, metricLabel: "Repair potential", metricValue: "High", summary: "Premium knitwear is positioned for mending and resale before fibre recovery." },
      ],
      certifications: [rws.id, oekoTex.id],
      distribution: [{ channel: "Flagship retail", market: "EU premium retail", note: "Seasonless core product in selected flagship stores." }],
      usageInfo: { intendedUse: "Premium layering piece for regular seasonal wear.", wearLifeExpectation: "6+ years with proper care", careSummary: "Hand wash or specialist wool cycle, dry flat, and store folded." },
      care: [
        { label: "Wash", instruction: "Hand wash cold or use a certified wool cycle.", sortOrder: 1 },
        { label: "Dry", instruction: "Lay flat to dry and avoid hanging.", sortOrder: 2 },
        { label: "Repair", instruction: "Mend moth holes or seam separation promptly to prevent spread.", sortOrder: 3 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Knitwear mending", summary: "Invisible mending and cuff restoration for premium wool garments.", availability: "EU by appointment and mail-in" }],
      recycling: { recycledContentPct: 0, recyclablePct: 82, primaryRoute: "Wool fibre recovery or downcycling where accepted.", sortingGuidance: "Keep clean and dry; avoid mixing with synthetic garment bags." },
      endOfLife: { summary: "Premium resale and repair are the first pathways, followed by specialist wool recovery.", takeBackProgram: "Seasonal premium take-back pilot.", materialSeparation: "Mono-material wool supports clearer sorting." },
    },
    {
      slug: "city-loop-tee",
      name: "City Loop Tee",
      referenceCode: "SM-TEE-112",
      summary: "Soft jersey T-shirt with a balanced mix of recycled cotton and organic cotton.",
      description: "An urban basic demonstrating how accessible essentials can still carry meaningful lifecycle data and care guidance.",
      category: "T-Shirt",
      brandId: brandC.id,
      originCountry: "Italy",
      manufactureCountry: "Portugal",
      packaging: "FSC sleeve band",
      weightGrams: 190,
      circularityStrategy: "Recycled-content essential with simple trim profile",
      environmentalSummary: "Mixed fibre origin with strong recovery intent.",
      socialSummary: "Tier 1 and tier 2 supplier mapping sample.",
      healthSummary: "Sample skin-contact and chemistry controls.",
      animalSummary: "No animal-derived materials.",
      sustainabilityScore: 80,
      demoNotice: "Demo metrics only.",
      lastVerifiedAt: new Date("2026-01-29"),
      images: imageSets.tshirt,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/city-loop-tee`, isPrimary: true },
        { type: IdentifierType.SKU, value: "SM-TEE-112", isPrimary: false },
      ],
      composition: [
        { material: "Recycled cotton", percentage: 50, originCountry: "Italy", recycledContentPct: 50, notes: "Recovered spinning waste." },
        { material: "Organic cotton", percentage: 50, originCountry: "Turkey", recycledContentPct: 0, notes: "Blended for consistent hand feel." },
      ],
      stages: [
        { stageType: StageType.MATERIAL_SOURCING, title: "Recycled and organic fibre preparation", description: "Recovered and virgin fibre blended before yarn formation.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 1 },
        { stageType: StageType.KNITTING, title: "Jersey knitting", description: "Lightweight jersey knitted for everyday comfort.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 2 },
        { stageType: StageType.CUT_MAKE_TRIM, title: "T-shirt assembly", description: "Straightforward construction with low trim complexity.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 3 },
      ],
      transport: [
        { mode: TransportMode.ROAD, origin: "Prato, Italy", destination: "Porto, Portugal", sequence: 1, distanceKm: 1900, emissionsKgCo2: 96, description: "Bulk jersey transport." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 82, metricLabel: "Recycled content", metricValue: "50%", summary: "Balanced recycled content improves fibre efficiency in the sample model." },
        { type: EvaluationType.SOCIAL, score: 76, metricLabel: "Supplier mapping", metricValue: "Tier 1-2", summary: "Key production partners are mapped in the demo dataset." },
        { type: EvaluationType.HEALTH, score: 84, metricLabel: "Skin-contact comfort", metricValue: "High", summary: "Illustrative chemistry controls are suited for close-to-skin use." },
        { type: EvaluationType.CIRCULARITY, score: 81, metricLabel: "Simple trim profile", metricValue: "Strong", summary: "Simple construction supports repair and future recovery routes." },
      ],
      certifications: [grs.id, oekoTex.id],
      distribution: [{ channel: "Online first", market: "EU", note: "Primary DTC basic with reorder planning." }],
      usageInfo: { intendedUse: "Daily basics wardrobe rotation.", wearLifeExpectation: "70+ wears", careSummary: "Wash cool, avoid over-drying, and rotate use across wardrobe." },
      care: [
        { label: "Wash", instruction: "Machine wash at 30°C.", sortOrder: 1 },
        { label: "Dry", instruction: "Line dry preferred.", sortOrder: 2 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Basic seam repair", summary: "Simple seam reinforcement if shoulder or hem threads loosen.", availability: "EU" }],
      recycling: { recycledContentPct: 50, recyclablePct: 88, primaryRoute: "Mechanical cotton recovery where accepted.", sortingGuidance: "Keep dry and separate from mixed-fibre waste streams." },
      endOfLife: { summary: "Reuse and donation preferred ahead of recycling.", takeBackProgram: "Brand mail-back trial.", materialSeparation: "Low-complexity construction aids sorting." },
    },
    {
      slug: "repair-ready-overshirt",
      name: "Repair Ready Overshirt",
      referenceCode: "LL-OVR-221",
      summary: "Structured overshirt in recycled cotton twill with modular button replacement support.",
      description: "A mid-layer designed around care literacy and visible repair prompts in the public passport.",
      category: "Overshirt",
      brandId: brandA.id,
      originCountry: "Italy",
      manufactureCountry: "Portugal",
      packaging: "Recycled cardboard wrap",
      weightGrams: 510,
      circularityStrategy: "Repair-led service model with spare parts support",
      environmentalSummary: "Durability and repair extend use in the sample model.",
      socialSummary: "Core supplier continuity emphasized.",
      healthSummary: "Sample restricted substances coverage.",
      animalSummary: "No animal-derived materials.",
      sustainabilityScore: 81,
      demoNotice: "Illustrative product passport.",
      lastVerifiedAt: new Date("2026-02-18"),
      images: imageSets.jacket,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/repair-ready-overshirt`, isPrimary: true },
        { type: IdentifierType.SKU, value: "LL-OVR-221", isPrimary: false },
      ],
      composition: [
        { material: "Recycled cotton", percentage: 80, originCountry: "Italy", recycledContentPct: 80, notes: "Recovered cotton twill base." },
        { material: "Organic cotton", percentage: 20, originCountry: "Turkey", recycledContentPct: 0, notes: "Stability and handle." },
      ],
      stages: [
        { stageType: StageType.WEAVING, title: "Twill weaving", description: "Dense twill woven for overshirt durability.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 1 },
        { stageType: StageType.CUT_MAKE_TRIM, title: "Overshirt assembly", description: "Removable buttons and reinforced cuff seams support serviceability.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 2 },
      ],
      transport: [
        { mode: TransportMode.ROAD, origin: "Prato, Italy", destination: "Porto, Portugal", sequence: 1, distanceKm: 1900, emissionsKgCo2: 104, description: "Fabric transport." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 83, metricLabel: "Durability", metricValue: "High", summary: "Twill construction and repair support improve long-use potential." },
        { type: EvaluationType.SOCIAL, score: 79, metricLabel: "Core partner network", metricValue: "Stable", summary: "Sample supply relationships are steady and documented." },
        { type: EvaluationType.HEALTH, score: 85, metricLabel: "Chemistry controls", metricValue: "Pass", summary: "Sample dye and finish controls align to product safety goals." },
        { type: EvaluationType.CIRCULARITY, score: 85, metricLabel: "Repair support", metricValue: "Strong", summary: "Modular closures and clear care guidance favor extended use." },
      ],
      certifications: [grs.id, oekoTex.id],
      distribution: [{ channel: "Brand retail", market: "EU", note: "Core wardrobe layering piece." }],
      usageInfo: { intendedUse: "Layering piece for transitional weather.", wearLifeExpectation: "120+ wears", careSummary: "Brush clean between wears and repair button loss promptly." },
      care: [
        { label: "Wash", instruction: "Wash on gentle 30°C cycle.", sortOrder: 1 },
        { label: "Dry", instruction: "Air dry and steam lightly to refresh.", sortOrder: 2 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Button and cuff repair", summary: "Spare parts and stitching repair available through service partner.", availability: "EU" }],
      recycling: { recycledContentPct: 80, recyclablePct: 85, primaryRoute: "Mechanical cotton recovery after hardware removal.", sortingGuidance: "Remove buttons for best fibre recovery." },
      endOfLife: { summary: "Repair, resale, and donation first.", takeBackProgram: "Seasonal take-back credit.", materialSeparation: "Simple hardware removal improves sorting." },
    },
    {
      slug: "mono-fiber-training-top",
      name: "Mono-Fiber Training Top",
      referenceCode: "SM-SPR-404",
      summary: "Light performance top exploring a mono-polyester recycling-friendly concept.",
      description: "A sportswear-oriented example showing how future DPP models can handle performance apparel with recycling-oriented design choices.",
      category: "Activewear",
      brandId: brandC.id,
      originCountry: "Italy",
      manufactureCountry: "Portugal",
      packaging: "Minimal mailer",
      weightGrams: 145,
      circularityStrategy: "Mono-material polyester concept for easier recycling",
      environmentalSummary: "Recycled polyester input and mono-material design intent in the sample model.",
      socialSummary: "Mapped assembly partner and logistics route.",
      healthSummary: "Skin-contact chemical testing sample.",
      animalSummary: "No animal-derived materials.",
      sustainabilityScore: 77,
      demoNotice: "Conceptual sample for future extension.",
      lastVerifiedAt: new Date("2026-02-10"),
      images: imageSets.tshirt,
      identifiers: [
        { type: IdentifierType.QR_URL, value: `${appUrl}/passport/mono-fiber-training-top`, isPrimary: true },
        { type: IdentifierType.INTERNAL_REF, value: "SPR-404", isPrimary: false },
      ],
      composition: [
        { material: "Recycled polyester", percentage: 100, originCountry: "Italy", recycledContentPct: 100, notes: "Mono-material concept jersey." },
      ],
      stages: [
        { stageType: StageType.MATERIAL_SOURCING, title: "Recycled polymer yarn", description: "Recovered polymer feedstock spun into filament yarn.", actorId: regenerationMill.id, country: "Italy", city: "Prato", sequence: 1 },
        { stageType: StageType.KNITTING, title: "Performance jersey knitting", description: "Lightweight knit optimized for breathability.", actorId: manufacturer.id, country: "Portugal", city: "Porto", sequence: 2 },
      ],
      transport: [
        { mode: TransportMode.ROAD, origin: "Prato, Italy", destination: "Porto, Portugal", sequence: 1, distanceKm: 1900, emissionsKgCo2: 87, description: "Yarn to garment partner." },
      ],
      evaluations: [
        { type: EvaluationType.ENVIRONMENTAL, score: 76, metricLabel: "Recycled content", metricValue: "100%", summary: "High recycled input improves feedstock efficiency in the concept model." },
        { type: EvaluationType.SOCIAL, score: 74, metricLabel: "Partner coverage", metricValue: "Core", summary: "Major production partners are represented in the sample passport." },
        { type: EvaluationType.HEALTH, score: 83, metricLabel: "Skin-contact testing", metricValue: "Pass", summary: "Sample chemical screening indicates acceptable contact profile." },
        { type: EvaluationType.CIRCULARITY, score: 87, metricLabel: "Mono-material intent", metricValue: "High", summary: "Mono-material design improves potential recycling compatibility." },
      ],
      certifications: [grs.id, oekoTex.id],
      distribution: [{ channel: "E-commerce", market: "EU sportswear", note: "Concept drop for digital storytelling demo." }],
      usageInfo: { intendedUse: "Low- to mid-intensity training and daily movement.", wearLifeExpectation: "60+ washes", careSummary: "Wash cool, avoid softeners, and line dry." },
      care: [
        { label: "Wash", instruction: "Machine wash at 30°C without softener.", sortOrder: 1 },
        { label: "Dry", instruction: "Line dry only.", sortOrder: 2 },
      ],
      repair: [{ partnerId: repairPartner.id, serviceType: "Minor seam repair", summary: "Small seam repairs available for shoulder or side seams.", availability: "EU" }],
      recycling: { recycledContentPct: 100, recyclablePct: 90, primaryRoute: "Polyester textile-to-textile recycling where available.", sortingGuidance: "Keep mono-material and remove external accessories if added later." },
      endOfLife: { summary: "Mono-material route designed to support cleaner recycling.", takeBackProgram: "Future pilot return route.", materialSeparation: "Minimal trims." },
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: {
        slug: product.slug,
        name: product.name,
        referenceCode: product.referenceCode,
        summary: product.summary,
        description: product.description,
        category: product.category,
        brand: { connect: { id: product.brandId } },
        originCountry: product.originCountry,
        manufactureCountry: product.manufactureCountry,
        packaging: product.packaging,
        weightGrams: product.weightGrams,
        circularityStrategy: product.circularityStrategy,
        environmentalSummary: product.environmentalSummary,
        socialSummary: product.socialSummary,
        healthSummary: product.healthSummary,
        animalSummary: product.animalSummary,
        sustainabilityScore: product.sustainabilityScore,
        demoNotice: product.demoNotice,
        qrPayload: `${appUrl}/passport/${product.slug}`,
        qrUrl: `${appUrl}/passport/${product.slug}`,
        lastVerifiedAt: product.lastVerifiedAt,
        images: {
          create: product.images.map((url, index) => ({
            url,
            altText: `${product.name} image ${index + 1}`,
            position: index,
            isPrimary: index === 0,
          })),
        },
        identifiers: {
          create: product.identifiers,
        },
        compositionItems: {
          create: product.composition,
        },
        supplyChainStages: {
          create: product.stages,
        },
        transportRecords: {
          create: product.transport,
        },
        evaluations: {
          create: product.evaluations,
        },
        productCertifications: {
          create: product.certifications.map((certificationId) => ({
            certification: {
              connect: {
                id: certificationId,
              },
            },
            scope: "Public demo passport",
          })),
        },
        distributionRecords: {
          create: product.distribution,
        },
        usageInfo: {
          create: product.usageInfo,
        },
        careInstructions: {
          create: product.care,
        },
        repairServiceRecords: {
          create: product.repair,
        },
        recyclingRecord: {
          create: product.recycling,
        },
        endOfLifeRecord: {
          create: product.endOfLife,
        },
        documentAttachments: {
          create: [
            {
              title: `${product.name} care guide`,
              type: DocumentType.CARE_GUIDE,
              url: `${appUrl}/passport/${product.slug}`,
              summary: "Public passport care and handling summary.",
            },
            {
              title: `${product.name} sustainability note`,
              type: DocumentType.REPORT,
              url: `${appUrl}/passport/${product.slug}`,
              summary: "Illustrative lifecycle note for stakeholder demo.",
            },
          ],
        },
        passportAccessRecords: {
          create: [
            {
              stakeholderType: "consumer",
              accessLevel: "public",
              note: "Public passport view",
            },
            {
              stakeholderType: "brand",
              accessLevel: "extended",
              note: "Placeholder for future extended access",
            },
          ],
        },
      },
    });
  }

  await prisma.company.update({
    where: { id: logistics.id },
    data: {
      description: "Regional logistics partner with multimodal tracking support and emissions estimation.",
    },
  });

  await prisma.company.update({
    where: { id: recycler.id },
    data: {
      description: "Mechanical textile sorting and fibre recovery partner for future take-back routes.",
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
