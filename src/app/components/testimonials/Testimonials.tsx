"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Client",
    event: "Event",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Client",
    event: "Event",
  },
  {
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Client",
    event: "Event",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-background py-24 w-full">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-20 max-w-3xl">
          <h2 className="font-heading text-5xl md:text-6xl text-foreground leading-tight">
            Words from
            <br />
            our couples
          </h2>

          <p className="mt-8 text-muted leading-relaxed">
            Every story is different, but the feeling remains the same —
            calm presence, honest moments, and timeless results.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.15 }}
              className="border border-primary/10 p-10 hover:border-primary/30 transition-all duration-500"
            >
              <p className="text-foreground leading-relaxed italic">
                “{t.quote}”
              </p>

              <div className="mt-8">
                <p className="text-foreground tracking-wide">
                  {t.name}
                </p>

                <p className="text-sm text-primary mt-1 tracking-[0.2em] uppercase">
                  {t.event}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}