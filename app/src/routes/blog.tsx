import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Reveal } from "../components/army/ui/Reveal";
import { Icon } from "../components/army/Icon";
import { blogPosts } from "../lib/site";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Training, nutrition and strength insights from the coaches at Army Fitness Club Mersin." },
    ],
  }),
  component: Blog,
});

function Blog() {
  return (
    <>
      <PageHero eyebrow="Blog" title="Field notes">
        Training, nutrition and strength insights from the Army coaching team.
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 2) * 0.08}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-2/40">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-widest text-text-faint">
                      <span>{new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
                      <span>·</span>
                      <span>{post.read} read</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold leading-tight tracking-tight">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-text-dim">{post.excerpt}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-signal">
                      Read article <Icon name="ArrowRight" size={13} />
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
