import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

export function Badge({
  children,
  tone = "default",
}: PropsWithChildren<{ tone?: "default" | "muted" | "accent" | "warning" }>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase",
        tone === "default" && "border-sand-300 bg-white text-ink-800",
        tone === "muted" && "border-white/10 bg-white/5 text-white/70",
        tone === "accent" && "border-emerald-200 bg-emerald-50 text-emerald-900",
        tone === "warning" && "border-amber-200 bg-amber-50 text-amber-900",
      )}
    >
      {children}
    </span>
  );
}
