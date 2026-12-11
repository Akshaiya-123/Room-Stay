"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryPhotos, GalleryPhoto } from "@/data/destinations";

type GalleryFilter = "All" | GalleryPhoto["category"];

const FILTER_OPTIONS: GalleryFilter[] = [
  "All",
  "Landscapes",
  "Tea Gardens",
  "Rooms",
  "Nature",
];

export function Gallery() {
  const [filter, setFilter] = useState<GalleryFilter>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (filter === "All") return galleryPhotos;
    return galleryPhotos.filter((photo) => photo.category === filter);
  }, [filter]);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % visiblePhotos.length
    );
  }, [visiblePhotos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  const activePhoto =
    activeIndex !== null ? visiblePhotos[activeIndex] || null : null;

  return (
    <section id="gallery" className="scroll-mt-24 py-20 sm:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-forest/15 pb-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-botanical">
              Visual Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest">
              Glimpses of Mist &amp; Mountain Living.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => {
                    setActiveIndex(null);
                    setFilter(option);
                  }}
                  className={`min-h-[42px] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                    active
                      ? "border-forest bg-forest text-ivory"
                      : "border-forest/20 bg-white text-forest hover:border-forest"
                  }`}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {visiblePhotos.map((photo, index) => {
            const layoutClass =
              filter !== "All"
                ? "lg:col-span-6 aspect-[16/10]"
                : index === 0
                ? "lg:col-span-7 aspect-[16/10]"
                : index === 1
                ? "lg:col-span-5 aspect-[16/10] sm:aspect-auto lg:min-h-[340px]"
                : index === 2 || index === 3
                ? "lg:col-span-4 aspect-[4/3]"
                : index === 4
                ? "lg:col-span-4 aspect-[4/3]"
                : index === 5
                ? "lg:col-span-5 aspect-[16/10]"
                : index === 6
                ? "lg:col-span-4 aspect-[16/10] lg:aspect-auto"
                : "lg:col-span-3 aspect-[4/3] lg:aspect-auto";

            return (
              <motion.button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (index % 4) * 0.04 }}
                aria-label={`Open gallery image: ${photo.caption}`}
                className={`group relative overflow-hidden border border-forest/15 bg-sage/20 text-left cursor-pointer ${layoutClass}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/10 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90"
                />
                <div className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center bg-ivory/90 text-forest opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-ivory">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    {photo.category}
                  </span>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-ivory/95 line-clamp-1">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Swipe-friendly Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-forest/95 p-3 sm:p-8 backdrop-blur-md"
            onClick={handleClose}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close gallery lightbox"
              className="absolute right-4 top-4 sm:right-8 sm:top-8 z-20 flex h-11 w-11 items-center justify-center border border-ivory/30 bg-forest/80 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {visiblePhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Previous image"
                  className="absolute left-3 sm:left-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center border border-ivory/30 bg-forest/80 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Next image"
                  className="absolute right-3 sm:right-8 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center border border-ivory/30 bg-forest/80 text-ivory transition-colors hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={(e) => {
                touchStartX.current = e.touches[0]?.clientX ?? null;
              }}
              onTouchEnd={(e) => {
                if (touchStartX.current === null || visiblePhotos.length <= 1)
                  return;
                const delta =
                  (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                if (Math.abs(delta) > 40) {
                  if (delta < 0) handleNext();
                  else handlePrev();
                }
                touchStartX.current = null;
              }}
              className="relative flex max-h-[90dvh] w-full max-w-5xl flex-col bg-forest border border-ivory/15 overflow-hidden"
            >
              <div className="relative h-[52dvh] sm:h-[68dvh] w-full bg-charcoal">
                <Image
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ivory/15 px-5 py-4 text-ivory">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    {activePhoto.category}
                  </span>
                  <p className="mt-0.5 text-sm text-ivory/90">
                    {activePhoto.caption}
                  </p>
                </div>
                <span className="text-xs tracking-[0.18em] text-sage">
                  {activeIndex + 1} / {visiblePhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
