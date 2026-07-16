import { motion, useScroll, useSpring } from "motion/react";

/** Slim neon scroll-progress bar pinned to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[9997] h-[3px] w-full origin-left bg-gradient-to-r from-signal via-mint to-signal"
    />
  );
}
