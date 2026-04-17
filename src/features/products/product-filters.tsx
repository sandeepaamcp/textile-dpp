import { SectionCard } from "@/components/ui/section-card";
import type { FilterOptions } from "@/types/product";

function SelectField({
  name,
  label,
  options,
  value,
}: {
  name: string;
  label: string;
  options: string[];
  value?: string;
}) {
  return (
    <label className="space-y-2">
      <span className="text-sm font-medium text-ink-800">{label}</span>
      <select
        name={name}
        defaultValue={value ?? ""}
        className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 outline-none ring-0 transition focus:border-forest-600"
      >
        <option value="">All</option>
        {options.map((option) => {
          const [optionValue, optionLabel] = option.includes("|") ? option.split("|") : [option, option];
          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
    </label>
  );
}

export function ProductFilters({
  filterOptions,
  current,
}: {
  filterOptions: FilterOptions;
  current: {
    q?: string;
    brand?: string;
    material?: string;
    country?: string;
    certification?: string;
    circularity?: string;
    recyclable?: boolean;
  };
}) {
  return (
    <form>
      <SectionCard className="grid gap-4 lg:grid-cols-7">
        <label className="space-y-2 lg:col-span-2">
          <span className="text-sm font-medium text-ink-800">Search</span>
          <input
            type="search"
            name="q"
            defaultValue={current.q ?? ""}
            placeholder="Search products, refs, materials"
            className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-forest-600"
          />
        </label>
        <SelectField name="brand" label="Brand" options={filterOptions.brands} value={current.brand} />
        <SelectField name="material" label="Material" options={filterOptions.materials} value={current.material} />
        <SelectField name="country" label="Country" options={filterOptions.countries} value={current.country} />
        <SelectField
          name="certification"
          label="Certification"
          options={filterOptions.certifications}
          value={current.certification}
        />
        <SelectField
          name="circularity"
          label="Circularity"
          options={filterOptions.circularityStrategies}
          value={current.circularity}
        />
        <label className="flex items-center gap-3 rounded-2xl border border-sand-200 px-4 py-3">
          <input type="checkbox" name="recyclable" value="true" defaultChecked={current.recyclable} />
          <span className="text-sm font-medium text-ink-800">Only highly recyclable</span>
        </label>
        <div className="lg:col-span-7 flex items-center justify-between">
          <p className="text-sm text-ink-600">Filters are applied through URL params so product views remain easy to share.</p>
          <div className="flex gap-3">
            <a href="/products" className="rounded-full border border-sand-200 px-4 py-2 text-sm font-medium text-ink-700">Reset</a>
            <button type="submit" className="rounded-full bg-forest-900 px-4 py-2 text-sm font-medium text-white">Apply filters</button>
          </div>
        </div>
      </SectionCard>
    </form>
  );
}
