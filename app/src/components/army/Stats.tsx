import { Counter } from "./ui/Counter";
import { Reveal } from "./ui/Reveal";
import { stats } from "../../lib/site";

export function Stats() {
  return (
    <section className="relative border-y border-white/8 bg-ink-2 py-20 md:py-28">
      <div className="grid-bg radial-fade absolute inset-0 opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <p className="mb-12 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">
            By the numbers
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="border-l border-white/10 pl-5">
                <div className="font-display text-5xl font-extrabold tracking-tighter text-white md:text-6xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase tracking-widest text-text-dim">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
