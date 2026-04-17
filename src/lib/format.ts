export function formatDate(value?: Date | string | null) {
  if (!value) return "Not provided";

  const date = typeof value === "string" ? new Date(value) : value;

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function formatWeight(weightGrams?: number | null) {
  if (!weightGrams) return "Not provided";
  return `${weightGrams} g`;
}

export function formatPercent(value?: number | null) {
  if (value === null || value === undefined) return "Not provided";
  return `${value}%`;
}
