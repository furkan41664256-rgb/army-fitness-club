import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Membership } from "../components/army/Membership";
import { Faq } from "../components/army/Faq";
import { Cta } from "../components/army/Cta";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Mersin Army Fitness Club üyelik planları. Aylık, 3 aylık ve yıllık seçenekler; kişisel antrenman seansları, vücut analizi ve beslenme desteği ile." },
    ],
  }),
  component: MembershipPage,
});

function MembershipPage() {
  return (
    <>
      <PageHero eyebrow="Üyelik" title="Rütbeni seç">
        Şeffaf fiyatlandırma. Gizli ücret yok. İstediğin zaman iptal et veya yıllık fiyatı sabitle.
      </PageHero>
      <Membership />
      <Faq />
      <Cta />
    </>
  );
}
