import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Programs } from "../components/army/Programs";
import { Equipment } from "../components/army/Equipment";
import { Cta } from "../components/army/Cta";

export const Route = createFileRoute("/classes")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Mersin Army Fitness Club antrenman programları ve dersleri. HIIT, kuvvet, cross training, kadın fitness, öğrenci ve ileri yaş programları." },
    ],
  }),
  component: Classes,
});

function Classes() {
  return (
    <>
      <PageHero eyebrow="Dersler" title="Sonuç için tasarlanmış programlar">
        Sekiz yapılandırılmış program, her biri koçlu ve takipli. Hedefine uygun görevi seç.
      </PageHero>
      <Programs />
      <Equipment />
      <Cta />
    </>
  );
}
