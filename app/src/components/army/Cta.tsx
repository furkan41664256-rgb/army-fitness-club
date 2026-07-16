import { Link } from "@tanstack/react-router";
import { Reveal } from "./ui/Reveal";
import { Magnetic } from "./ui/Magnetic";
import { Icon } from "./Icon";

export function Cta() {
  return (
    <section className="relative overflow-hidden py-32 md:py-44">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-25"
        style={{ backgroundImage: "url(/assets/plate-1.jpg)" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-ink/80" aria-hidden />
      <div className="grid-bg radial-fade absolute inset-0 opacity-30" aria-hidden />
      <div className="blob h-72 w-72 bg-signal/20 animate-float" style={{ top: "10%", left: "8%" }} aria-hidden />
      <div className="blob h-80 w-80 bg-mint/10 animate-float" style={{ bottom: "5%", right: "6%", animationDelay: "1.5s" }} aria-hidden />

      <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
        <Reveal>
          <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-tighter md:text-7xl lg:text-8xl">
            Ready to change <br />
            <span className="text-gradient">your life?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-md text-text-dim">
            Your first session is on us. Walk in, get assessed, and start training like a soldier.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-5">
            {/* pulsating CTA (bespoke) */}
            <Magnetic strength={0.25}>
              <Link
                to="/membership"
                className="pulse-ring inline-flex items-center gap-2.5 rounded-full bg-signal px-8 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-ink transition hover:brightness-110"
              >
                Become a Member
                <Icon name="ArrowRight" size={15} />
              </Link>
            </Magnetic>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-4 font-mono text-xs font-semibold uppercase tracking-widest text-white/85 transition hover:border-signal/60 hover:text-signal"
            >
              Book Free Trial
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
