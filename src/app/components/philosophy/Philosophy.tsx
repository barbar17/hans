"use client";
import { motion } from "framer-motion";

export default function Philosophy() {
  return (
    <section className="bg-background py-24 w-full">
      <div className="max-w-6xl mx-auto px-6">
        {/* MAIN STATEMENT */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="font-heading text-5xl md:text-7xl text-foreground leading-[1.05] max-w-4xl"
        >
          We don’t capture events.
          <br />
          We preserve how they felt.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 1 }}
          className="mt-10 text-muted max-w-2xl leading-relaxed text-lg"
        >
          Our work is rooted in restraint, observation, and emotion.
          We believe photography should feel like memory — not documentation.
          Every frame is guided by light, atmosphere, and honesty.
        </motion.p>

        {/* SIGNATURE DETAILS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 1 }}
          className="mt-16 space-y-2"
        >
          <p className="text-sm tracking-[0.25em] uppercase text-muted">
            Fine Art Wedding & Editorial Photography
          </p>

          <p className="text-sm tracking-[0.25em] uppercase text-primary">
            Based in Lampung, Indonesia — Working nationwide
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20"
        >
          <button className="group cursor-pointer flex items-center gap-4 text-foreground hover:text-primary transition-colors duration-500">
            <span className="tracking-[0.25em] uppercase text-sm">
              Let’s create something timeless
            </span>

            <span className="group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}