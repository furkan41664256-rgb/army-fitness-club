import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Trainers } from "../components/army/Trainers";
import { Cta } from "../components/army/Cta";

export const Route = createFileRoute("/trainers")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Meet the certified personal trainers at Army Fitness Club Mersin. Strength, conditioning, bodybuilding and women's fitness specialists." },
    ],
  }),
  component: TrainersPage,
});

function TrainersPage() {
  return (
    <>
      <PageHero eyebrow="Trainers" title="Coaches who lead from the front">
        Certified, competitive, and invested in your progress. Book a session with any of our specialists.
      </PageHero>
      <Trainers />
      <Cta />
    </>
  );
}
