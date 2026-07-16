import { AnimatePresence, motion } from "motion/react";
import { useState, type MouseEvent } from "react";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./Icon";
import { gallery } from "../../lib/site";
import { cn } from "../../lib/utils";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);
  const current = active === null ? null : gallery[active];

  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <h2 className="font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
            Kulübün içinden
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl border border-white/10",
                  i % 5 === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square",
                )}
              >
                <img
                  src={g.image}
                  alt={g.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/80 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="font-mono text-xs uppercase tracking-widest text-white">
                    {g.title}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md"
          >
            <button
              aria-label="Kapat"
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
            >
              <Icon name="X" size={18} />
            </button>
            <button
              aria-label="Önceki"
              onClick={(e: MouseEvent) => {
                e.stopPropagation();
                setActive((p) => (p === null ? 0 : (p - 1 + gallery.length) % gallery.length));
              }}
              className="absolute left-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
            >
              <Icon name="ChevronDown" size={18} className="rotate-90" />
            </button>
            <motion.figure
              key={active}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e: MouseEvent) => e.stopPropagation()}
              className="max-h-[82vh] max-w-4xl overflow-hidden rounded-2xl"
            >
              <img src={current.image} alt={current.title} className="max-h-[82vh] w-auto object-contain" />
              <figcaption className="bg-ink-2 px-4 py-3 text-center font-mono text-xs uppercase tracking-widest text-text-dim">
                {current.title}
              </figcaption>
            </motion.figure>
            <button
              aria-label="Sonraki"
              onClick={(e: MouseEvent) => {
                e.stopPropagation();
                setActive((p) => (p === null ? 0 : (p + 1) % gallery.length));
              }}
              className="absolute right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white"
            >
              <Icon name="ChevronDown" size={18} className="-rotate-90" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
