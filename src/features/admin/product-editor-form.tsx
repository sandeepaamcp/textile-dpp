"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { useRef, useState } from "react";
import {
  adminProductEditorSchema,
  type AdminProductEditorFormValues,
  type AdminProductEditorInput,
} from "@/server/services/product-contracts";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

type Option = { id: string; name: string };
type CompanyOption = { id: string; name: string; role: string; country: string };
type CertificationOption = { id: string; name: string; issuer: string };

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`space-y-2 ${className}`}>
      <span className="text-sm font-medium text-ink-800">{label}</span>
      {children}
    </label>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={`w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600 ${props.className ?? ""}`}
    />
  );
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      {...props}
      className={`w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600 ${props.className ?? ""}`}
    />
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 rounded-[28px] border border-sand-200 bg-white p-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight text-ink-950">{title}</h2>
        {description ? <p className="text-sm text-ink-600">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

function ArrayToolbar({
  onAdd,
  label,
}: {
  onAdd: () => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <p className="text-sm font-medium text-ink-700">{label}</p>
      <button
        type="button"
        onClick={onAdd}
        className="rounded-full border border-sand-300 px-4 py-2 text-sm font-medium text-ink-800 transition hover:bg-sand-50"
      >
        Add item
      </button>
    </div>
  );
}

function ImageUploadControl({
  onUploaded,
}: {
  onUploaded: (url: string) => void;
}) {
  const [uploadState, setUploadState] = useState<"idle" | "uploading">("idle");
  const [message, setMessage] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  async function uploadFile(file: File) {
    setUploadState("uploading");
    setMessage("");

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/uploads/product-image", {
      method: "POST",
      body: formData,
    });

    const payload = (await response.json()) as { url?: string; message?: string };

    if (!response.ok || !payload.url) {
      setMessage(payload.message ?? "Could not upload image.");
      setUploadState("idle");
      return;
    }

    onUploaded(payload.url);
    setMessage("Image uploaded successfully.");
    setUploadState("idle");
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center rounded-full border border-sand-300 px-4 py-2 text-sm font-medium text-ink-800 transition hover:bg-sand-50">
          {uploadState === "uploading" ? "Uploading..." : "Upload photo"}
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            className="hidden"
            disabled={uploadState === "uploading"}
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) {
                void uploadFile(file);
              }
            }}
          />
        </label>
        <span className="text-xs text-ink-500">JPG, PNG, WEBP, or GIF up to 8MB</span>
      </div>
      {message ? <p className="text-xs text-ink-600">{message}</p> : null}
    </div>
  );
}

export function ProductEditorForm({
  product,
  brands,
  companies,
  certifications,
}: {
  product: AdminProductEditorFormValues & { id: string };
  brands: Option[];
  companies: CompanyOption[];
  certifications: CertificationOption[];
}) {
  const [status, setStatus] = useState("");
  const form = useForm<AdminProductEditorFormValues, unknown, AdminProductEditorInput>({
    resolver: zodResolver(adminProductEditorSchema),
    defaultValues: product,
  });

  const images = useFieldArray({ control: form.control, name: "images" });
  const identifiers = useFieldArray({ control: form.control, name: "identifiers" });
  const compositionItems = useFieldArray({ control: form.control, name: "compositionItems" });
  const supplyChainStages = useFieldArray({ control: form.control, name: "supplyChainStages" });
  const transportRecords = useFieldArray({ control: form.control, name: "transportRecords" });
  const evaluations = useFieldArray({ control: form.control, name: "evaluations" });
  const distributionRecords = useFieldArray({ control: form.control, name: "distributionRecords" });
  const careInstructions = useFieldArray({ control: form.control, name: "careInstructions" });
  const repairServiceRecords = useFieldArray({ control: form.control, name: "repairServiceRecords" });
  const documentAttachments = useFieldArray({ control: form.control, name: "documentAttachments" });
  const watchedImages = useWatch({
    control: form.control,
    name: "images",
  });

  async function onSubmit(values: AdminProductEditorInput) {
    const response = await fetch(`/api/products/${product.id}/passport`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      setStatus("Could not save the passport. Please review the fields and try again.");
      return;
    }

    setStatus("Passport updated successfully.");
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
      <Section title="Core Product" description="Primary identity and public-facing product information.">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Product name"><Input {...form.register("name")} /></Field>
          <Field label="Slug"><Input {...form.register("slug")} /></Field>
          <Field label="Reference code"><Input {...form.register("referenceCode")} /></Field>
          <Field label="Category"><Input {...form.register("category")} /></Field>
          <Field label="Subcategory"><Input {...form.register("subcategory")} /></Field>
          <Field label="Brand">
            <select {...form.register("brandId")} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>{brand.name}</option>
              ))}
            </select>
          </Field>
          <Field label="Origin country"><Input {...form.register("originCountry")} /></Field>
          <Field label="Manufacture country"><Input {...form.register("manufactureCountry")} /></Field>
          <Field label="Packaging"><Input {...form.register("packaging")} /></Field>
          <Field label="Weight (grams)">
            <Input
              type="number"
              {...form.register("weightGrams", { setValueAs: (v) => (v === "" ? null : Number(v)) })}
            />
          </Field>
          <Field label="Sustainability score">
            <Input
              type="number"
              {...form.register("sustainabilityScore", { setValueAs: (v) => (v === "" ? null : Number(v)) })}
            />
          </Field>
          <Field label="Circularity strategy"><Input {...form.register("circularityStrategy")} /></Field>
          <Field label="Summary" className="md:col-span-2"><Textarea rows={3} {...form.register("summary")} /></Field>
          <Field label="Description" className="md:col-span-2"><Textarea rows={5} {...form.register("description")} /></Field>
          <Field label="Environmental summary" className="md:col-span-2"><Textarea rows={3} {...form.register("environmentalSummary")} /></Field>
          <Field label="Social summary" className="md:col-span-2"><Textarea rows={3} {...form.register("socialSummary")} /></Field>
          <Field label="Health summary" className="md:col-span-2"><Textarea rows={3} {...form.register("healthSummary")} /></Field>
          <Field label="Animal summary" className="md:col-span-2"><Textarea rows={3} {...form.register("animalSummary")} /></Field>
        </div>
      </Section>

      <Section title="Photos and Identifiers" description="Image URLs, alt text, QR-linked identifiers, and product references.">
        <div className="space-y-5">
          <ArrayToolbar onAdd={() => images.append({ url: "", altText: "", position: images.fields.length, isPrimary: images.fields.length === 0 })} label="Photos" />
          {images.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Image URL">
                <Input {...form.register(`images.${index}.url`)} />
              </Field>
              <Field label="Alt text"><Input {...form.register(`images.${index}.altText`)} /></Field>
              <Field label="Position"><Input type="number" {...form.register(`images.${index}.position`, { valueAsNumber: true })} /></Field>
              <label className="flex items-center gap-3 rounded-2xl border border-sand-200 px-4 py-3">
                <input type="checkbox" {...form.register(`images.${index}.isPrimary`)} />
                <span className="text-sm text-ink-700">Primary image</span>
              </label>
              <div className="md:col-span-2 rounded-2xl border border-dashed border-sand-300 p-4">
                <ImageUploadControl
                  onUploaded={(url) => {
                    form.setValue(`images.${index}.url`, url, {
                      shouldDirty: true,
                      shouldTouch: true,
                    });
                  }}
                />
              </div>
              {watchedImages?.[index]?.url ? (
                <div className="md:col-span-2">
                  <div className="relative aspect-[4/2.4] overflow-hidden rounded-2xl border border-sand-200 bg-sand-50">
                    <Image
                      src={watchedImages[index].url}
                      alt={watchedImages[index].altText || `Product image ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              ) : null}
              <div className="md:col-span-2 flex justify-end">
                <button type="button" onClick={() => images.remove(index)} className="text-sm font-medium text-red-700">Remove photo</button>
              </div>
            </div>
          ))}

          <ArrayToolbar onAdd={() => identifiers.append({ type: "QR_URL", value: "", issuer: "", isPrimary: identifiers.fields.length === 0 })} label="Identifiers" />
          {identifiers.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Type">
                <select {...form.register(`identifiers.${index}.type`)} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
                  {["QR_URL", "UUID", "SKU", "BATCH", "INTERNAL_REF"].map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </Field>
              <Field label="Value"><Input {...form.register(`identifiers.${index}.value`)} /></Field>
              <Field label="Issuer"><Input {...form.register(`identifiers.${index}.issuer`)} /></Field>
              <label className="flex items-center gap-3 rounded-2xl border border-sand-200 px-4 py-3">
                <input type="checkbox" {...form.register(`identifiers.${index}.isPrimary`)} />
                <span className="text-sm text-ink-700">Primary identifier</span>
              </label>
              <div className="md:col-span-2 flex justify-end">
                <button type="button" onClick={() => identifiers.remove(index)} className="text-sm font-medium text-red-700">Remove identifier</button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Composition" description="Materials, percentages, and recycled/organic flags.">
        <div className="space-y-5">
          <ArrayToolbar onAdd={() => compositionItems.append({ material: "", percentage: 0, originCountry: "", recycledContentPct: null, certifiedOrganic: false, notes: "" })} label="Composition items" />
          {compositionItems.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Material"><Input {...form.register(`compositionItems.${index}.material`)} /></Field>
              <Field label="Percentage"><Input type="number" {...form.register(`compositionItems.${index}.percentage`, { valueAsNumber: true })} /></Field>
              <Field label="Origin country"><Input {...form.register(`compositionItems.${index}.originCountry`)} /></Field>
              <Field label="Recycled content %"><Input type="number" {...form.register(`compositionItems.${index}.recycledContentPct`, { setValueAs: (v) => (v === "" ? null : Number(v)) })} /></Field>
              <label className="flex items-center gap-3 rounded-2xl border border-sand-200 px-4 py-3">
                <input type="checkbox" {...form.register(`compositionItems.${index}.certifiedOrganic`)} />
                <span className="text-sm text-ink-700">Certified organic</span>
              </label>
              <Field label="Notes" className="md:col-span-2"><Textarea rows={3} {...form.register(`compositionItems.${index}.notes`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => compositionItems.remove(index)} className="text-sm font-medium text-red-700">Remove material</button></div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Supply Chain and Transport" description="Production stages, actor links, and transport records.">
        <div className="space-y-5">
          <ArrayToolbar onAdd={() => supplyChainStages.append({ stageType: "MATERIAL_SOURCING", title: "", description: "", actorId: "", country: "", city: "", sequence: supplyChainStages.fields.length + 1, energyNotes: "", waterNotes: "", certificationNotes: "" })} label="Supply chain stages" />
          {supplyChainStages.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Stage type">
                <select {...form.register(`supplyChainStages.${index}.stageType`)} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
                  {["MATERIAL_SOURCING","SPINNING","WEAVING","KNITTING","DYEING","CUT_MAKE_TRIM","ASSEMBLY","FINISHING","PACKAGING","QUALITY_ASSURANCE","DISTRIBUTION"].map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </Field>
              <Field label="Sequence"><Input type="number" {...form.register(`supplyChainStages.${index}.sequence`, { valueAsNumber: true })} /></Field>
              <Field label="Title"><Input {...form.register(`supplyChainStages.${index}.title`)} /></Field>
              <Field label="Actor">
                <select {...form.register(`supplyChainStages.${index}.actorId`)} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
                  <option value="">No linked company</option>
                  {companies.map((company) => <option key={company.id} value={company.id}>{company.name} ({company.role})</option>)}
                </select>
              </Field>
              <Field label="Country"><Input {...form.register(`supplyChainStages.${index}.country`)} /></Field>
              <Field label="City"><Input {...form.register(`supplyChainStages.${index}.city`)} /></Field>
              <Field label="Description" className="md:col-span-2"><Textarea rows={3} {...form.register(`supplyChainStages.${index}.description`)} /></Field>
              <Field label="Energy notes"><Textarea rows={2} {...form.register(`supplyChainStages.${index}.energyNotes`)} /></Field>
              <Field label="Water notes"><Textarea rows={2} {...form.register(`supplyChainStages.${index}.waterNotes`)} /></Field>
              <Field label="Certification notes" className="md:col-span-2"><Textarea rows={2} {...form.register(`supplyChainStages.${index}.certificationNotes`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => supplyChainStages.remove(index)} className="text-sm font-medium text-red-700">Remove stage</button></div>
            </div>
          ))}

          <ArrayToolbar onAdd={() => transportRecords.append({ mode: "ROAD", origin: "", destination: "", sequence: transportRecords.fields.length + 1, distanceKm: null, emissionsKgCo2: null, description: "" })} label="Transport records" />
          {transportRecords.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Mode">
                <select {...form.register(`transportRecords.${index}.mode`)} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
                  {["ROAD","RAIL","SEA","AIR"].map((mode) => <option key={mode} value={mode}>{mode}</option>)}
                </select>
              </Field>
              <Field label="Sequence"><Input type="number" {...form.register(`transportRecords.${index}.sequence`, { valueAsNumber: true })} /></Field>
              <Field label="Origin"><Input {...form.register(`transportRecords.${index}.origin`)} /></Field>
              <Field label="Destination"><Input {...form.register(`transportRecords.${index}.destination`)} /></Field>
              <Field label="Distance (km)"><Input type="number" {...form.register(`transportRecords.${index}.distanceKm`, { setValueAs: (v) => (v === "" ? null : Number(v)) })} /></Field>
              <Field label="Emissions (kg CO2e)"><Input type="number" step="0.1" {...form.register(`transportRecords.${index}.emissionsKgCo2`, { setValueAs: (v) => (v === "" ? null : Number(v)) })} /></Field>
              <Field label="Description" className="md:col-span-2"><Textarea rows={2} {...form.register(`transportRecords.${index}.description`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => transportRecords.remove(index)} className="text-sm font-medium text-red-700">Remove transport record</button></div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Evaluations and Certifications" description="Scores, narrative summaries, and visible certifications.">
        <div className="space-y-5">
          <ArrayToolbar onAdd={() => evaluations.append({ type: "ENVIRONMENTAL", score: 0, metricLabel: "", metricValue: "", summary: "", methodology: "" })} label="Evaluations" />
          {evaluations.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Type">
                <select {...form.register(`evaluations.${index}.type`)} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
                  {["ENVIRONMENTAL","SOCIAL","HEALTH","ANIMAL","CIRCULARITY","COMPLIANCE"].map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </Field>
              <Field label="Score"><Input type="number" {...form.register(`evaluations.${index}.score`, { setValueAs: (v) => (v === "" ? null : Number(v)) })} /></Field>
              <Field label="Metric label"><Input {...form.register(`evaluations.${index}.metricLabel`)} /></Field>
              <Field label="Metric value"><Input {...form.register(`evaluations.${index}.metricValue`)} /></Field>
              <Field label="Summary" className="md:col-span-2"><Textarea rows={3} {...form.register(`evaluations.${index}.summary`)} /></Field>
              <Field label="Methodology" className="md:col-span-2"><Textarea rows={2} {...form.register(`evaluations.${index}.methodology`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => evaluations.remove(index)} className="text-sm font-medium text-red-700">Remove evaluation</button></div>
            </div>
          ))}

          <div className="space-y-3 rounded-3xl border border-sand-200 p-4">
            <p className="text-sm font-medium text-ink-700">Certifications</p>
            <div className="grid gap-3 md:grid-cols-2">
              {certifications.map((certification) => (
                <label key={certification.id} className="flex items-start gap-3 rounded-2xl border border-sand-200 px-4 py-3">
                  <input
                    type="checkbox"
                    value={certification.id}
                    {...form.register("certificationIds")}
                  />
                  <span className="text-sm text-ink-700">
                    <span className="block font-medium text-ink-900">{certification.name}</span>
                    <span className="block text-ink-500">{certification.issuer}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Distribution, Usage, Care, and Repair">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Intended use" className="md:col-span-2"><Textarea rows={2} {...form.register("usageInfo.intendedUse")} /></Field>
          <Field label="Wear life expectation"><Input {...form.register("usageInfo.wearLifeExpectation")} /></Field>
          <Field label="Care summary"><Input {...form.register("usageInfo.careSummary")} /></Field>
          <Field label="Fit notes"><Textarea rows={2} {...form.register("usageInfo.fitNotes")} /></Field>
          <Field label="Safety notes"><Textarea rows={2} {...form.register("usageInfo.safetyNotes")} /></Field>
        </div>
        <div className="space-y-5">
          <ArrayToolbar onAdd={() => distributionRecords.append({ channel: "", market: "", region: "", packagingType: "", note: "" })} label="Distribution records" />
          {distributionRecords.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Channel"><Input {...form.register(`distributionRecords.${index}.channel`)} /></Field>
              <Field label="Market"><Input {...form.register(`distributionRecords.${index}.market`)} /></Field>
              <Field label="Region"><Input {...form.register(`distributionRecords.${index}.region`)} /></Field>
              <Field label="Packaging type"><Input {...form.register(`distributionRecords.${index}.packagingType`)} /></Field>
              <Field label="Note" className="md:col-span-2"><Textarea rows={2} {...form.register(`distributionRecords.${index}.note`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => distributionRecords.remove(index)} className="text-sm font-medium text-red-700">Remove distribution record</button></div>
            </div>
          ))}

          <ArrayToolbar onAdd={() => careInstructions.append({ label: "", instruction: "", sortOrder: careInstructions.fields.length })} label="Care instructions" />
          {careInstructions.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Label"><Input {...form.register(`careInstructions.${index}.label`)} /></Field>
              <Field label="Sort order"><Input type="number" {...form.register(`careInstructions.${index}.sortOrder`, { valueAsNumber: true })} /></Field>
              <Field label="Instruction" className="md:col-span-2"><Textarea rows={2} {...form.register(`careInstructions.${index}.instruction`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => careInstructions.remove(index)} className="text-sm font-medium text-red-700">Remove care instruction</button></div>
            </div>
          ))}

          <ArrayToolbar onAdd={() => repairServiceRecords.append({ partnerId: "", serviceType: "", summary: "", region: "", turnaroundDays: null, availability: "" })} label="Repair services" />
          {repairServiceRecords.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Partner">
                <select {...form.register(`repairServiceRecords.${index}.partnerId`)} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
                  <option value="">No linked company</option>
                  {companies.map((company) => <option key={company.id} value={company.id}>{company.name} ({company.role})</option>)}
                </select>
              </Field>
              <Field label="Service type"><Input {...form.register(`repairServiceRecords.${index}.serviceType`)} /></Field>
              <Field label="Region"><Input {...form.register(`repairServiceRecords.${index}.region`)} /></Field>
              <Field label="Turnaround days"><Input type="number" {...form.register(`repairServiceRecords.${index}.turnaroundDays`, { setValueAs: (v) => (v === "" ? null : Number(v)) })} /></Field>
              <Field label="Availability"><Input {...form.register(`repairServiceRecords.${index}.availability`)} /></Field>
              <Field label="Summary" className="md:col-span-2"><Textarea rows={2} {...form.register(`repairServiceRecords.${index}.summary`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => repairServiceRecords.remove(index)} className="text-sm font-medium text-red-700">Remove repair service</button></div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Recycling, End-of-Life, and Documents">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Recycled content %"><Input type="number" {...form.register("recyclingRecord.recycledContentPct", { setValueAs: (v) => (v === "" ? null : Number(v)) })} /></Field>
          <Field label="Recyclable %"><Input type="number" {...form.register("recyclingRecord.recyclablePct", { setValueAs: (v) => (v === "" ? null : Number(v)) })} /></Field>
          <Field label="Primary recycling route" className="md:col-span-2"><Textarea rows={2} {...form.register("recyclingRecord.primaryRoute")} /></Field>
          <Field label="Sorting guidance" className="md:col-span-2"><Textarea rows={2} {...form.register("recyclingRecord.sortingGuidance")} /></Field>
          <Field label="Recycling note" className="md:col-span-2"><Textarea rows={2} {...form.register("recyclingRecord.note")} /></Field>
          <Field label="End-of-life summary" className="md:col-span-2"><Textarea rows={2} {...form.register("endOfLifeRecord.summary")} /></Field>
          <Field label="Take-back program" className="md:col-span-2"><Textarea rows={2} {...form.register("endOfLifeRecord.takeBackProgram")} /></Field>
          <Field label="Material separation" className="md:col-span-2"><Textarea rows={2} {...form.register("endOfLifeRecord.materialSeparation")} /></Field>
          <Field label="Landfill avoidance" className="md:col-span-2"><Textarea rows={2} {...form.register("endOfLifeRecord.landfillAvoidance")} /></Field>
        </div>

        <ArrayToolbar onAdd={() => documentAttachments.append({ title: "", type: "REPORT", url: "", summary: "" })} label="Document attachments" />
        <div className="space-y-4">
          {documentAttachments.fields.map((field, index) => (
            <div key={field.id} className="grid gap-4 rounded-3xl border border-sand-200 p-4 md:grid-cols-2">
              <Field label="Title"><Input {...form.register(`documentAttachments.${index}.title`)} /></Field>
              <Field label="Type">
                <select {...form.register(`documentAttachments.${index}.type`)} className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-forest-600">
                  {["CERTIFICATE","AUDIT","REPORT","CARE_GUIDE","MANUAL","DECLARATION"].map((type) => <option key={type} value={type}>{type}</option>)}
                </select>
              </Field>
              <Field label="URL" className="md:col-span-2"><Input {...form.register(`documentAttachments.${index}.url`)} /></Field>
              <Field label="Summary" className="md:col-span-2"><Textarea rows={2} {...form.register(`documentAttachments.${index}.summary`)} /></Field>
              <div className="md:col-span-2 flex justify-end"><button type="button" onClick={() => documentAttachments.remove(index)} className="text-sm font-medium text-red-700">Remove document</button></div>
            </div>
          ))}
        </div>
      </Section>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[28px] border border-sand-200 bg-white p-6">
        <div className="space-y-2">
          <p className="text-sm text-ink-600">{status || "Use this editor to keep passport data current across images, supply chain, and lifecycle sections."}</p>
          <div className="flex flex-wrap gap-2">
            <Badge>Photos</Badge>
            <Badge>Supply chain</Badge>
            <Badge>Transport</Badge>
            <Badge>Evaluations</Badge>
            <Badge>Care & repair</Badge>
            <Badge>Recycling</Badge>
          </div>
        </div>
        <button type="submit" className="rounded-full bg-forest-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-forest-700">
          Save passport
        </button>
      </div>
    </form>
  );
}
