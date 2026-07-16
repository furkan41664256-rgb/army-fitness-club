import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Reviews } from "../components/army/Reviews";
import { Transformations } from "../components/army/Transformations";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club Mersin reviews. Rated 4.9 by 480+ members. Real transformation stories and testimonials." },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <>
      <PageHero eyebrow="Reviews" title="Trusted by the unit">
        Hundreds of members have transformed their bodies and their lives at Army. Here is what they say.
      </PageHero>
      <Reviews />
      <Transformations />
    </>
  );
}
