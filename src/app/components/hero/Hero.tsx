"use client";
import { FaLongArrowAltDown } from "react-icons/fa";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { animations } from "../../animation/animations";

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 50]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-background">
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-cover bg-center"
      />
      <div className="relative z-10 h-full flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://placehold.co/1920x1080/png?text=HERO-1920x1080')",
          }}
        />
        <div className="absolute inset-0 bg-black/40" />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex h-full flex-col items-center justify-center text-center"
        >
          <motion.div
            {...animations.fadeUp}
            className="text-xs uppercase tracking-[0.3em] text-white/70"
          >
            Lampung — Since 2009
          </motion.div>

          <div className="text-center">
            <motion.h1
              {...animations.fadeUpLogo}
              className="font-heading text-white text-[clamp(4rem,10vw,9rem)] leading-none tracking-wide"
            >
              HANS
            </motion.h1>

            <motion.h2
              {...animations.fadeUp}
              className="font-heading text-white text-[clamp(2rem,5vw,4rem)] tracking-wide"
            >
              PHOTOGRAPHY
            </motion.h2>

            <motion.p
              {...animations.fadeUp}
              className="mt-4 text-white text-xs md:text-sm uppercase tracking-[0.25em]"
            >
              WEDDINGS • PORTRAITS • GRADUATIONS • EVENTS
            </motion.p>
          </div>
        </motion.div>

        <motion.p style={{ opacity, y }} className="absolute flex flex-col items-center justify-center text-white/70 gap-0.5 bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.25em]">
          Scroll
          <FaLongArrowAltDown />
        </motion.p>
      </div>
    </section >
  )
}

export default Hero