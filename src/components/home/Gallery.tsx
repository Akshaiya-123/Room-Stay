"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { galleryPhotos } from "@/data/destinations";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryPhotos.length
    );
  }, []);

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
    activeIndex !== null ? galleryPhotos[activeIndex] : null;

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-ivory">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between border-b border-forest/15 pb-8">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-botanical">
              Visual Gallery
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-forest">
              Glimpses of Mist &amp; Mountain Living.
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.16em] text-charcoal/60">
            Click any photograph to expand
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
          {galleryPhotos.map((photo, index) => {
            const layoutClass =
              index === 0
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
                transition={{ duration: 0.55, delay: (index % 4) * 0.05 }}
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
                <div className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center bg-ivory/90 text-forest opacity-0 transition-all duration-300 group-hover:opacity-100">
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

      {/* Lightbox */}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-forest/95 p-4 sm:p-8 backdrop-blur-md"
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

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[85vh] w-full max-w-5xl flex-col bg-forest border border-ivory/15 overflow-hidden"
            >
              <div className="relative h-[60vh] sm:h-[70vh] w-full bg-charcoal">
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
                  {activeIndex + 1} / {galleryPhotos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
