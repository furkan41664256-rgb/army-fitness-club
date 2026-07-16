import { motion, useAnimationControls, useReducedMotion } from "motion/react";
import { useEffect, useLayoutEffect, type JSX } from "react";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Masked, per-word headline reveal. SSR renders the text fully visible
 * (no-JS / screenshot safe); on the client a layout effect hides then
 * staggers the words up into view. Reduced motion skips the mask.
 */
export function HeroHeadline({
  text,
  className,
  wordClassName,
  delay = 0,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const controls = useAnimationControls();
  const words = text.split(" ");

  useIsoLayoutEffect(() => {
    if (reduce) {
      controls.set({ y: "0%" });
      return;
    }
    controls.set({ y: "110%" });
    const t = setTimeout(() => {
      controls.start({ y: "0%" });
    }, 80);
    return () => clearTimeout(t);
  }, [reduce, controls]);

  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <span
          key={i}
          aria-hidden
          className="inline-flex overflow-hidden align-bottom"
          style={{ marginRight: "0.22em", paddingBottom: "0.08em" }}
        >
          <motion.span
            className={wordClassName}
            initial={false}
            animate={controls}
            transition={{
              duration: 0.75,
              delay: 0.18 + delay + i * 0.085,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ display: "inline-block", willChange: "transform" }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export type { JSX };
