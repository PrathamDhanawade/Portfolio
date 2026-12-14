"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import { useRef } from "react";

interface RevealProps extends HTMLMotionProps<"div"> {
  delay?: number;
  y?: number;
}

/**
 * Fades + lifts children into view once. Reduced motion is handled by MotionConfig.
 * The finished `transform: none` is cleared: glass treats any inline transform as movement and
 * would picture the page again on every scroll frame.
 */
export function Reveal({ delay = 0, y = 18, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <motion.div
      ref={ref}
      onAnimationComplete={() => ref.current?.style.removeProperty("transform")}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
