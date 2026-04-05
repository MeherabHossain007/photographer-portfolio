"use client";

import Image from "next/image";
import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/about.png"
                alt="Photographer portrait"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Decorative border */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-accent/30 -z-10" />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">About Me</p>
            <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-8 leading-tight">
              A Decade of
              <br />
              <span className="italic font-normal">Visual Storytelling</span>
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                For over ten years, I&apos;ve dedicated my life to the art of photography — 
                capturing the essence of every moment, from the quiet intimacy of a wedding day 
                to the raw energy of a live performance.
              </p>
              <p>
                My approach blends documentary authenticity with cinematic composition. 
                I believe every photograph should not just be seen, but felt. 
                Light, shadow, and emotion are my primary tools.
              </p>
              <p>
                Based in New York, I work with brands, couples, and organizations worldwide, 
                bringing a unique artistic perspective to every project. My work has been 
                featured in Vogue, National Geographic, and The New York Times.
              </p>
            </div>
            <div className="mt-10 flex gap-12">
              <div>
                <p className="font-serif text-3xl font-semibold text-accent">500+</p>
                <p className="text-sm text-muted-foreground mt-1">Projects Completed</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-accent">12</p>
                <p className="text-sm text-muted-foreground mt-1">Awards Won</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-semibold text-accent">10+</p>
                <p className="text-sm text-muted-foreground mt-1">Years Experience</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
