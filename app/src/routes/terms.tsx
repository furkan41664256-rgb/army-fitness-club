import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { club } from "../lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club üyelik şartları ve koşulları, Mersin." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero eyebrow="Yasal" title="Şartlar ve Koşullar" />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-text-faint">
            Son güncelleme: Temmuz 2026
          </p>
          <div className="prose-army mt-8 space-y-6">
            <p>{club.name}'a üye olarak aşağıdaki şartları kabul edersiniz.</p>
            <h2 className="font-display text-xl font-bold">Üyelik</h2>
            <p>Aylık üyelikler 15 gün önceden bildirimle iptal edilebilir. Üç aylık ve yıllık planlar süresinin sonuna kadar geçerlidir ve seyahat, hastalık veya sakatlık için yılda 30 güne kadar dondurulabilir.</p>
            <h2 className="font-display text-xl font-bold">Davranış</h2>
            <p>Üyeler, personelin talimatlarına uymak, ekipmanı güvenli kullanmak ve diğer üyelere saygı göstermekle yükümlüdür. Başkalarını tehlikeye atan davranışlarda üyeliği askıya alma hakkımızı saklı tutarız.</p>
            <h2 className="font-display text-xl font-bold">Sağlık</h2>
            <p>Herhangi bir egzersiz programına başlamadan önce bir doktora danışmak sizin sorumluluğunuzdadır. Antrenman kendi riskinizle yapılır.</p>
            <h2 className="font-display text-xl font-bold">Ödemeler</h2>
            <p>Ücretler peşin tahsil edilir. Fiyatlar Türk Lirası cinsindendir ve yenileyen üyeler için 30 gün önceden bildirimle güncellenebilir.</p>
            <h2 className="font-display text-xl font-bold">İletişim</h2>
            <p>Bu şartlar hakkında sorularınız mı var? Bize {club.email} veya {club.phone} adresinden ulaşın.</p>
          </div>
        </div>
      </section>
    </>
  );
}
