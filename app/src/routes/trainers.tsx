import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Trainers } from "../components/army/Trainers";
import { Cta } from "../components/army/Cta";

export const Route = createFileRoute("/trainers")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Mersin Army Fitness Club sertifikalı personal antrenörlerini tanıyın. Kuvvet, kondisyon, vücut geliştirme ve kadın fitness uzmanları." },
    ],
  }),
  component: TrainersPage,
});

function TrainersPage() {
  return (
    <>
      <PageHero eyebrow="Antrenörler" title="Önden öncülük eden antrenörler">
        Sertifikalı, rekabetçi ve ilerlemenize yatırım yapan. Uzmanlarımızdan biriyle seans alın.
      </PageHero>
      <Trainers />
      <Cta />
    </>
  );
}
