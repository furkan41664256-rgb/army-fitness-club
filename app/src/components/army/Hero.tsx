import { Link } from "@tanstack/react-router";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useEffect, useRef } from "react";
import { HeroHeadline } from "./ui/HeroHeadline";
import { Magnetic } from "./ui/Magnetic";
import { Icon } from "./Icon";
import { ClientOnly } from "./ui/ClientOnly";

const FRAME_COUNT = 60;

/** Scroll-scrubbed canvas: plays the hero film frame-by-frame as the user scrolls.
 *  Stays transparent until frames load (the parallax image underneath is the always-on baseline). */
function HeroScrub({ sectionRef }: { sectionRef: React.RefObject<HTMLElement | null> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    const resize = () => {
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const frames: HTMLImageElement[] = [];
    let loaded = 0;
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = `/frames/hero/frame_${String(i).padStart(3, "0")}.jpg`;
      img.onload = () => {
        loaded++;
      };
      frames.push(img);
    }

    const drawCover = (img: HTMLImageElement) => {
      const s = Math.max(W / img.naturalWidth, H / img.naturalHeight);
      const w = img.naturalWidth * s;
      const h = img.naturalHeight * s;
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h);
    };

    let lastIdx = -2;
    let raf = 0;
    const loop = () => {
      const sec = sectionRef.current;
      if (sec && loaded > 0) {
        const rect = sec.getBoundingClientRect();
        const total = sec.offsetHeight - window.innerHeight;
        const p = total > 0 ? Math.max(0, Math.min(1, -rect.top / total)) : 0;
        const idx = Math.min(FRAME_COUNT - 1, Math.floor(p * (FRAME_COUNT - 1)));
        if (idx !== lastIdx) {
          const f = frames[idx];
          if (f && f.complete && f.naturalWidth > 0) {
            drawCover(f);
            lastIdx = idx;
          } else {
            // nearest loaded frame
            for (let d = 0; d < FRAME_COUNT; d++) {
              const a = idx - d;
              const b = idx + d;
              const cand = a >= 0 ? frames[a] : b < FRAME_COUNT ? frames[b] : null;
              if (cand && cand.complete && cand.naturalWidth > 0) {
                drawCover(cand);
                lastIdx = idx;
                break;
              }
            }
          }
        }
      }
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduce, sectionRef]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={sectionRef} className="relative min-h-[180vh]">
      <div className="sticky top-0 flex h-dvh flex-col justify-end overflow-hidden">
        {/* baseline parallax image (always visible, SSR-safe) */}
        <motion.img
          src="/assets/hero-a.jpg"
          alt="Athlete mid-deadlift in a neon-lit gym"
          style={{ scale: imgScale, y: imgY }}
          className="absolute inset-0 h-full w-full object-cover"
          loading="eager"
        />
        {/* scrub enhancement */}
        <ClientOnly>
          <HeroScrub sectionRef={sectionRef} />
        </ClientOnly>

        {/* overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-transparent to-transparent" />

        {/* content */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 lg:px-8 lg:pb-28"
        >
          <h1 className="font-display text-[15vw] font-extrabold leading-[0.86] tracking-tighter sm:text-7xl md:text-8xl lg:text-[8.5rem]">
            <HeroHeadline text="TRAIN LIKE" />
            <HeroHeadline text="A SOLDIER." delay={0.12} className="text-gradient block" />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-7 max-w-md font-display text-lg text-white/80 sm:text-xl"
          >
            Strength. Discipline. Transformation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            {/* CTA 1 — magnetic corner-bracket (bespoke) */}
            <Magnetic strength={0.3}>
              <Link
                to="/membership"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-signal px-7 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-ink transition hover:shadow-[0_0_40px_rgba(0,230,118,0.45)]"
              >
                <span className="relative z-10">Become a Member</span>
                <Icon name="ArrowRight" size={15} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="pointer-events-none absolute inset-2 rounded-full border border-transparent transition-all duration-300 group-hover:inset-1 group-hover:border-ink/25" />
              </Link>
            </Magnetic>

            {/* CTA 2 — arrow travels a drawn path (bespoke) */}
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 py-2 font-mono text-xs uppercase tracking-widest text-white/80 transition hover:text-white"
            >
              Book Free Trial
              <svg width="34" height="12" viewBox="0 0 34 12" fill="none" className="overflow-visible">
                <path
                  d="M0 6 H30"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="transition-all duration-300 group-hover:stroke-signal"
                  strokeDasharray="30 30"
                  strokeDashoffset="0"
                />
                <path
                  d="M25 1 L31 6 L25 11"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  className="transition-all duration-300 group-hover:stroke-signal group-hover:translate-x-1"
                />
              </svg>
            </Link>
          </motion.div>
        </motion.div>

        {/* scroll affordance */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/60"
          >
            <Icon name="ChevronDown" size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
