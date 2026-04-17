import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/ui/section-card";
import type { ProductCardView } from "@/types/product";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function ProductCard({ product }: { product: ProductCardView }) {
  return (
    <SectionCard className="group flex h-full flex-col p-5">
      <div className="relative overflow-hidden rounded-[26px] border border-sand-200 bg-sand-50">
        <div className="relative aspect-[4/4.45] overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            fill
            className="object-cover transition duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/5 to-transparent" />
          <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
            <Badge tone="muted">{product.brandName}</Badge>
            <div className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-white/90 backdrop-blur">
              {product.category}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col space-y-5 px-1 pb-1 pt-6">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.28em] text-ink-500">{product.referenceCode}</p>
          <h3 className="max-w-[12ch] text-[2rem] leading-[1.02] font-semibold tracking-tight text-ink-950">
            {product.name}
          </h3>
          <p className="line-clamp-4 text-sm leading-8 text-ink-600">{product.summary}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.materials.slice(0, 3).map((material) => (
            <Badge key={material}>{material}</Badge>
          ))}
        </div>

        <div className="mt-auto space-y-4">
          <div className="rounded-[24px] border border-sand-200 bg-sand-50/80 p-4">
            <p className="text-xs uppercase tracking-[0.28em] text-ink-500">Circularity</p>
            <p className="mt-2 text-sm leading-7 font-medium text-ink-800">
              {product.circularityStrategy ?? "Lifecycle pathway pending"}
            </p>
          </div>

          <Link
            href={`/passport/${product.slug}`}
            className="flex items-center justify-between rounded-[22px] bg-forest-900 px-5 py-4 text-sm font-medium text-white transition hover:bg-forest-700"
          >
            <span>View Passport</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/12">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </SectionCard>
  );
}
