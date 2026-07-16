import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Gallery } from "../components/army/Gallery";
import { InstagramFeed } from "../components/army/InstagramFeed";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Inside Army Fitness Club Mersin. A visual tour of our premium equipment, training zones and atmosphere." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Gallery" title="Inside the club">
        A look at the floor, the zones and the energy that makes Army Fitness Club the premier gym in Mersin.
      </PageHero>
      <Gallery />
      <InstagramFeed />
    </>
  );
}
