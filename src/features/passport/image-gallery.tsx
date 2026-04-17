"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";

type GalleryImage = {
  id: string;
  url: string;
  altText: string;
};

export function ImageGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = images[activeIndex] ?? images[0];

  if (!active) {
    return (
      <div className="flex aspect-[4/5] items-center justify-center rounded-[32px] border border-dashed border-sand-300 bg-sand-50 text-sm text-ink-500">
        Product imagery pending
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-sand-100">
        <Image src={active.url} alt={active.altText} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={cn(
              "relative aspect-square overflow-hidden rounded-2xl border transition",
              index === activeIndex ? "border-forest-700 ring-2 ring-forest-200" : "border-sand-200",
            )}
          >
            <Image src={image.url} alt={image.altText} fill className="object-cover" sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  );
}
