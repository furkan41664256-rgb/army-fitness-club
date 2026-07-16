import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Reviews } from "../components/army/Reviews";
import { Transformations } from "../components/army/Transformations";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club Mersin yorumları. 480+ üye tarafından 4.9 puan. Gerçek dönüşüm hikayeleri ve üye yorumları." },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Yorumlar" title="Timin güvendiği">
        Yüzlerce üye bedenlerini ve yaşamlarını Army'de dönüştürdü. İşte dedikleri.
      </PageHero>
      <Reviews />
      <Transformations />
    </>
  );
}
