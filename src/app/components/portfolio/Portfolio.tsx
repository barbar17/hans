"use client";
import { animations } from '@/app/animation/animations';
import { Variants, motion } from 'framer-motion';

const images = [
  { url: "https://placehold.co/600x900", res: "600x900" },
  { url: "https://placehold.co/600x700", res: "600x700" },
  { url: "https://placehold.co/600x500", res: "600x500" },
  { url: "https://placehold.co/600x1200", res: "600x1200" },
  { url: "https://placehold.co/600x800", res: "600x900" },
  { url: "https://placehold.co/600x600", res: "600x600" },
  { url: "https://placehold.co/600x1000", res: "600x1000" },
  { url: "https://placehold.co/600x600", res: "600x600" },
  { url: "https://placehold.co/600x750", res: "600x750" },
  { url: "https://placehold.co/600x950", res: "600x950" },
  { url: "https://placehold.co/600x400", res: "600x400" },
];

const Portfolio = () => {
  return (
    <section className="py-24 bg-background w-full">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-6xl text-foreground leading-none">
            Stories We’ve Lived Through
          </h2>

          <div className="mx-auto my-6 h-px w-20 bg-primary" />
        </div>

        {/* MASONRY GRID */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              {...animations.fadeUpItem}
              transition={{ delay: i * 0.05 }}
              className="mb-4 break-inside-avoid overflow-hidden rounded-lg group"
            >
              <motion.img
                src={img.url + `?text=Portfolio-${i + 1}-${img.res}`}
                alt={`portfolio-${i}`}
                className="w-full h-auto object-cover"
                whileHover={{
                  scale: 1.03,
                }}
                transition={{
                  duration: 0.5,
                  ease: "easeOut",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio