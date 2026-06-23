"use client";
import { motion } from "framer-motion";
import { animations } from "../../animation/animations";

const Story = ({ section, title, text }: { section: string, title: string, text: string }) => {
  return (
    <motion.section
      {...animations.fadeIn}
      className="py-32 w-full z-0 bg-background text-center px-6"
    >
      <p className="text-xs uppercase tracking-[0.3em] text-black/60">
        {section}
      </p>

      <h2 className="mt-6 font-heading text-4xl md:text-5xl leading-tight">
        {title}
      </h2>

      <p className="mt-6 text-black/70 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
        {text}
      </p>
    </motion.section>
  )
}

export default Story