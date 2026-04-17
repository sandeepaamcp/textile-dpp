import { cn } from "@/lib/utils";
import type { PropsWithChildren } from "react";

export function SectionCard({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  return (
    <section
      className={cn(
        "rounded-[28px] border border-sand-200/70 bg-white/90 p-6 shadow-[0_18px_60px_rgba(18,49,43,0.08)] backdrop-blur sm:p-8",
        className,
      )}
    >
      {children}
    </section>
  );
}
