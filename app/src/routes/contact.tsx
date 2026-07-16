import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Contact } from "../components/army/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Mersin Army Fitness Club ile iletişime geçin. Ücretsiz deneme ayırın, üyelik hakkında bilgi alın veya Mezitli'de bizi ziyaret edin." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="İletişim" title="Bizimle antrenman yap">
        Ücretsiz denemeni ayırt, üyelik hakkında sor veya Mezitli, Mersin'de bizi ziyaret et.
      </PageHero>
      <Contact />
    </>
  );
}
