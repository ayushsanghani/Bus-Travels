"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  { src: "/gallery/exterior_1_1782194140824.png", alt: "Luxury Volvo Bus Exterior", type: "Exterior" },
  { src: "/gallery/interior_1_1782194079134.png", alt: "Plush Recliner Seats Interior", type: "Interior" },
  { src: "/gallery/exterior_2_1782194153838.png", alt: "Modern Coach Bus Highway", type: "Exterior" },
  { src: "/gallery/interior_2_1782194091664.png", alt: "Premium Leather Seats Close-up", type: "Interior" },
  { src: "/gallery/exterior_3_1782194165902.png", alt: "Luxury Bus at Rest Stop", type: "Exterior" },
  { src: "/gallery/interior_3_1782194104543.png", alt: "Sleeper Bus Lower and Upper Berths", type: "Interior" },
  { src: "/gallery/exterior_4_1782194177905.png", alt: "Sleek Exterior Design", type: "Exterior" },
  { src: "/gallery/interior_4_1782194117423.png", alt: "AC Coach Modern Air Vents", type: "Interior" },
  { src: "/gallery/exterior_5_1782194190820.png", alt: "Luxury Bus Fleet", type: "Exterior" },
  { src: "/gallery/interior_5_1782194127669.png", alt: "Front View Driver Area", type: "Interior" },
];

export default function GalleryPage() {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-[var(--color-background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-[var(--color-primary)] mb-4"
          >
            Our Gallery
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-24 h-1.5 bg-[var(--color-secondary)] mx-auto mb-6"
          ></motion.div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 max-w-2xl mx-auto"
          >
            Take a look inside and outside our premium luxury fleet. We ensure the highest standard of comfort, safety, and modern design.
          </motion.p>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ delay: (idx % 3) * 0.1 }}
              className="break-inside-avoid relative group rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow bg-white"
            >
              <div className="relative w-full" style={{ paddingBottom: idx % 2 === 0 ? "75%" : "125%" }}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6">
                  <span className="bg-[var(--color-secondary)] text-[var(--color-primary)] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                    {img.type}
                  </span>
                  <p className="text-white font-medium text-lg leading-tight">{img.alt}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
