"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import Lightbox from "./Lightbox";

interface GalleryImage {
  src: string;
  alt: string;
  span?: string; // for grid spanning
}

interface PortfolioSectionProps {
  id: string;
  icon: string;
  label: string;
  title: string;
  subtitle: string;
  description: string;
  images: GalleryImage[];
  layout: "grid" | "masonry" | "cinematic" | "dynamic";
  bgClass?: string;
}

export default function PortfolioSection({
  id,
  icon,
  label,
  title,
  subtitle,
  description,
  images,
  layout,
  bgClass = "",
}: PortfolioSectionProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentImage(index);
    setLightboxOpen(true);
  };

  const gridClasses = {
    grid: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
    masonry: "masonry-grid",
    cinematic: "grid grid-cols-1 md:grid-cols-2 gap-4",
    dynamic: "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3",
  };

  const aspectClasses = {
    grid: "aspect-[4/3]",
    masonry: "",
    cinematic: "aspect-[16/10]",
    dynamic: "aspect-square",
  };

  const masonryHeights = ["h-64", "h-80", "h-72", "h-96", "h-64", "h-80"];

  return (
    <section id={id} className={`py-24 md:py-32 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-3xl mb-3">{icon}</p>
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">{label}</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">
            {title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed italic font-serif">
            {subtitle}
          </p>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-4 text-sm">
            {description}
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className={gridClasses[layout]}>
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`group relative overflow-hidden cursor-pointer ${
                image.span || ""
              } ${
                layout === "masonry" ? masonryHeights[index % masonryHeights.length] : ""
              } ${
                layout === "cinematic" && index === 0 ? "md:col-span-2 aspect-[21/9]" : ""
              }`}
              onClick={() => openLightbox(index)}
            >
              <div className={`relative w-full h-full ${
                layout !== "masonry" && !(layout === "cinematic" && index === 0)
                  ? aspectClasses[layout]
                  : layout === "masonry"
                  ? "h-full"
                  : ""
              }`}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 grayscale-[20%]"
                  sizes={
                    layout === "dynamic"
                      ? "(max-width: 768px) 50vw, 25vw"
                      : "(max-width: 768px) 100vw, 50vw"
                  }
                  loading="lazy"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/>
                    </svg>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        images={images}
        currentIndex={currentImage}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setCurrentImage((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
        onNext={() => setCurrentImage((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
      />
    </section>
  );
}
