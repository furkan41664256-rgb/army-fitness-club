import { createFileRoute } from "@tanstack/react-router";
import { Loader } from "../components/army/Loader";
import { Hero } from "../components/army/Hero";
import { Stats } from "../components/army/Stats";
import { WhyChoose } from "../components/army/WhyChoose";
import { Equipment } from "../components/army/Equipment";
import { Membership } from "../components/army/Membership";
import { Trainers } from "../components/army/Trainers";
import { Programs } from "../components/army/Programs";
import { Transformations } from "../components/army/Transformations";
import { InstagramFeed } from "../components/army/InstagramFeed";
import { Reviews } from "../components/army/Reviews";
import { Gallery } from "../components/army/Gallery";
import { Faq } from "../components/army/Faq";
import { Cta } from "../components/army/Cta";
import { Contact } from "../components/army/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club is a luxury fitness center in Mersin, Turkey. Train like a soldier with elite coaches, premium equipment and 24/7 motivation. Book a free trial." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Loader />
      <Hero />
      <Stats />
      <WhyChoose />
      <Equipment />
      <Membership />
      <Trainers />
      <Programs />
      <Transformations />
      <InstagramFeed />
      <Reviews />
      <Gallery />
      <Faq />
      <Cta />
      <Contact />
    </>
  );
}
