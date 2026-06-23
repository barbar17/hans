"use client";
import { motion } from "framer-motion";
import { animations } from "../../animation/animations";

const SectionDevider = ({ title, number, id = "" }: { title: string, number: string, id: string }) => {
  return (
    <motion.section className="py-24 text-center w-full" {...animations.fadeIn} id={id}>
      <span className="text-xs tracking-[0.35em] text-primary">
        {number}
      </span>
      <h3 className="mt-4 font-heading text-2xl md:text-3xl">
        {title}
      </h3>
      <div className="mx-auto mt-8 w-24 h-px bg-black/20" />
    </motion.section>
  )
}

export default SectionDevider