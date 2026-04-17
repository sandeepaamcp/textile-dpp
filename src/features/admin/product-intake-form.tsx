"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { createProductSchema, type CreateProductInput } from "@/server/services/product-contracts";

export function ProductIntakeForm({
  brands,
}: {
  brands: { id: string; name: string }[];
}) {
  const [status, setStatus] = useState<string>("");
  const form = useForm<CreateProductInput>({
    resolver: zodResolver(createProductSchema),
    defaultValues: {
      name: "",
      slug: "",
      referenceCode: "",
      summary: "",
      description: "",
      category: "Garment",
      brandId: brands[0]?.id ?? "",
      originCountry: "",
      manufactureCountry: "",
      circularityStrategy: "",
    },
  });

  async function onSubmit(values: CreateProductInput) {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      setStatus("Could not create the draft product.");
      return;
    }

    setStatus("Draft product created. Refresh to see it in the starter admin list.");
    form.reset();
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 md:grid-cols-2">
      {[
        { name: "name", label: "Product name" },
        { name: "slug", label: "Slug" },
        { name: "referenceCode", label: "Reference code" },
        { name: "category", label: "Category" },
        { name: "originCountry", label: "Origin country" },
        { name: "manufactureCountry", label: "Manufacture country" },
        { name: "circularityStrategy", label: "Circularity strategy" },
      ].map((field) => (
        <label key={field.name} className="space-y-2">
          <span className="text-sm font-medium text-ink-800">{field.label}</span>
          <input
            {...form.register(field.name as keyof CreateProductInput)}
            className="w-full rounded-2xl border border-sand-200 px-4 py-3 text-sm outline-none transition focus:border-forest-600"
          />
        </label>
      ))}
      <label className="space-y-2">
        <span className="text-sm font-medium text-ink-800">Brand</span>
        <select {...form.register("brandId")} className="w-full rounded-2xl border border-sand-200 px-4 py-3 text-sm outline-none transition focus:border-forest-600">
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </label>
      <label className="space-y-2 md:col-span-2">
        <span className="text-sm font-medium text-ink-800">Summary</span>
        <textarea {...form.register("summary")} rows={3} className="w-full rounded-2xl border border-sand-200 px-4 py-3 text-sm outline-none transition focus:border-forest-600" />
      </label>
      <label className="space-y-2 md:col-span-2">
        <span className="text-sm font-medium text-ink-800">Description</span>
        <textarea {...form.register("description")} rows={5} className="w-full rounded-2xl border border-sand-200 px-4 py-3 text-sm outline-none transition focus:border-forest-600" />
      </label>
      <div className="md:col-span-2 flex items-center justify-between gap-4">
        <p className="text-sm text-ink-600">{status || "Creates a draft product using the same backend contract as future admin flows."}</p>
        <button type="submit" className="rounded-full bg-forest-900 px-5 py-3 text-sm font-medium text-white">
          Create draft
        </button>
      </div>
    </form>
  );
}
