"use client";

import { motion } from "framer-motion";

const packages = [
  {
    title: "Package Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    features: [
      "features 1",
      "features 2",
      "features 3",
      "features 4",
    ],
  },
  {
    title: "Package Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    features: [
      "features 1",
      "features 2",
      "features 3",
      "features 4",
      "features 5",
    ],
  },
  {
    title: "Package Name",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    features: [
      "features 1",
      "features 2",
      "features 3",
      "features 4",
      "features 5",
    ],
  },
];

export default function Services() {
  return (
    <section className="bg-background py-24 w-full">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-20 max-w-3xl">
          <h2 className="font-heading text-5xl md:text-6xl text-foreground leading-tight">
            Crafted experiences,
            <br />
            not packages
          </h2>

          <p className="mt-8 text-muted leading-relaxed">
            Every story is different. Our services are designed to adapt
            to the rhythm, emotion, and depth of your celebration.
          </p>
        </div>

        {/* PACKAGES */}
        <div className="grid md:grid-cols-3 gap-10">
          {packages.map((pkg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.15 }}
              className="group border border-primary/10 p-10 hover:border-primary/40 transition-all duration-500"
            >
              <h3 className="font-heading text-2xl text-foreground">
                {pkg.title}
              </h3>

              <p className="mt-4 text-muted leading-relaxed">
                {pkg.description}
              </p>

              <ul className="mt-8 space-y-3">
                {pkg.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-foreground/80 flex gap-3"
                  >
                    <span className="text-primary">—</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <button className="text-sm tracking-[0.25em] uppercase text-foreground group-hover:text-primary transition-colors duration-300">
                  Enquire →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}