"use client";

import { motion } from "motion/react";

const testimonials = [
  {
    quote:
      "Working with LensCraft was an extraordinary experience. The photos captured every emotion of our wedding day with a cinematic beauty we never imagined possible.",
    name: "Sarah & Michael",
    role: "Wedding Clients",
    initials: "SM",
  },
  {
    quote:
      "The corporate headshots and office environment photography exceeded all expectations. Our entire team felt comfortable, and the results elevated our brand image significantly.",
    name: "David Chen",
    role: "CEO, TechForward Inc.",
    initials: "DC",
  },
  {
    quote:
      "The documentary coverage of our cultural festival was breathtaking. Every frame tells a story, capturing the energy and spirit of the event in ways we couldn't have imagined.",
    name: "Elena Rodriguez",
    role: "Festival Director",
    initials: "ER",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-accent text-sm tracking-[0.3em] uppercase mb-4">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold mb-4">
            Client Stories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Hear from the people whose stories I&apos;ve had the privilege to capture.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-card border border-border p-8 group hover:border-accent/30 transition-all duration-500"
            >
              {/* Quote icon */}
              <svg className="w-8 h-8 text-accent/40 mb-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <p className="text-foreground/80 leading-relaxed mb-8 italic font-serif">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <span className="text-accent font-semibold text-sm">{testimonial.initials}</span>
                </div>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                  <p className="text-muted-foreground text-xs">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
