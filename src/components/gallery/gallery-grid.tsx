"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { durations, easings } from "@/lib/animations";
import {
  galleryCategories,
  galleryItems,
  type GalleryCategory,
} from "@/lib/gallery";
import { Lightbox } from "./lightbox";

const ratioClass: Record<string, string> = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[3/2]",
  square: "aspect-square",
};

type Filter = "All" | GalleryCategory;

export function GalleryGrid() {
  const [filter, setFilter] = useState<Filter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      filter === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  );

  const filters: Filter[] = ["All", ...galleryCategories];

  return (
    <>
      {/* Category filter */}
      <div className="flex flex-wrap gap-x-6 gap-y-3 border-b border-border pb-6">
        {filters.map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              aria-pressed={active}
              className={cn(
                "relative text-nav transition-colors",
                active
                  ? "text-foreground"
                  : "text-text-muted hover:text-text-secondary",
              )}
            >
              {cat}
              {active && (
                <motion.span
                  layoutId="gallery-filter-underline"
                  className="absolute -bottom-[25px] left-0 h-px w-full bg-foreground"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Masonry */}
      <div className="mt-12 [column-gap:1.25rem] columns-1 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, i) => (
            <motion.figure
              key={item.src}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: durations.normal, ease: easings.out }}
              className="mb-5 break-inside-avoid"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(i)}
                aria-label={`View image: ${item.alt}`}
                className="group relative block w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <div className={cn("relative w-full", ratioClass[item.ratio])}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-[#1a1714]/0 transition-colors duration-300 group-hover:bg-[#1a1714]/15"
                  />
                </div>
              </button>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>

      <Lightbox
        images={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}
