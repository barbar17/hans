"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="bg-background py-24 w-full">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-20 max-w-3xl">
          <h2 className="font-heading text-5xl md:text-6xl text-foreground leading-tight">
            Let’s create
            <br />
            something timeless
          </h2>

          <p className="mt-8 text-muted leading-relaxed">
            If our work resonates with you, we would be honored to hear your
            story. Every collaboration begins with a conversation.
          </p>
        </div>

        {/* FORM */}
        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1 }}
          className="grid gap-8"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="
              bg-surface
              border border-primary/10
              px-6 py-4
              text-foreground
              placeholder:text-muted
              focus:outline-none
              focus:border-primary/40
              transition            "
          />

          <input
            type="email"
            placeholder="Your Email"
            className="
              bg-surface
              border border-primary/10
              px-6 py-4
              text-foreground
              placeholder:text-muted
              focus:outline-none
              focus:border-primary/40
              transition
            "
          />

          <textarea
            placeholder="Tell us about your story..."
            rows={6}
            className="
              bg-surface
              border border-primary/10
              px-6 py-4
              text-foreground
              placeholder:text-muted
              focus:outline-none
              focus:border-primary/40
              transition
              resize-none
            "
          />

          <button
            type="submit"
            className="
              mt-4
              group
              flex items-center gap-4
              text-foreground
              hover:text-primary
              transition-colors
              duration-500
            "
          >
            <span className="tracking-[0.25em] uppercase text-sm cursor-pointer">
              Send Inquiry
            </span>

            <span className="group-hover:translate-x-1 transition-transform duration-300">
              →
            </span>
          </button>
        </motion.form>

        {/* CONTACT DETAILS */}
        <div className="mt-20 grid md:grid-cols-3 gap-10 text-sm text-muted">

          {/* PHONE */}
          <div className="space-y-2">
            <p className="text-primary tracking-[0.25em] uppercase text-xs">
              Phone
            </p>
            <p className="text-foreground">+62 812 3456 7890</p>
            <p className="text-muted">Available during bussiness hours</p>
          </div>

          {/* ADDRESS */}
          <div className="space-y-2">
            <p className="text-primary tracking-[0.25em] uppercase text-xs">
              Location
            </p>
            <p className="text-foreground">
              Lampung, Indonesia
              <br />
              Available across Indonesia
            </p>
          </div>

          {/* SOCIAL */}
          <div className="space-y-2">
            <p className="text-primary tracking-[0.25em] uppercase text-xs">
              Social
            </p>

            <div className="flex gap-6 text-foreground">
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
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}