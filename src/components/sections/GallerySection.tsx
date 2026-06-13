"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { transformations } from "@/data/site-data";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Transformation } from "@/types";

/** Before/after transformation gallery with masonry layout and lightbox */
export function GallerySection() {
  const [selected, setSelected] = useState<Transformation | null>(null);

  return (
    <section
      id="gallery"
      className="section-padding bg-secondary/30"
      aria-label="Transformation Gallery"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Real Results"
          title="Transformation Gallery"
          subtitle="See the incredible transformations achieved by our members through dedication and expert coaching."
        />

        {/* Masonry-style grid */}
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {transformations.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="mb-6 break-inside-avoid"
            >
              <button
                onClick={() => setSelected(item)}
                className="group glass-panel-hover relative w-full overflow-hidden rounded-2xl text-left"
                aria-label={`View transformation of ${item.name}`}
              >
                <div className="grid grid-cols-2">
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={item.beforeImage}
                      alt={`${item.name} before transformation`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 16vw"
                    />
                    <span className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs font-medium backdrop-blur-sm">
                      Before
                    </span>
                  </div>
                  <div className="relative aspect-[3/4]">
                    <Image
                      src={item.afterImage}
                      alt={`${item.name} after transformation`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 50vw, 16vw"
                    />
                    <span className="absolute left-2 top-2 rounded-md bg-accent/80 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      After
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-display font-semibold">{item.name}</h3>
                      <p className="text-xs text-text-secondary">
                        {item.duration}
                      </p>
                    </div>
                    <ZoomIn
                      size={18}
                      className="text-text-secondary opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </div>
                  <p className="mt-2 text-sm text-accent">{item.result}</p>
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-label="Transformation lightbox"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-panel relative max-w-4xl overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm transition-colors hover:bg-black/70"
                aria-label="Close lightbox"
              >
                <X size={20} />
              </button>

              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[3/4] md:aspect-auto md:h-[500px]">
                  <Image
                    src={selected.beforeImage}
                    alt="Before"
                    fill
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-lg bg-black/60 px-3 py-1.5 text-sm font-medium">
                    Before
                  </span>
                </div>
                <div className="relative aspect-[3/4] md:aspect-auto md:h-[500px]">
                  <Image
                    src={selected.afterImage}
                    alt="After"
                    fill
                    className="object-cover"
                  />
                  <span className="absolute left-4 top-4 rounded-lg bg-accent px-3 py-1.5 text-sm font-medium text-white">
                    After
                  </span>
                </div>
              </div>

              <div className="p-6 text-center">
                <h3 className="font-display text-2xl font-bold">
                  {selected.name}
                </h3>
                <p className="mt-1 text-text-secondary">{selected.duration}</p>
                <p className="mt-3 text-lg text-accent">{selected.result}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
