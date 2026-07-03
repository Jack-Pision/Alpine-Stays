"use client";

import Image from "next/image";
import { useState } from "react";
import { Mountain } from "lucide-react";
import { cn } from "@/lib/utils";

interface RoomGalleryProps {
  images: string[];
  alt: string;
}

export function RoomGallery({ images, alt }: RoomGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-surface-muted flex items-center justify-center">
        <Mountain className="h-16 w-16 text-text-soft/40" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] rounded-2xl overflow-hidden shadow-sm">
        <Image
          src={images[activeIndex]}
          alt={`${alt} - Image ${activeIndex + 1}`}
          fill
          unoptimized
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 60vw"
          preload
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={cn(
                "relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200",
                i === activeIndex
                  ? "border-primary opacity-100"
                  : "border-transparent opacity-50 hover:opacity-80"
              )}
              aria-label={`View image ${i + 1}`}
            >
              <Image
                src={img}
                alt={`${alt} thumbnail ${i + 1}`}
                fill
                unoptimized
                className="object-cover"
                sizes="80px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
