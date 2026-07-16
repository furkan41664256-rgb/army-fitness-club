import { Tilt } from "./ui/Tilt";
import { Reveal } from "./ui/Reveal";
import { Icon } from "./Icon";
import { whyChoose } from "../../lib/site";

export function WhyChoose() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <h2 className="max-w-3xl font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
            Askerler neden <span className="text-signal-gradient">Army</span> seçer
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.06}>
              <Tilt className="h-full" intensity={6}>
                <div className="glass glow-border group h-full rounded-2xl p-6">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-signal/10 text-signal transition-colors duration-300 group-hover:bg-signal group-hover:text-ink">
                    <Icon name={item.icon} size={20} />
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-dim">
                    {item.desc}
                  </p>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
