import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Gallery } from "../components/army/Gallery";
import { InstagramFeed } from "../components/army/InstagramFeed";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club Mersin içinden bir görsel tur. Premium ekipmanlarımız, antrenman bölgelerimiz ve atmosferimiz." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <>
      <PageHero eyebrow="Galeri" title="Kulübün içinden">
        Mersin'in en iyi spor salonu yapan salonu, bölgeleri ve enerjisi.
      </PageHero>
      <Gallery />
      <InstagramFeed />
    </>
  );
}
