# Textile Digital Product Passport Demo

A production-structured full-stack demo for a textile/fashion Digital Product Passport (DPP) platform. The app focuses on a polished public-facing passport experience while keeping the backend normalized and extensible for future admin, business, supplier, and regulator workflows.

## Stack

- Next.js 16 + TypeScript
- Tailwind CSS v4
- PostgreSQL
- Prisma ORM
- Zod
- React Hook Form
- QR code generation with `qrcode`
- Vitest baseline tests
- Docker Compose for app + database

## Implemented pages

- `/`
- `/products`
- `/passport/[slug]`
- `/about`
- `/admin`

## Folder structure

```text
prisma/
  schema.prisma
  seed.ts
  migrations/
src/
  app/
    api/
    about/
    admin/
    passport/[slug]/
    products/
  components/
    layout/
    ui/
  features/
    admin/
    passport/
    products/
  lib/
  server/
    auth/
    queries/
    repositories/
    serializers/
    services/
  types/
tests/
Dockerfile
docker-compose.yml
```

## Domain model overview

The Prisma schema is centered on `Product` and `Brand`, with lifecycle-oriented entities around it:

- `ProductImage`
- `ProductIdentifier`
- `ProductCompositionItem`
- `Company`
- `SupplyChainStage`
- `TransportRecord`
- `Evaluation`
- `Certification`
- `ProductCertification`
- `DistributionRecord`
- `UsageInfo`
- `CareInstruction`
- `RepairServiceRecord`
- `EndOfLifeRecord`
- `RecyclingRecord`
- `DocumentAttachment`
- `PassportAccessRecord`

The schema also includes enums for visibility, transport mode, evaluation type, company role, stage type, document type, and identifier type. This makes the demo ready for selective access and future stakeholder-specific views without flattening everything into a single product table.

## Public passport coverage

Each passport is designed to support:

- Product identity and QR-linked reference
- Product imagery
- Composition and material percentages
- Supply chain and production stages
- Transport records
- Sustainability and trust-style evaluation blocks
- Distribution notes
- Usage and care guidance
- Repair and cleaning support
- Recycling route and end-of-life guidance
- Supporting documents and metadata

## Seed data

The seed script creates:

- 3 brands
- 6 companies/actors
- 4 certifications
- 8 textile products

Product examples include:

- Organic cotton T-shirt
- Recycled-content hoodie
- Straight-leg denim
- Technical shell jacket
- Premium merino knit
- Recycled-content city tee
- Repair-ready overshirt
- Mono-fiber training top

All values are sample/demo values intended to make stakeholder demos feel complete.

## Environment

Copy `.env.example` to `.env` and adjust as needed.

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/textile_dpp?schema=public"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
ADMIN_PREVIEW_KEY="demo-admin-key"
```

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Start PostgreSQL, either locally or with Docker:

```bash
docker compose up -d db
```

3. Generate Prisma client:

```bash
npm run prisma:generate
```

4. Apply the schema:

```bash
npm run prisma:migrate
```

5. Seed the database:

```bash
npm run prisma:seed
```

6. Start the app:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Docker

Run the full stack with:

```bash
docker compose up --build
```

If this is your first run, execute migrations and seed after the database is up:

```bash
docker compose exec app npm run prisma:migrate
docker compose exec app npm run prisma:seed
```

## API summary

### `GET /api/products`

Returns the current product list.

### `POST /api/products`

Creates a draft product using the admin starter contract.

### `GET /api/products/[id]`

Returns a single product with nested relations.

### `PATCH /api/products/[id]`

Updates a subset of basic product fields.

### `DELETE /api/products/[id]`

Deletes a product.

### `GET /api/passport/[slug]/qr`

Returns an SVG QR code for the passport URL.

## Admin-ready architecture

The app intentionally avoids a full auth-heavy admin panel for this demo, but it already includes:

- A protected placeholder entry at `/admin?key=demo-admin-key`
- Zod-validated input contracts
- CRUD-capable route handlers
- A repository/service split for future business logic
- Visibility-aware entities in the schema

This gives future contributors a clean place to add:

- Auth and role-based access control
- Internal supplier/regulator views
- Product editing workflows
- Image upload flows
- Audit logs
- Versioning and approval pipelines

## Testing

Run baseline tests with:

```bash
npm run test
```

Current tests cover:

- Search/filter parsing
- Admin preview access guard
- QR SVG generation utility

## Verification checklist

Before presenting the demo, confirm:

- Database is migrated
- Seed data is loaded
- `/products` shows 8 records
- `/passport/[slug]` pages render with sections and imagery
- `/api/passport/[slug]/qr` returns an SVG
- `/admin?key=demo-admin-key` shows the intake form

## Future extension points

- Add authenticated admin CRUD pages using the existing service layer
- Add product versioning and passport update history
- Add stakeholder-specific visibility filters
- Add document upload and asset storage
- Add PDF export
- Add supplier self-service data submission
- Add deeper sustainability scoring methodology and evidence links
- Add analytics and passport view logs
