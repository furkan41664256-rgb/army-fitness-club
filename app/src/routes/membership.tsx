import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { Membership } from "../components/army/Membership";
import { Faq } from "../components/army/Faq";
import { Cta } from "../components/army/Cta";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Army Fitness Club membership plans in Mersin. Monthly, 3-month and annual options with PT sessions, body analysis and nutrition support." },
    ],
  }),
  component: MembershipPage,
});

function MembershipPage() {
  return (
    <>
      <PageHero eyebrow="Membership" title="Choose your rank">
        Transparent pricing. No hidden fees. Cancel monthly anytime, or lock in your rate for the year.
      </PageHero>
      <Membership />
      <Faq />
      <Cta />
    </>
  );
}
