import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

/** Premium yükleme ekranı: siyah zemin, pulslu Army logosu, yüzde sayacı, yumuşak çıkış. Oturum başına bir kez gösterilir. */
export function Loader() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem("army_loaded")) {
      setPct(100);
      setDone(true);
      return;
    }
    let p = 0;
    const iv = setInterval(() => {
      p = Math.min(100, p + Math.random() * 15 + 7);
      setPct(Math.round(p));
      if (p >= 100) {
        clearInterval(iv);
        setTimeout(() => {
          setDone(true);
          sessionStorage.setItem("army_loaded", "1");
        }, 380);
      }
    }, 110);
    return () => clearInterval(iv);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
        >
          <motion.div
            animate={reduce ? undefined : { scale: [1, 1.08, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="pulse-ring rounded-2xl"
          >
            <Logo className="h-14 w-14" />
          </motion.div>
          <div className="mt-9 font-mono text-sm tabular-nums tracking-widest text-signal">
            {String(pct).padStart(3, "0")}%
          </div>
          <div className="mt-4 h-px w-44 overflow-hidden bg-white/10">
            <motion.div
              className="h-full bg-signal"
              animate={{ width: `${pct}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.4em] text-white/30">
            Army Fitness Club
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
