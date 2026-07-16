import { Link } from "@tanstack/react-router";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./Icon";
import { programs } from "../../lib/site";
import { cn } from "../../lib/utils";

export function Programs() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
            Pick your <span className="text-signal-gradient">mission</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => (
            <Reveal key={p.name} delay={(i % 4) * 0.05}>
              <Link
                to="/classes"
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-2/40 p-6 transition-all duration-300 hover:border-signal/40 hover:bg-ink-2"
              >
                {p.tag && (
                  <span
                    className={cn(
                      "absolute right-4 top-4 font-mono text-[9px] uppercase tracking-widest",
                      p.tag === "Popular" ? "text-signal" : "text-white/40",
                    )}
                  >
                    {p.tag}
                  </span>
                )}
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-signal/10 text-signal transition-colors duration-300 group-hover:bg-signal group-hover:text-ink">
                  <Icon name={p.icon} size={22} />
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-dim">{p.desc}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-white/40 transition-colors group-hover:text-signal">
                  Start program
                  <Icon name="ArrowRight" size={13} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
