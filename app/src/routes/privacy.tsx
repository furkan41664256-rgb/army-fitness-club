import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { club } from "../lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club Gizlilik Politikası, Mersin." },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <>
      <PageHero eyebrow="Yasal" title="Gizlilik Politikası" />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-text-faint">
            Son güncelleme: Temmuz 2026
          </p>
          <div className="prose-army mt-8 space-y-6">
            <p>{club.name} ("biz"), gizliliğinize saygı duyar. Bu politika hangi verileri topladığımızı ve nasıl kullandığımızı açıklar.</p>
            <h2 className="font-display text-xl font-bold">Topladığımız bilgiler</h2>
            <p>Bir form gönderdiğinizde (iletişim, ücretsiz deneme, bülten), sağladığınız ad, e-posta, telefon ve mesajı toplarız. Reklam için üçüncü taraf takip çerezleri kullanmıyoruz.</p>
            <h2 className="font-display text-xl font-bold">Nasıl kullanıyoruz</h2>
            <p>Bilgilerinizi yalnızca sorularınıza yanıt vermek, deneme seansları planlamak ve talep ettiğiniz üyelik güncellemelerini göndermek için kullanırız. Verilerinizi asla satmayız.</p>
            <h2 className="font-display text-xl font-bold">Depolama</h2>
            <p>Gönderimler, barındırma sağlayıcımızda güvenli şekilde saklanır ve yalnızca size hizmet etmek için gerekli olduğu süre boyunca tutulur. İstediğiniz zaman silme talep edebilirsiniz.</p>
            <h2 className="font-display text-xl font-bold">Haklarınız</h2>
            <p>İlgili yasa kapsamında kişisel verilerinize erişebilir, düzeltebilir veya silebilirsiniz. Bunun için {club.email} adresine yazın.</p>
            <h2 className="font-display text-xl font-bold">İletişim</h2>
            <p>Bu politika hakkında sorularınız mı var? Bize {club.email} veya {club.phone} adresinden ulaşın.</p>
          </div>
        </div>
      </section>
    </>
  );
}
