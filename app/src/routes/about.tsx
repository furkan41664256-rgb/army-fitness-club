import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Reveal } from "../components/army/ui/Reveal";
import { Stats } from "../components/army/Stats";
import { Cta } from "../components/army/Cta";
import { Icon } from "../components/army/Icon";

const values = [
  { icon: "ShieldCheck", title: "Discipline", desc: "We hold the line on form, consistency and standards so results are inevitable." },
  { icon: "Users", title: "Community", desc: "A unit, not a crowd. Members push each other and celebrate every win." },
  { icon: "Trophy", title: "Excellence", desc: "Premium equipment, certified coaches and a spotless floor, every single day." },
  { icon: "Target", title: "Results", desc: "InBody scans and tracked programming turn effort into measurable progress." },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club is Mersin's luxury training facility. Built on discipline, community and measurable results." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="About" title={<>Built for those who refuse <span className="text-gradient">average</span></>}>
        Army Fitness Club is a premium training facility in Mersin, Turkey. We blend special-forces discipline with five-star hospitality and the best equipment money can buy.
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">Our mission</p>
                <h2 className="font-display text-3xl font-extrabold tracking-tighter md:text-5xl">
                  Strength is a discipline, not a destination
                </h2>
                <div className="mt-6 space-y-4 text-text-dim">
                  <p>Army Fitness Club was founded on a simple belief: that the structure, accountability and intensity of military training can be delivered inside a space that feels like a luxury hotel.</p>
                  <p>From our first squat rack to our InBody analysis lab, every detail is engineered to make you stronger, faster and more consistent. No gimmicks. No crowded floors. Just coaching that works.</p>
                </div>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
                  Visit the club <Icon name="ArrowRight" size={14} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <img src="/assets/equipment-strength.jpg" alt="Army Fitness Club floor" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tighter md:text-5xl">What we stand for</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 4) * 0.07}>
                <div className="glass glow-border h-full rounded-2xl p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-signal/10 text-signal">
                    <Icon name={v.icon} size={22} />
                  </div>
                  <h3 className="font-display text-lg font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-dim">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
