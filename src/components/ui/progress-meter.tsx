import { cn } from "@/lib/utils";

export function ProgressMeter({
  label,
  value,
  tone = "default",
  helper,
}: {
  label: string;
  value: number;
  tone?: "default" | "soft";
  helper?: string | null;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-ink-800">{label}</p>
        <p className="text-sm font-semibold text-ink-950">{value}/100</p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-sand-100">
        <div
          className={cn(
            "h-full rounded-full",
            tone === "default" ? "bg-forest-700" : "bg-teal-500",
          )}
          style={{ width: `${Math.max(8, Math.min(value, 100))}%` }}
        />
      </div>
      {helper ? <p className="text-sm text-ink-600">{helper}</p> : null}
    </div>
  );
}
