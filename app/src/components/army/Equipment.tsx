import { Link } from "@tanstack/react-router";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./Icon";
import { equipment } from "../../lib/site";

export function Equipment() {
  return (
    <section className="relative border-y border-white/8 bg-ink-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">
                The arsenal
              </p>
              <h2 className="max-w-xl font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
                Equipment built for war
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm text-text-dim">
              Five zones. Twenty-plus commercial-grade machines. Zero queues, ever.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4">
            {equipment.map((e, i) => (
              <article
                key={e.name}
                className="group relative aspect-[4/5] w-[78vw] max-w-sm shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 sm:w-[58vw] lg:w-[26rem]"
              >
                <img
                  src={e.image}
                  alt={e.name}
                  loading={i < 2 ? "eager" : "lazy"}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <span className="mb-2 font-mono text-[10px] uppercase tracking-[0.3em] text-signal">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl font-bold tracking-tight">{e.name}</h3>
                  <p className="mt-1.5 text-sm text-text-dim">{e.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        {/* row-band CTA — shears/shifts on hover (bespoke) */}
        <Reveal delay={0.05}>
          <Link
            to="/classes"
            className="group mt-6 flex items-center justify-between border-t border-white/10 pt-6"
          >
            <span className="font-display text-xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-2">
              Explore the full floor
            </span>
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal transition-transform duration-300 group-hover:translate-x-1">
              View classes
              <Icon name="ArrowRight" size={15} />
            </span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
