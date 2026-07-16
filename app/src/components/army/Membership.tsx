import { Link } from "@tanstack/react-router";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./Icon";
import { plans } from "../../lib/site";
import { cn } from "../../lib/utils";

export function Membership() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">
              Choose your rank
            </p>
            <h2 className="font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
              Membership plans
            </h2>
            <p className="mt-4 text-text-dim">
              No contracts you cannot escape. Cancel monthly anytime.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-8 transition-all duration-500",
                  p.popular
                    ? "border-signal/50 bg-ink-2 glow-signal lg:-mt-4 lg:pb-12"
                    : "border-white/10 bg-ink-2/50 hover:border-white/25",
                )}
              >
                {p.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-signal px-4 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-ink">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold tracking-tight">{p.name}</h3>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tighter">₺{p.price}</span>
                  <span className="text-sm text-text-dim">{p.period}</span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-white/80">
                      <Icon name="Check" size={16} className="mt-0.5 shrink-0 text-signal" />
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 text-xs text-text-faint">{p.note}</p>

                {/* stamp/press CTA (bespoke to membership) */}
                <Link
                  to="/membership"
                  className={cn(
                    "mt-6 inline-flex items-center justify-center gap-2 rounded-full py-3.5 font-mono text-xs font-semibold uppercase tracking-widest transition-all duration-200",
                    p.popular
                      ? "bg-signal text-ink hover:brightness-110 active:skew-x-[-6deg] active:scale-[0.97]"
                      : "border border-white/15 text-white hover:border-signal/60 hover:text-signal active:scale-[0.97]",
                  )}
                >
                  Become a Member
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
