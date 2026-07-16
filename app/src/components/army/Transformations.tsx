import { useState } from "react";
import { Reveal } from "./ui/Reveal";
import { transformations } from "../../lib/site";

/** Önce/Sonra karşılaştırma kaydırıcısı. */
function BeforeAfter({ src }: { src: string }) {
  const [pos, setPos] = useState(52);
  return (
    <div className="relative aspect-[4/5] w-full select-none overflow-hidden rounded-2xl border border-white/10">
      <img
        src={src}
        alt="Dönüşüm öncesi"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: "grayscale(1) brightness(0.42) contrast(0.9)" }}
      />
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      >
        <img
          src={src}
          alt="Dönüşüm sonrası"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/70">
        Önce
      </span>
      <span className="absolute right-3 top-3 rounded-full bg-signal/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-signal">
        Sonra
      </span>

      <div
        className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-signal"
        style={{ left: `${pos}%` }}
      >
        <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-signal text-ink">
          ⇄
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Önce ve sonrayı gör"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

export function Transformations() {
  const [featured, ...rest] = transformations;
  return (
    <section className="relative py-24 md:py-32">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: "url(/assets/plate-2.jpg)" }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-ink/80" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <h2 className="max-w-2xl font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
            Dönüşüm hikayeleri
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal>
            <BeforeAfter src={featured.image} />
          </Reveal>

          <div className="flex flex-col justify-center">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { v: featured.lost, l: "Verilen kilo" },
                  { v: featured.fat, l: "Vücut yağı" },
                  { v: featured.muscle, l: "Kazanılan kas" },
                ].map((m) => (
                  <div key={m.l} className="rounded-xl border border-white/10 bg-ink-2/50 p-4">
                    <div className="font-display text-2xl font-extrabold text-signal-gradient">{m.v}</div>
                    <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      {m.l}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <blockquote className="mt-6 font-display text-xl leading-snug text-white/90">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-text-dim">
                {featured.name} · {featured.weeks} hafta
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {rest.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div className="flex gap-5 rounded-2xl border border-white/10 bg-ink-2/40 p-5">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  className="h-28 w-24 shrink-0 rounded-xl object-cover"
                />
                <div className="flex flex-col justify-center">
                  <div className="flex flex-wrap gap-4">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      {t.lost} verdi
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      Yağ {t.fat}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      Kas {t.muscle}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">&ldquo;{t.quote}&rdquo;</p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-widest text-signal">
                    {t.name} · {t.weeks} hafta
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
