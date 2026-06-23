import { Variants } from "motion";

const baseVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
    },
  },
};

const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const logoVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.98,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export const fadeUp = {
  variants: baseVariants,
  initial: "hidden",
  whileInView: "show",
};

export const fadeUpLogo = {
  variants: logoVariants,
  initial: "hidden",
  whileInView: "show",
};

export const fadeUpItem = {
  variants: itemVariants,
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.2 },
};
