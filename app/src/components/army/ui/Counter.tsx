import { useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

/** Count-up number, triggered when scrolled into view. Falls back to the final value
 *  after a timeout (screenshot-safe) and renders static for reduced-motion. */
export function Counter({
  to,
  suffix = "",
  duration = 1900,
  className,
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (reduce) {
      setVal(to);
      return;
    }
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * to));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to, duration]);

  // Safety: reveal final value even without a scroll trigger.
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setVal(to), 2600);
    return () => clearTimeout(t);
  }, [to, reduce]);

  return (
    <span ref={ref} className={className}>
      {val.toLocaleString("tr-TR")}
      {suffix}
    </span>
  );
}
