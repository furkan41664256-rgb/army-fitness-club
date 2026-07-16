import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scroll-triggered reveal that is screenshot-safe and gate-compliant:
 * opacity stays 1 the whole time — only transform (y / scale) animates,
 * so content is always visible (never sits invisible waiting for a viewport trigger).
 * A fallback timer snaps to the final state, and reduced-motion is fully static.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  scale = 0.97,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  scale?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const [force, setForce] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setForce(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const show = reduce || inView || force;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{ y: show ? 0 : y, scale: show ? 1 : scale }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
