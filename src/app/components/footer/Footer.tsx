"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-background py-32 border-t border-primary/10 w-full">
      <div className="max-w-6xl mx-auto px-6">

        {/* BRAND SIGNATURE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h2 className="font-heading text-4xl md:text-5xl text-foreground">
            Hans Photography
          </h2>

          <p className="mt-6 text-muted max-w-md mx-auto leading-relaxed">
            Photography shaped by emotion, light, and timeless storytelling.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-sm"
        >
          <a href="#stories" className="text-muted hover:text-primary transition">Stories</a>
          <a href="#portfolio" className="text-muted hover:text-primary transition">Portfolio</a>
          <a href="#philosophy" className="text-muted hover:text-primary transition">Philosophy</a>
          <a href="#services" className="text-muted hover:text-primary transition">Services</a>
          <a href="#testimonials" className="text-muted hover:text-primary transition">Testimonials</a>
          <a href="#contact" className="text-muted hover:text-primary transition">Contact</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 flex justify-center gap-10 text-sm text-foreground"
        >
          <a
            href="#"
            className="hover:text-primary transition-colors duration-300"
          >
            Instagram
          </a>

          <a
            href="#"
            className="hover:text-primary transition-colors duration-300"
          >
            WhatsApp
          </a>

          <a
            href="#"
            className="hover:text-primary transition-colors duration-300"
          >
            Email
          </a>
        </motion.div>

        {/* BOTTOM LINE */}
        <div className="mt-20 text-center text-xs text-muted space-y-2">
          <p>© 2026 Hans Photography. All rights reserved.</p>
          <p>Lampung, Indonesia</p>
        </div>
      </div>
    </footer>
  );
}