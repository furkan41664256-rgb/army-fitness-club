import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/army/PageHero";
import { club } from "../lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { name: "robots", content: "index, follow" },
      { name: "description", content: "Terms and conditions for Army Fitness Club membership, Mersin." },
    ],
  }),
  component: Terms,
});

function Terms() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <p className="font-mono text-xs uppercase tracking-widest text-text-faint">
            Last updated: July 2026
          </p>
          <div className="prose-army mt-8 space-y-6">
            <p>By joining {club.name} you agree to the terms below.</p>
            <h2 className="font-display text-xl font-bold">Membership</h2>
            <p>Monthly memberships may be cancelled with 15 days notice. Three-month and annual plans run for their full term and may be frozen for up to 30 days per year for travel, illness or injury.</p>
            <h2 className="font-display text-xl font-bold">Conduct</h2>
            <p>Members must follow staff instructions, use equipment safely, and treat other members with respect. We reserve the right to suspend membership for conduct that endangers others.</p>
            <h2 className="font-display text-xl font-bold">Health</h2>
            <p>You are responsible for consulting a physician before starting any exercise program. Training is undertaken at your own risk.</p>
            <h2 className="font-display text-xl font-bold">Payments</h2>
            <p>Fees are due in advance. Prices are in Turkish Lira and may be adjusted with 30 days notice for renewing members.</p>
            <h2 className="font-display text-xl font-bold">Contact</h2>
            <p>Questions about these terms? Reach us at {club.email} or {club.phone}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
