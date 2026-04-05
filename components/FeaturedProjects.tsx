"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef } from "react";

const projects = [
  {
    image: "/images/featured-1.png",
    title: "Vogue Italia Editorial",
    category: "Fashion Photography",
    description:
      "A high-fashion editorial shoot for Vogue Italia featuring emerging designers. Shot over three days in a converted warehouse studio, blending dramatic lighting with raw industrial aesthetics.",
  },
  {
    image: "/images/featured-2.png",
    title: "The Lumina Hotel",
    category: "Architectural & Brand",
    description:
      "Complete visual identity package for a luxury boutique hotel chain. Captured the elegance and modern sophistication of their flagship property at twilight.",
  },
  {
    image: "/images/corporate-1.png",
    title: "TechForward Summit 2024",
    category: "Corporate Event",
    description:
      "Three-day conference documentation for a Fortune 500 tech company. Covered keynotes, networking events, and behind-the-scenes moments across multiple venues.",
  },
];

export default function FeaturedProjects() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section id="projects" className="py-24 md:py-32 bg-muted">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Featured Work</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">
            Standout Projects
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A curated selection of projects that showcase the breadth and depth of my work.
          </p>
        </motion.div>

        {/* Horizontal Scroll Cards */}
        <div
          ref={scrollRef}
          className="flex gap-8 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-4"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-[85vw] md:w-[45vw] lg:w-[35vw] snap-center group"
            >
              <div className="relative aspect-[4/3] overflow-hidden mb-6">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 85vw, 35vw"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="absolute bottom-4 left-4 text-white/80 text-xs tracking-[0.2em] uppercase bg-black/30 px-3 py-1 backdrop-blur-sm">
                  {project.category}
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold mb-3">{project.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
