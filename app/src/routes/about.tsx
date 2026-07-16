import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Reveal } from "../components/army/ui/Reveal";
import { Stats } from "../components/army/Stats";
import { Cta } from "../components/army/Cta";
import { Icon } from "../components/army/Icon";

const values = [
  { icon: "ShieldCheck", title: "Disiplin", desc: "Sonuçların kaçınılmaz olması için formda, tutarlılıkta ve standartlarda çizgiyi koruyoruz." },
  { icon: "Users", title: "Topluluk", desc: "Bir tim, bir kalabalık değil. Üyeler birbirini motive eder ve her başarıyı kutlar." },
  { icon: "Trophy", title: "Mükemmellik", desc: "Premium ekipman, sertifikalı antrenörler ve her gün pırıl pırıl bir salon." },
  { icon: "Target", title: "Sonuç", desc: "InBody taramaları ve takipli programlar, çabayı ölçülebilir ilerlemeye dönüştürür." },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club, Mersin'in lüks antrenman tesisidir. Disiplin, topluluk ve ölçülebilir sonuçlar üzerine inşa edildi." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      <PageHero eyebrow="Hakkımızda" title={<>Ortalamayı reddedenler için <span className="text-gradient">inşa edildi</span></>}>
        Army Fitness Club, Mersin, Türkiye'de bir premium antrenman tesisidir. Özel kuvvetler disiplinini beş yıldızlı misafirperverlik ve parayla satın alınabilecek en iyi ekipmanla birleştiririz.
      </PageHero>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.4em] text-signal">Misyonumuz</p>
                <h2 className="font-display text-3xl font-extrabold tracking-tighter md:text-5xl">
                  Güç bir disiplindir, bir varış noktası değil
                </h2>
                <div className="mt-6 space-y-4 text-text-dim">
                  <p>Army Fitness Club, basit bir inanç üzerine kuruldu: askeri antrenmanın yapısını, hesabını ve yoğunluğunu, lüks bir otel gibi hissettiren bir mekanda sunmak.</p>
                  <p>İlk squat rackımızdan InBody analiz laboratuvarımıza kadar her detay, sizi daha güçlü, daha hızlı ve daha tutarlı yapmak için tasarlandı. Numara yok. Kalabalık salon yok. Sadece işe yarayan koçluk.</p>
                </div>
                <Link to="/contact" className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-signal">
                  Kulübü ziyaret et <Icon name="ArrowRight" size={14} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10">
                <img src="/assets/equipment-strength.jpg" alt="Army Fitness Club salonu" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <Stats />

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tighter md:text-5xl">Ne için duruyoruz</h2>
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
