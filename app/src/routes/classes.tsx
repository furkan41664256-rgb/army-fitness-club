import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Programs } from "../components/army/Programs";
import { Equipment } from "../components/army/Equipment";
import { Cta } from "../components/army/Cta";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Workout programs and classes at Army Fitness Club Mersin. HIIT, strength, cross training, women's fitness, student and senior programs." },
    ],
  }),
  component: Classes,
});

function Classes() {
  return (
    <>
      <PageHero eyebrow="Classes" title="Programs engineered for results">
        Eight structured programs, each coached and tracked. Pick the mission that fits your goal.
      </PageHero>
      <Programs />
      <Equipment />
      <Cta />
    </>
  );
}
