import { Reveal } from "./ui/Reveal";
import { Icon } from "./Icon";
import { Magnetic } from "./ui/Magnetic";
import { instagram, club } from "../../lib/site";

export function InstagramFeed() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div>
              <h2 className="font-display text-4xl font-extrabold tracking-tighter md:text-6xl">
                Sahadan
              </h2>
              <p className="mt-3 text-text-dim">Instagram'da {club.instagramHandle}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Magnetic strength={0.3}>
              <a
                href={club.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 px-6 py-3 font-mono text-xs uppercase tracking-widest text-white transition hover:border-signal/60 hover:text-signal"
              >
                <Icon name="Instagram" size={16} className="text-signal" />
                Takip Et
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="mt-12 columns-2 gap-4 md:columns-3 lg:columns-4 [&>a]:mb-4">
            {instagram.map((post, i) => (
              <a
                key={i}
                href={club.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block break-inside-avoid overflow-hidden rounded-xl border border-white/8"
              >
                <img
                  src={post.image}
                  alt="Instagram gönderisi"
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-ink/90 via-ink/10 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Icon name="Instagram" size={18} className="ml-auto text-white" />
                  <span className="flex items-center gap-1.5 font-mono text-xs text-white">
                    <Icon name="Heart" size={14} className="text-signal" />
                    {post.likes.toLocaleString("tr-TR")}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
