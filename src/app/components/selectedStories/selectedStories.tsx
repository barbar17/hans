"use client";

import { animations } from "@/app/animation/animations";
import { motion, Variants } from "framer-motion";

const stories = [
  {
    title: "Title 1",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    location: "Location 1",
    year: "2026",
    image: "https://placehold.co/1600x1000",
  },
  {
    title: "Title 2",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    location: "Location 2",
    year: "2026",
    image: "https://placehold.co/1600x1000",
  },
  {
    title: "Title 3",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    location: "Location 3",
    year: "2026",
    image: "https://placehold.co/1600x1000",
  },
];

const container: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function SelectedStories() {
  return (
    <section className="bg-background py-24 w-full">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <h2 className="font-heading text-5xl md:text-7xl text-foreground leading-[0.95] max-w-3xl">
            Moments We
            <br />
            Choose to Remember
          </h2>

          <p className="mt-8 text-muted max-w-xl leading-relaxed">
            A curated selection of our most meaningful work — stories told
            with intention, emotion, and timeless restraint.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="space-y-32"
        >
          {stories.map((story, i) => (
            <motion.div
              key={i}
              {...animations.fadeUpItem}
              transition={{ delay: i * 0.05 }}
              className="group"
            >
              <div className="relative overflow-hidden">
                <motion.img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-[520px] md:h-[640px] object-cover"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition duration-700" />

                <div className="absolute top-8 left-8">
                  <span className="text-primary text-xs tracking-[0.35em]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <h3 className="font-heading text-3xl md:text-4xl text-foreground">
                    {story.title}
                  </h3>

                  <p className="mt-3 text-muted max-w-xl leading-relaxed">
                    {story.description}
                  </p>
                </div>

                <div className="text-sm tracking-[0.25em] uppercase text-muted md:text-right">
                  <p>{story.location}</p>
                  <p className="text-primary mt-1">{story.year}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}