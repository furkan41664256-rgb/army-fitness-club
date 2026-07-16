import { Reveal } from "./ui/Reveal";
import { Marquee } from "./ui/Marquee";
import { Icon } from "./Icon";
import { reviews, reviewSummary } from "../../lib/site";
import { cn } from "../../lib/utils";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-signal">
      {Array.from({ length: 5 }).map((_, i) => (
        <Icon
          key={i}
          name="Star"
          size={14}
          className={cn(i < rating ? "text-signal" : "text-white/15")}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section className="relative overflow-hidden border-y border-white/8 bg-ink-2 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <Reveal>
            <div className="flex items-center gap-6">
              <div className="font-display text-7xl font-extrabold tracking-tighter text-signal-gradient">
                {reviewSummary.average}
              </div>
              <div>
                <Stars rating={5} />
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-text-dim">
                Based on {reviewSummary.count} reviews
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-text-dim md:ml-auto md:text-right">
              Real members, real progress. Here is what the unit says about training at Army.
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={0.1}>
        <div className="mt-14">
          <Marquee pauseOnHover>
            {reviews.map((r, i) => (
              <figure
                key={i}
                className="flex w-[20rem] shrink-0 flex-col gap-4 rounded-2xl border border-white/10 bg-ink/60 p-6"
              >
                <Stars rating={r.rating} />
                <blockquote className="text-sm leading-relaxed text-white/85">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex items-center gap-3 border-t border-white/8 pt-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-signal/15 font-display text-sm font-bold text-signal">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{r.name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      {r.role}
                    </div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </Marquee>
        </div>
      </Reveal>
    </section>
  );
}
