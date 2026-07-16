import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Contact } from "../components/army/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Contact Army Fitness Club in Mersin. Book a free trial, ask about membership, or visit us on Kıbrıs Caddesi, Mezitli." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Get in touch">
        Book your free trial, ask about membership, or come visit us in Mezitli, Mersin.
      </PageHero>
      <Contact />
    </>
  );
}
