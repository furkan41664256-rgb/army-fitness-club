import { Link } from "@tanstack/react-router";
import { Reveal } from "./ui/Reveal";
import { Tilt } from "./ui/Tilt";
import { Icon } from "./Icon";
import { trainers, club } from "../../lib/site";

export function Trainers() {
  return (
    <section className="relative border-y border-white/8 bg-ink-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">
                Your unit
              </p>
              <h2 className="font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
                Coaches who lead
              </h2>
            </div>
            <Link
              to="/trainers"
              className="font-mono text-xs uppercase tracking-widest text-white/60 transition hover:text-signal"
            >
              Meet the team →
            </Link>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t, i) => (
            <Reveal key={t.name} delay={(i % 4) * 0.07}>
              <Tilt className="h-full" intensity={5}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-ink/40 p-6 text-center transition-colors duration-300 hover:border-signal/40">
                  <div className="relative mx-auto h-32 w-32 overflow-hidden rounded-full ring-1 ring-white/15">
                    <img
                      src={t.image}
                      alt={t.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold tracking-tight">{t.name}</h3>
                  <p className="text-sm text-signal">{t.role}</p>

                  <div className="mt-5 grid grid-cols-2 gap-2 border-y border-white/8 py-4 text-left">
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-text-faint">Experience</span>
                      <p className="text-sm font-semibold">{t.exp}</p>
                    </div>
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-text-faint">Certified</span>
                      <p className="text-xs font-medium leading-tight">{t.certs}</p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap justify-center gap-1.5">
                    {t.specialties.map((s) => (
                      <span key={s} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-text-dim">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-center gap-3">
                    <a
                      href={club.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.name} on Instagram`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 text-white/60 transition hover:border-signal/60 hover:text-signal"
                    >
                      <Icon name="Instagram" size={14} />
                    </a>
                    {/* circular badge CTA — spins on hover (bespoke) */}
                    <Link
                      to="/trainers"
                      className="group/btn flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/70 transition hover:text-signal"
                    >
                      Profile
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-signal/40 transition-transform duration-500 group-hover/btn:rotate-[270deg]">
                        <Icon name="ArrowRight" size={12} className="text-signal" />
                      </span>
                    </Link>
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
